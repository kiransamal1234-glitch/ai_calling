import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  Headers,
  RawBody,
} from '@nestjs/common';
import { BillingService } from './billing.service';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dtos/subscription.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('plans')
  async getPlans() {
    return this.billingService.getPlans();
  }

  @Post('subscribe')
  @UseGuards(JwtAuthGuard)
  async createSubscription(@Body() createSubscriptionDto: CreateSubscriptionDto) {
    return this.billingService.createSubscription(createSubscriptionDto);
  }

  @Get('subscription')
  @UseGuards(JwtAuthGuard)
  async getSubscription(@Request() req) {
    return this.billingService.findByOrganization(req.user.organizationId);
  }

  @Put('subscription/:id')
  @UseGuards(JwtAuthGuard)
  async updateSubscription(
    @Param('id') id: string,
    @Body() updateSubscriptionDto: UpdateSubscriptionDto,
  ) {
    return this.billingService.updateSubscription(id, updateSubscriptionDto);
  }

  @Delete('subscription/:id')
  @UseGuards(JwtAuthGuard)
  async cancelSubscription(@Param('id') id: string) {
    return this.billingService.cancelSubscription(id);
  }

  @Post('webhook')
  async handleWebhook(
    @Body() rawBody: Buffer,
    @Headers('stripe-signature') signature: string,
  ) {
    // Verify and handle Stripe webhook
    // This should verify the signature first
    const event = JSON.parse(rawBody.toString());
    await this.billingService.handleStripeWebhook(event);
    return { received: true };
  }
}
