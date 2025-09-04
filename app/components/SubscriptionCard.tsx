'use client';

import { PrimaryButton } from './PrimaryButton';
import { User } from '../types';

interface SubscriptionCardProps {
  user: User;
  onUpgrade: (tier: 'basic' | 'pro') => void;
}

export function SubscriptionCard({ user, onUpgrade }: SubscriptionCardProps) {
  const plans = {
    free: {
      name: 'Free',
      price: 0,
      credits: 3,
      accounts: 0,
      features: ['3 ad generations', 'Basic templates', 'Community support']
    },
    basic: {
      name: 'Basic',
      price: 19.99,
      credits: 50,
      accounts: 2,
      features: ['50 ad generations/month', '2 connected accounts', 'Premium templates', 'Email support']
    },
    pro: {
      name: 'Pro',
      price: 49.99,
      credits: 999,
      accounts: 5,
      features: ['Unlimited generations', '5 connected accounts', 'Advanced analytics', 'Priority support', 'Custom templates']
    }
  };

  const currentPlan = plans[user.subscriptionTier];

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h2 className="text-heading mb-md">Subscription Plan</h2>
        <p className="text-body">
          Upgrade to unlock more generations and features.
        </p>
      </div>

      {/* Current Plan */}
      <div className="card p-lg border-2 border-primary">
        <div className="text-center">
          <h3 className="text-xl font-bold text-primary mb-sm">Current Plan</h3>
          <div className="mb-md">
            <span className="text-2xl font-bold">{currentPlan.name}</span>
            {currentPlan.price > 0 && (
              <span className="text-lg text-text-secondary ml-2">
                ${currentPlan.price}/month
              </span>
            )}
          </div>
          <div className="space-y-sm text-sm">
            <p><strong>{user.generationCredits}</strong> credits remaining</p>
            <p><strong>{user.connectedSocialAccounts.length}</strong> connected accounts</p>
          </div>
        </div>
      </div>

      {/* Available Plans */}
      {user.subscriptionTier !== 'pro' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          {Object.entries(plans).map(([tier, plan]) => {
            if (tier === 'free' || tier === user.subscriptionTier) return null;
            
            return (
              <div key={tier} className="card p-lg">
                <div className="text-center mb-lg">
                  <h3 className="text-xl font-bold mb-sm">{plan.name}</h3>
                  <div className="mb-md">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-text-secondary">/month</span>
                  </div>
                </div>

                <ul className="space-y-sm mb-lg text-sm">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <span className="text-green-500">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <PrimaryButton
                  onClick={() => onUpgrade(tier as 'basic' | 'pro')}
                  className="w-full"
                >
                  Upgrade to {plan.name}
                </PrimaryButton>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
