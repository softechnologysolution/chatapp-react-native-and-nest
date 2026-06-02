import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CursorPaginationDto } from '../common/pagination/cursor-pagination.dto';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { MessagesService } from './messages.service';

@ApiTags('Messages')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('messages')
export class MessagesController {
  constructor(private readonly messages: MessagesService) {}

  @Post()
  create(@CurrentUser() user: CurrentUserPayload, @Body() dto: CreateMessageDto) {
    return this.messages.create(user.sub, dto);
  }

  @Get(':conversationId')
  list(@CurrentUser() user: CurrentUserPayload, @Param('conversationId') conversationId: string, @Query() page: CursorPaginationDto) {
    return this.messages.list(user.sub, conversationId, page);
  }

  @Patch(':id')
  update(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string, @Body() dto: UpdateMessageDto) {
    return this.messages.update(user.sub, id, dto);
  }

  @Delete(':id')
  delete(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.messages.delete(user.sub, id);
  }

  @Post(':id/read')
  markRead(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string) {
    return this.messages.markRead(user.sub, id);
  }

  @Post(':id/reactions')
  react(@CurrentUser() user: CurrentUserPayload, @Param('id') id: string, @Body('emoji') emoji: string) {
    return this.messages.react(user.sub, id, emoji);
  }
}
