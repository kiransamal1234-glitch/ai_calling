import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AuditLogsService } from './audit-logs.service';

@Controller('audit-logs')
export class AuditLogsController {
  constructor(private auditLogsService: AuditLogsService) {}

  @Get()
  findAll(@Query('org') organizationId?: string) {
    return this.auditLogsService.findAll(organizationId);
  }

  @Post()
  create(@Body() payload: any) {
    return this.auditLogsService.create(payload);
  }
}
