export interface User {
  userId: string;
  farcasterId?: string;
  connectedSocialAccounts: SocialAccount[];
  subscriptionTier: 'free' | 'basic' | 'pro';
  generationCredits: number;
}

export interface SocialAccount {
  platform: 'tiktok' | 'instagram';
  accountId: string;
  accountName: string;
  isConnected: boolean;
}

export interface GeneratedAd {
  adId: string;
  userId: string;
  promptText: string;
  productDescription: string;
  visualAssets: VisualAsset[];
  copyText: AdCopy[];
  postedTo: string[];
  performanceMetrics?: PerformanceMetrics;
  createdAt: Date;
}

export interface VisualAsset {
  id: string;
  imageUrl: string;
  style: string;
  prompt: string;
}

export interface AdCopy {
  id: string;
  headline: string;
  bodyText: string;
  callToAction: string;
  platform: 'tiktok' | 'instagram';
}

export interface PerformanceMetrics {
  impressions: number;
  clicks: number;
  engagement: number;
  ctr: number;
}

export interface GenerationRequest {
  productImage: File;
  productDescription: string;
  targetAudience: string;
  adGoal: string;
}
