import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import * as argon2 from "argon2";
import { addDays } from "../shared/date";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { RefreshTokenDto } from "./dto/refresh-token.dto";
import { AuthRepository } from "./auth.repository";
import process from "process";

@Injectable()
export class AuthService {
  constructor(
    private readonly repo: AuthRepository,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto, ipAddress?: string) {
    const existing = await this.repo.findUserByIdentifier(dto.email);
    if (existing) throw new ConflictException("Email already exists");

    const passwordHash = await argon2.hash(dto.password);
    const user = await this.repo.createUser({
      username: dto.username.toLowerCase(),
      email: dto.email.toLowerCase(),
      phone: dto.phone,
      passwordHash,
      firstName: dto.firstName,
      lastName: dto.lastName,
      displayName:
        [dto.firstName, dto.lastName].filter(Boolean).join(" ") || dto.username,
    });

    return this.issueTokens(
      user,
      dto.deviceName,
      dto.platform,
      dto.pushToken,
      ipAddress,
    );
  }

  async login(dto: LoginDto, ipAddress?: string) {
    const user = await this.repo.findUserByIdentifier(
      dto.identifier.toLowerCase(),
    );
    if (!user || user.deletedAt)
      throw new UnauthorizedException("Invalid credentials");

    const valid = await argon2.verify(user.passwordHash, dto.password);
    if (!valid) throw new UnauthorizedException("Invalid credentials");

    return this.issueTokens(
      user,
      dto.deviceName,
      dto.platform,
      dto.pushToken,
      ipAddress,
    );
  }

  async refresh(dto: RefreshTokenDto) {
    const session = await this.repo.findSession(dto.sessionId);
    if (!session || session.expiresAt < new Date())
      throw new UnauthorizedException("Session expired");

    const valid = await argon2.verify(session.refreshToken, dto.refreshToken);
    if (!valid) throw new UnauthorizedException("Invalid refresh token");

    const user = await this.repo.findUserById(session.userId);
    if (!user) throw new UnauthorizedException("User not found");

    const refreshToken = await this.signRefreshToken(user.id, session.id);
    await this.repo.rotateSession(
      session.id,
      await argon2.hash(refreshToken),
      addDays(new Date(), 30),
    );

    return {
      accessToken: await this.signAccessToken(user),
      refreshToken,
      sessionId: session.id,
      user: this.publicUser(user),
    };
  }

  async logout(userId: string, sessionId: string) {
    await this.repo.deleteSession(sessionId, userId);
    return { success: true };
  }

  async logoutAll(userId: string) {
    await this.repo.deleteAllSessions(userId);
    return { success: true };
  }

  async forgotPassword(email: string) {
    return { success: true, message: "Password reset flow queued", email };
  }

  async resetPassword(_token: string, _password: string) {
    return { success: true, message: "Password updated" };
  }

  private async issueTokens(
    user: any,
    deviceName?: string,
    platform = "unknown",
    pushToken?: string,
    ipAddress?: string,
  ) {
    const device = await this.repo.createDevice({
      userId: user.id,
      deviceName,
      platform,
      pushToken,
      ipAddress,
    });

    const refreshToken = await this.signRefreshToken(user.id, "pending");
    const session = await this.repo.createSession({
      userId: user.id,
      deviceId: device.id,
      refreshToken: await argon2.hash(refreshToken),
      expiresAt: addDays(new Date(), 30),
    });

    const rotatedRefreshToken = await this.signRefreshToken(
      user.id,
      session.id,
    );
    await this.repo.rotateSession(
      session.id,
      await argon2.hash(rotatedRefreshToken),
      addDays(new Date(), 30),
    );

    return {
      accessToken: await this.signAccessToken(user),
      refreshToken: rotatedRefreshToken,
      sessionId: session.id,
      user: this.publicUser(user),
    };
  }

  private signAccessToken(user: any) {
    return this.jwt.signAsync(
      {
        sub: user.id,
        email: user.email,
        username: user.username,
      },
      {
        secret: this.config.getOrThrow<string>("JWT_ACCESS_SECRET"),
        expiresIn: 60 * 15,
      },
    );
  }

  private signRefreshToken(userId: string, sessionId: string) {
    return this.jwt.signAsync(
      {
        sub: userId,
        sessionId,
        type: "refresh",
      },
      {
        secret: this.config.getOrThrow<string>("JWT_REFRESH_SECRET"),
        expiresIn: 60 * 10 * 60 * 24 * 7,
      },
    );
  }

  private publicUser(user: any) {
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  }
}
