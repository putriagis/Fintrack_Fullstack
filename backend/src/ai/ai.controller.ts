import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service.js';
import { SuggestPriorityDto } from './dto/suggest-priority.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('suggest-priority')
  @HttpCode(200)
  suggestPriority(@Body() dto: SuggestPriorityDto) {
    return this.aiService.suggestPriority(dto);
  }
}
