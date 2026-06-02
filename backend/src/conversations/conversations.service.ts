import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { UpdateConversationDto } from './dto/update-conversation.dto';
import { ConversationsRepository } from './conversations.repository';

@Injectable()
export class ConversationsService {
  constructor(private readonly repo: ConversationsRepository) {}

  create(userId: string, dto: CreateConversationDto) {
    return this.repo.create(userId, {
      type: dto.type,
      title: dto.title,
      description: dto.description,
      avatar: dto.avatar,
    }, dto.memberIds);
  }

  list(userId: string) {
    return this.repo.listForUser(userId);
  }

  async get(userId: string, id: string) {
    await this.assertMember(id, userId);
    const conversation = await this.repo.findById(id);
    if (!conversation || conversation.deletedAt) throw new NotFoundException('Conversation not found');
    return conversation;
  }

  async update(userId: string, id: string, dto: UpdateConversationDto) {
    await this.assertMember(id, userId);
    return this.repo.update(id, dto);
  }

  async delete(userId: string, id: string) {
    await this.assertMember(id, userId);
    return this.repo.softDelete(id);
  }

  async assertMember(conversationId: string, userId: string) {
    const isMember = await this.repo.isMember(conversationId, userId);
    if (!isMember) throw new ForbiddenException('Not a conversation member');
  }
}
