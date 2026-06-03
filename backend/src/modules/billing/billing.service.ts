import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Subscription } from '../../entities/subscription.entity';
import { AppConfigService } from '../../config/app.config';
import { CreateSubscriptionDto, UpdateSubscriptionDto } from './dtos/subscription.dto';

@Injectable()
export class BillingService {
  private stripe: Stripe;

  constructor(
    @InjectRepository(Subscription)
    private subscriptionsRepository: Repository<Subscription>,
    private appConfigService: AppConfigService,
  ) {
    this.stripe = new Stripe(appConfigService.stripeApiKey, {
      apiVersion: '2022-11-15',
    });
  }

  async createSubscription(
    createSubscriptionDto: CreateSubscriptionDto,
  ): Promise<Subscription> {
    const { organizationId, planName, stripeCustomerId } = createSubscriptionDto;

    const stripeProduct = await this.stripe.products.create({
      name: planName,
    });

    // Create Stripe subscription
    const stripeSubscription = await this.stripe.subscriptions.create({
      customer: stripeCustomerId,
      items: [
        {
          price_data: {
            currency: createSubscriptionDto.currency || 'usd',
            product: stripeProduct.id,
            unit_amount: createSubscriptionDto.price,
            recurring: {
              interval: createSubscriptionDto.billingCycle === 'yearly' ? 'year' : 'month',
            },
          },
        },
      ],
    });

    const subscription = this.subscriptionsRepository.create({
      ...createSubscriptionDto,
      stripeSubscriptionId: stripeSubscription.id,
      status: 'active',
      startDate: new Date(),
    });

    return this.subscriptionsRepository.save(subscription);
  }

  async findByOrganization(organizationId: string): Promise<Subscription> {
    return this.subscriptionsRepository.findOne({
      where: { organizationId },
    });
  }

  async updateSubscription(
    subscriptionId: string,
    updateSubscriptionDto: UpdateSubscriptionDto,
  ): Promise<Subscription> {
    await this.subscriptionsRepository.update(subscriptionId, updateSubscriptionDto);
    return this.subscriptionsRepository.findOne({
      where: { id: subscriptionId },
    });
  }

  async cancelSubscription(subscriptionId: string): Promise<Subscription> {
    const subscription = await this.subscriptionsRepository.findOne({
      where: { id: subscriptionId },
    });

    // Cancel Stripe subscription
    if (subscription.stripeSubscriptionId) {
      await this.stripe.subscriptions.del(subscription.stripeSubscriptionId);
    }

    return this.updateSubscription(subscriptionId, { status: 'canceled' });
  }

  async handleStripeWebhook(event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'customer.subscription.updated':
        // Handle subscription update
        break;
      case 'customer.subscription.deleted':
        // Handle subscription cancellation
        break;
      case 'invoice.payment_succeeded':
        // Handle successful payment
        break;
      case 'invoice.payment_failed':
        // Handle failed payment
        break;
    }
  }

  async getPlans(): Promise<any[]> {
    return [
      {
        id: 'starter',
        name: 'Starter',
        price: 99,
        billingCycle: 'monthly',
        agentLimit: 5,
        leadLimit: 500,
        callsPerMonth: 1000,
      },
      {
        id: 'professional',
        name: 'Professional',
        price: 299,
        billingCycle: 'monthly',
        agentLimit: 20,
        leadLimit: 5000,
        callsPerMonth: 10000,
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 999,
        billingCycle: 'monthly',
        agentLimit: 100,
        leadLimit: 50000,
        callsPerMonth: 100000,
      },
    ];
  }
}
