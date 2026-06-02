import { IsString, IsUUID } from 'class-validator';

export class SendContactRequestDto {
  @IsUUID()
  receiverId!: string;
}

export class RespondContactRequestDto {
  @IsString()
  action!: 'accept' | 'reject';
}
