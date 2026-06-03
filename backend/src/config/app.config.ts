import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private configService: ConfigService) {}

  get nodeEnv(): string {
    return this.configService.get('NODE_ENV', 'development');
  }

  get port(): number {
    return this.configService.get('PORT', 3000);
  }

  get jwtSecret(): string {
    return this.configService.get('JWT_SECRET', 'your-secret-key');
  }

  get jwtExpiration(): number {
    return this.configService.get('JWT_EXPIRATION', 3600);
  }

  get stripeApiKey(): string {
    return this.configService.get('STRIPE_API_KEY', '');
  }

  get stripeWebhookSecret(): string {
    return this.configService.get('STRIPE_WEBHOOK_SECRET', '');
  }

  get exotelApiKey(): string {
    return this.configService.get('EXOTEL_API_KEY', '');
  }

  get exotelApiToken(): string {
    return this.configService.get('EXOTEL_API_TOKEN', '');
  }

  get exotelAccountSid(): string {
    return this.configService.get('EXOTEL_ACCOUNT_SID', '');
  }

  get publicBaseUrl(): string {
    return this.configService.get('PUBLIC_BASE_URL', '');
  }

  get elevenLabsApiKey(): string {
    return this.configService.get('ELEVENLABS_API_KEY', '');
  }

  get anthropicApiKey(): string {
    return this.configService.get('ANTHROPIC_API_KEY', '');
  }
}
