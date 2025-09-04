'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { AppShell } from './components/AppShell';
import { AdGenerator } from './components/AdGenerator';
import { SocialConnections } from './components/SocialConnections';
import { SubscriptionCard } from './components/SubscriptionCard';
import { StorageService } from './services/storage-service';
import { User, SocialAccount } from './types';

export default function HomePage() {
  const { address, isConnected } = useAccount();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'generate' | 'social' | 'subscription'>('generate');

  useEffect(() => {
    if (isConnected && address) {
      let currentUser = StorageService.getCurrentUser();
      
      if (!currentUser || currentUser.userId !== address) {
        currentUser = StorageService.createUser(address);
      }
      
      setUser(currentUser);
    } else {
      setUser(null);
    }
  }, [isConnected, address]);

  const handleCreditsUpdate = (newCredits: number) => {
    if (user) {
      const updatedUser = { ...user, generationCredits: newCredits };
      setUser(updatedUser);
      StorageService.setCurrentUser(updatedUser);
    }
  };

  const handleSocialConnect = async (platform: 'tiktok' | 'instagram') => {
    if (!user) return;

    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newAccount: SocialAccount = {
      platform,
      accountId: `${platform}_${Date.now()}`,
      accountName: `test_${platform}_account`,
      isConnected: true
    };

    const updatedUser = {
      ...user,
      connectedSocialAccounts: [...user.connectedSocialAccounts, newAccount]
    };

    setUser(updatedUser);
    StorageService.setCurrentUser(updatedUser);
  };

  const handleUpgrade = async (tier: 'basic' | 'pro') => {
    if (!user) return;

    // Simulate payment flow
    const confirmed = confirm(`Upgrade to ${tier} plan for $${tier === 'basic' ? '19.99' : '49.99'}/month?`);
    if (!confirmed) return;

    const creditsToAdd = tier === 'basic' ? 50 : 999;
    
    const updatedUser = {
      ...user,
      subscriptionTier: tier,
      generationCredits: user.generationCredits + creditsToAdd
    } as User;

    setUser(updatedUser);
    StorageService.setCurrentUser(updatedUser);
    
    alert(`Successfully upgraded to ${tier} plan! ${creditsToAdd} credits added.`);
  };

  if (!isConnected) {
    return (
      <AppShell>
        <div className="text-center py-xl">
          <div className="max-w-md mx-auto space-y-lg">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">AS</span>
            </div>
            
            <div>
              <h1 className="text-display mb-md">Welcome to AdSpark AI</h1>
              <p className="text-body">
                Ignite your social ads with AI-powered visuals and copy, instantly.
                Connect your wallet to get started.
              </p>
            </div>
            
            <div className="space-y-md text-sm text-text-secondary">
              <p>✨ AI-powered ad generation</p>
              <p>📱 TikTok & Instagram optimized</p>
              <p>🚀 Auto-post to social platforms</p>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  if (!user) {
    return (
      <AppShell>
        <div className="text-center py-xl">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
          <p className="text-body mt-md">Setting up your account...</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      {/* Tab Navigation */}
      <div className="card p-sm mb-xl">
        <div className="flex space-x-1">
          {[
            { id: 'generate', label: 'Generate Ads', icon: '🎨' },
            { id: 'social', label: 'Social Accounts', icon: '📱' },
            { id: 'subscription', label: 'Subscription', icon: '💎' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'generate' && (
        <AdGenerator
          userId={user.userId}
          userCredits={user.generationCredits}
          onCreditsUpdate={handleCreditsUpdate}
        />
      )}

      {activeTab === 'social' && (
        <SocialConnections
          connectedAccounts={user.connectedSocialAccounts}
          onAccountConnect={handleSocialConnect}
        />
      )}

      {activeTab === 'subscription' && (
        <SubscriptionCard
          user={user}
          onUpgrade={handleUpgrade}
        />
      )}
    </AppShell>
  );
}
