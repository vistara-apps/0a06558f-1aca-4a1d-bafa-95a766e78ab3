'use client';

import { VisualAsset, AdCopy } from '../types';
import { PrimaryButton } from './PrimaryButton';
import { useState } from 'react';

interface AdCardProps {
  visual: VisualAsset;
  copy: AdCopy;
  variant?: 'generated' | 'preview';
  onPost?: () => void;
  isPosting?: boolean;
}

export function AdCard({ 
  visual, 
  copy, 
  variant = 'generated',
  onPost,
  isPosting = false 
}: AdCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="card p-lg space-y-md animate-fade-in">
      {/* Visual */}
      <div className="relative aspect-square rounded-md overflow-hidden bg-gray-100">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          </div>
        )}
        <img
          src={visual.imageUrl}
          alt="Generated ad visual"
          className={`w-full h-full object-cover transition-opacity ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
        />
        
        <div className="absolute top-2 right-2">
          <span className="px-2 py-1 bg-black/50 text-white text-xs rounded-sm">
            {visual.style}
          </span>
        </div>
      </div>

      {/* Copy Content */}
      <div className="space-y-sm">
        <div>
          <h3 className="font-semibold text-text-primary text-lg leading-tight">
            {copy.headline}
          </h3>
        </div>
        
        <p className="text-body text-sm">
          {copy.bodyText}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
            {copy.platform.toUpperCase()}
          </span>
          
          <span className="text-sm font-medium text-primary">
            {copy.callToAction}
          </span>
        </div>
      </div>

      {/* Actions */}
      {variant === 'generated' && onPost && (
        <div className="pt-md border-t border-white/10">
          <PrimaryButton
            onClick={onPost}
            loading={isPosting}
            className="text-sm py-2"
          >
            Post to {copy.platform}
          </PrimaryButton>
        </div>
      )}
    </div>
  );
}
