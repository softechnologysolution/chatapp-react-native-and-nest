import { IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @IsString()
  identifier!: string;

  @IsString()
  password!: string;

  @IsOptional()
  @IsString()
  deviceName?: string;

  @IsString()
  platform!: string;

  @IsOptional()
  @IsString()
  pushToken?: string;
}
