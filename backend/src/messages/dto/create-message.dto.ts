import { IsEnum, IsOptional, IsString, IsUUID, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export enum MessageTypeDto {
  Text = 'text',
  Image = 'image',
  Video = 'video',
  Audio = 'audio',
  Voice = 'voice',
  File = 'file',
  Gif = 'gif',
  Location = 'location',
  Contact = 'contact',
  Poll = 'poll',
  System = 'system',
}

class AttachmentDto {
  @IsString()
  fileName!: string;

  fileSize!: number;

  @IsString()
  mimeType!: string;

  @IsString()
  storageKey!: string;

  @IsOptional()
  @IsString()
  thumbnail?: string;
}

export class CreateMessageDto {
  @IsUUID()
  conversationId!: string;

  @IsEnum(MessageTypeDto)
  type!: MessageTypeDto;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  metadata?: Record<string, unknown>;

  @IsOptional()
  @IsUUID()
  replyToMessageId?: string;

  @IsOptional()
  @IsUUID()
  forwardedFromMessageId?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AttachmentDto)
  attachments?: AttachmentDto[];
}
