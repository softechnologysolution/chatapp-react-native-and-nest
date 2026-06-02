import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ContactsService } from './contacts.service';
import { RespondContactRequestDto, SendContactRequestDto } from './dto/contact-request.dto';

@ApiTags('Contacts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('contacts')
export class ContactsController {
  constructor(private readonly contacts: ContactsService) {}

  @Get()
  list(@CurrentUser() user: CurrentUserPayload) {
    return this.contacts.list(user.sub);
  }

  @Post('requests')
  sendRequest(@CurrentUser() user: CurrentUserPayload, @Body() dto: SendContactRequestDto) {
    return this.contacts.sendRequest(user.sub, dto.receiverId);
  }

  @Post('requests/:id/respond')
  respond(@Param('id') id: string, @Body() dto: RespondContactRequestDto) {
    return this.contacts.respond(id, dto.action);
  }

  @Delete(':contactUserId')
  remove(@CurrentUser() user: CurrentUserPayload, @Param('contactUserId') contactUserId: string) {
    return this.contacts.remove(user.sub, contactUserId);
  }
}
