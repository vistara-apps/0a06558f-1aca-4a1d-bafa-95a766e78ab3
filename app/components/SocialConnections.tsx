'use client';

import { useState } from 'react';
import { SocialConnectButton } from './SocialConnectButton';
import { SocialAccount } from '../types';

interface SocialConnectionsProps {
  connectedAccounts: SocialAccount[];
  onAccountConnect: (platform: 'tiktok' | 'instagram') => Promise<void>;
}

export function SocialConnections({ connectedAccounts, onAccountConnect }: SocialConnectionsProps) {
  const [connectingStates, setConnectingStates] = useState<Record<string, boolean>>({});

  const handleConnect = async (platform: 'tiktok' | 'instagram') => {
    setConnectingStates(prev => ({ ...prev, [platform]: true }));
    
    try {
      await onAccountConnect(platform);
    } catch (error) {
      console.error(`Error connecting to ${platform}:`, error);
      alert(`Failed to connect to ${platform}. Please try again.`);
    } finally {
      setConnectingStates(prev => ({ ...prev, [platform]: false }));
    }
  };

  const isConnected = (platform: 'tiktok' | 'instagram') => {
    return connectedAccounts.some(acc => acc.platform === platform && acc.isConnected);
  };

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h2 className="text-heading mb-md">Connect Your Social Accounts</h2>
        <p className="text-body">
          Connect your test accounts to automatically post generated ads and track performance.
        </p>
      </div>

      <div className="space-y-md max-w-md mx-auto">
        <SocialConnectButton
          platform="instagram"
          isConnected={isConnected('instagram')}
          onConnect={() => handleConnect('instagram')}
          isConnecting={connectingStates.instagram}
        />
        
        <SocialConnectButton
          platform="tiktok"
          isConnected={isConnected('tiktok')}
          onConnect={() => handleConnect('tiktok')}
          isConnecting={connectingStates.tiktok}
        />
      </div>

      {connectedAccounts.length > 0 && (
        <div className="card p-lg mt-lg">
          <h3 className="font-semibold mb-md">Connected Accounts</h3>
          <div className="space-y-sm">
            {connectedAccounts.map((account) => (
              <div key={account.accountId} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-sm">
                  <span className="capitalize font-medium">{account.platform}</span>
                  <span className="text-caption">@{account.accountName}</span>
                </div>
                <span className="text-sm text-green-600">Connected</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
