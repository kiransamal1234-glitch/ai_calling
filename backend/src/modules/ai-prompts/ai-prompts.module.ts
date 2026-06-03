import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AIPrompt } from '../../entities/ai-prompt.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AIPrompt])],
  providers: [],
  controllers: [],
})
export class AIPromptsModule {}
