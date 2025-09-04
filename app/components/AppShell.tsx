'use client';

import { ReactNode } from 'react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Identity, Avatar, Name, Address } from '@coinbase/onchainkit/identity';
import { useAccount } from 'wagmi';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { address, isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-surface/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="app-container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-sm">AS</span>
              </div>
              <div>
                <h1 className="text-heading text-text-primary">AdSpark AI</h1>
                <p className="text-caption">Ignite your social ads</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {isConnected && address ? (
                <Identity address={address}>
                  <Avatar />
                  <Name />
                  <Address />
                </Identity>
              ) : (
                <ConnectWallet />
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-container py-xl">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-surface/80 backdrop-blur-sm mt-xl">
        <div className="app-container py-lg">
          <div className="text-center">
            <p className="text-caption">
              Powered by AI • Built on Base • {new Date().getFullYear()} AdSpark AI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
