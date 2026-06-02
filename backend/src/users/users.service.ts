import { Injectable, NotFoundException } from '@nestjs/common';
import { RedisService } from '../redis/redis.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly repo: UsersRepository,
    private readonly redis: RedisService,
  ) {}

  async me(userId: string) {
    const cached = await this.redis.getCachedUser(userId);
    if (cached) return cached;
    const user = await this.getById(userId);
    await this.redis.cacheUser(userId, user);
    return user;
  }

  async getById(id: string) {
    const user = await this.repo.findById(id);
    if (!user || user.deletedAt) throw new NotFoundException('User not found');
    const { passwordHash: _passwordHash, ...safeUser } = user;
    return safeUser;
  }

  async updateMe(userId: string, dto: UpdateUserDto) {
    const updated = await this.repo.update(userId, dto);
    await this.redis.cacheUser(userId, updated);
    const { passwordHash: _passwordHash, ...safeUser } = updated;
    return safeUser;
  }

  search(query: string) {
    return this.repo.search(query);
  }
}
