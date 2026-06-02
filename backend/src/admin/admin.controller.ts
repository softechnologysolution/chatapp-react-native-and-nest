import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Admin')
@Controller('admin')
export class AdminController {
  @Get('health')
  health() {
    return { status: 'ok', service: 'enterprise-chat-backend', timestamp: new Date().toISOString() };
  }
}
