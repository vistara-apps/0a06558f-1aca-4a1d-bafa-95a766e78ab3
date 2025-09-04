'use client';

import { PrimaryButton } from './PrimaryButton';

interface SocialConnectButtonProps {
  platform: 'tiktok' | 'instagram';
  isConnected: boolean;
  onConnect: () => void;
  isConnecting?: boolean;
}

export function SocialConnectButton({ 
  platform, 
  isConnected, 
  onConnect,
  isConnecting = false 
}: SocialConnectButtonProps) {
  const platformConfig = {
    tiktok: {
      name: 'TikTok',
      color: 'bg-black',
      icon: '🎵'
    },
    instagram: {
      name: 'Instagram',
      color: 'bg-gradient-to-r from-purple-500 to-pink-500',
      icon: '📸'
    }
  };

  const config = platformConfig[platform];

  return (
    <div className="card p-lg">
      <div className="flex items-center space-x-md">
        <div className={`w-12 h-12 ${config.color} rounded-lg flex items-center justify-center text-white text-xl`}>
          {config.icon}
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{config.name}</h3>
          <p className="text-caption">
            {isConnected ? 'Connected' : 'Not connected'}
          </p>
        </div>
        
        <div>
          {isConnected ? (
            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
              ✓ Connected
            </span>
          ) : (
            <PrimaryButton
              onClick={onConnect}
              loading={isConnecting}
              className="text-sm px-4 py-2"
            >
              Connect
            </PrimaryButton>
          )}
        </div>
      </div>
    </div>
  );
}
