import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CallRecording } from '../../entities/call-recording.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CallRecording])],
  providers: [],
  controllers: [],
})
export class CallingModule {}
