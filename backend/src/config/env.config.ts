import { IsString, IsNumber, IsOptional, IsUrl } from 'class-validator';

export class EnvironmentVariables {
  @IsString()
  NODE_ENV: string;

  @IsString()
  DB_HOST: string;

  @IsNumber()
  DB_PORT: number;

  @IsString()
  DB_USERNAME: string;

  @IsString()
  DB_PASSWORD: string;

  @IsString()
  DB_NAME: string;

  @IsNumber()
  PORT: number;

  @IsString()
  JWT_SECRET: string;

  @IsNumber()
  JWT_EXPIRATION: number;

  @IsString()
  STRIPE_API_KEY: string;

  @IsString()
  STRIPE_WEBHOOK_SECRET: string;

  @IsOptional()
  @IsString()
  EXOTEL_API_KEY: string;

  @IsOptional()
  @IsString()
  EXOTEL_API_TOKEN: string;

  @IsOptional()
  @IsString()
  EXOTEL_ACCOUNT_SID: string;

  @IsOptional()
  @IsUrl()
  PUBLIC_BASE_URL: string;

  @IsOptional()
  @IsString()
  ELEVENLABS_API_KEY: string;

  @IsOptional()
  @IsString()
  ANTHROPIC_API_KEY: string;
}
