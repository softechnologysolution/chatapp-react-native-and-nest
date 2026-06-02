import { Injectable } from "@nestjs/common";
import { ConversationsService } from "../conversations/conversations.service";
import { CursorPaginationDto } from "../common/pagination/cursor-pagination.dto";
import { CreateMessageDto } from "./dto/create-message.dto";
import { UpdateMessageDto } from "./dto/update-message.dto";
import { MessagesRepository } from "./messages.repository";

@Injectable()
export class MessagesService {
  constructor(
    private readonly repo: MessagesRepository,
    private readonly conversations: ConversationsService,
  ) {}

  async create(senderId: string, dto: CreateMessageDto) {
    await this.conversations.assertMember(dto.conversationId, senderId);
    return this.repo.create(
      {
        conversationId: dto.conversationId,
        senderId,
        type: dto.type,
        content: dto.content,
        metadata: dto.metadata ?? {},
        replyToMessageId: dto.replyToMessageId,
        forwardedFromMessageId: dto.forwardedFromMessageId,
      },
      (dto.attachments as any[]) ?? [],
    );
  }

  async list(
    userId: string,
    conversationId: string,
    page: CursorPaginationDto,
  ) {
    await this.conversations.assertMember(conversationId, userId);
    return this.repo.list(conversationId, page.limit, page.cursor);
  }

  update(userId: string, id: string, dto: UpdateMessageDto) {
    return this.repo.update(id, { ...dto, senderId: userId });
  }

  delete(_userId: string, id: string) {
    return this.repo.delete(id);
  }

  markRead(userId: string, messageId: string) {
    return this.repo.markRead(messageId, userId);
  }

  react(userId: string, messageId: string, emoji: string) {
    return this.repo.addReaction(messageId, userId, emoji);
  }
}
