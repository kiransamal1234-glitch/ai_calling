import { Body, Controller, Get, Ip, Param, Post, Query, Redirect, Req } from '@nestjs/common';
import { Request } from 'express';
import { TrackingService } from './tracking.service';

@Controller()
export class TrackingController {
  constructor(private readonly trackingService: TrackingService) {}

  @Get('r/:slug')
  @Redirect()
  async redirectSmartLink(@Param('slug') slug: string, @Req() req: Request, @Ip() ipAddress: string) {
    const url = await this.trackingService.redirectSmartLink(slug, {
      visitorId: String(req.query.visitor_id || ''),
      sessionId: String(req.query.session_id || ''),
      referralUrl: req.get('referer'),
      landingPageUrl: req.originalUrl,
      ipAddress,
      browser: req.get('user-agent'),
    });
    return { url };
  }

  @Get('tracking/campaigns')
  getCampaigns(@Query('organizationId') organizationId?: string) {
    return this.trackingService.getCampaigns(organizationId);
  }

  @Post('tracking/campaigns')
  createCampaign(@Body() payload: any) {
    return this.trackingService.createCampaign(payload);
  }

  @Get('tracking/smart-links')
  getSmartLinks(@Query('organizationId') organizationId?: string) {
    return this.trackingService.getSmartLinks(organizationId);
  }

  @Post('tracking/smart-links')
  createSmartLink(@Body() payload: any) {
    return this.trackingService.createSmartLink(payload);
  }

  @Post('tracking/click')
  recordClick(@Body() payload: any, @Ip() ipAddress: string) {
    return this.trackingService.recordClick({ ...payload, ipAddress: payload.ipAddress || ipAddress });
  }

  @Post('tracking/page-view')
  recordPageView(@Body() payload: any) {
    return this.trackingService.recordPageView(payload);
  }

  @Post('tracking/session')
  upsertVisitorSession(@Body() payload: any) {
    return this.trackingService.upsertVisitorSession(payload);
  }

  @Post('tracking/pixels')
  createPixel(@Body() payload: any) {
    return this.trackingService.createPixel(payload);
  }

  @Get('tracking/pixels')
  getPixels(@Query('organizationId') organizationId?: string) {
    return this.trackingService.getPixels(organizationId);
  }

  @Post('tracking/qr-codes')
  createQrCode(@Body() payload: any) {
    return this.trackingService.createQrCode(payload);
  }

  @Get('tracking/qr-codes')
  getQrCodes(@Query('organizationId') organizationId?: string) {
    return this.trackingService.getQrCodes(organizationId);
  }

  @Get('tracking/analytics')
  getAnalytics(@Query('organizationId') organizationId?: string) {
    return this.trackingService.getAttributionSummary(organizationId);
  }

  @Post('public/leads')
  captureLead(@Body() payload: any) {
    return this.trackingService.captureLead(payload);
  }
}
