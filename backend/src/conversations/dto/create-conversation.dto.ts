import { ArrayMinSize, IsArray, IsEnum, IsOptional, IsString, IsUUID, Length } from 'class-validator';

export enum ConversationTypeDto {
  Direct = 'direct',
  Group = 'group',
  Channel = 'channel',
}

export class CreateConversationDto {
  @IsEnum(ConversationTypeDto)
  type!: ConversationTypeDto;

  @IsOptional()
  @IsString()
  @Length(1, 160)
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsArray()
  @ArrayMinSize(1)
  @IsUUID('4', { each: true })
  memberIds!: string[];
}
