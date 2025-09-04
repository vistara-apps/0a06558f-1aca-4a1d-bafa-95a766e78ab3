'use client';

import { useState, ChangeEvent } from 'react';
import { UploadArea } from './UploadArea';
import { TextInputWithLabel } from './TextInputWithLabel';
import { PrimaryButton } from './PrimaryButton';
import { LoadingSpinner } from './LoadingSpinner';
import { AdCard } from './AdCard';
import { AIService } from '../services/ai-service';
import { StorageService } from '../services/storage-service';
import { GenerationRequest, GeneratedAd, VisualAsset, AdCopy } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AdGeneratorProps {
  userId: string;
  userCredits: number;
  onCreditsUpdate: (newCredits: number) => void;
}

export function AdGenerator({ userId, userCredits, onCreditsUpdate }: AdGeneratorProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [productDescription, setProductDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [adGoal, setAdGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAds, setGeneratedAds] = useState<{
    visuals: VisualAsset[];
    copy: AdCopy[];
  } | null>(null);
  const [postingStates, setPostingStates] = useState<Record<string, boolean>>({});

  const canGenerate = selectedFile && productDescription.trim() && targetAudience.trim() && adGoal.trim() && userCredits > 0;

  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    
    try {
      // Use a credit
      const creditUsed = StorageService.useCredit(userId);
      if (!creditUsed) {
        throw new Error('No credits available');
      }

      const request: GenerationRequest = {
        productImage: selectedFile!,
        productDescription: productDescription.trim(),
        targetAudience: targetAudience.trim(),
        adGoal: adGoal.trim()
      };

      const result = await AIService.generateCompleteAd(request);
      
      // Save the generated ad
      const generatedAd: GeneratedAd = {
        adId: uuidv4(),
        userId,
        promptText: `${productDescription} for ${targetAudience} to ${adGoal}`,
        productDescription,
        visualAssets: result.visuals,
        copyText: result.copy,
        postedTo: [],
        createdAt: new Date()
      };

      StorageService.saveGeneratedAd(generatedAd);
      setGeneratedAds(result);
      onCreditsUpdate(userCredits - 1);

    } catch (error) {
      console.error('Error generating ads:', error);
      alert('Failed to generate ads. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePost = async (visualId: string, copyId: string, platform: string) => {
    const postKey = `${visualId}-${copyId}`;
    setPostingStates(prev => ({ ...prev, [postKey]: true }));

    try {
      // Simulate posting delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, this would call the social media API
      console.log(`Posted ad to ${platform}:`, { visualId, copyId });
      
      alert(`Successfully posted to ${platform}!`);
      
    } catch (error) {
      console.error('Error posting ad:', error);
      alert('Failed to post ad. Please try again.');
    } finally {
      setPostingStates(prev => ({ ...prev, [postKey]: false }));
    }
  };

  const resetForm = () => {
    setSelectedFile(null);
    setProductDescription('');
    setTargetAudience('');
    setAdGoal('');
    setGeneratedAds(null);
  };

  if (isGenerating) {
    return <LoadingSpinner variant="fullScreen" />;
  }

  return (
    <div className="space-y-xl">
      {/* Credits Display */}
      <div className="card p-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-heading">Generation Credits</h3>
            <p className="text-caption">Use credits to generate AI ads</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-primary">{userCredits}</span>
            <p className="text-caption">remaining</p>
          </div>
        </div>
      </div>

      {/* Generated Results */}
      {generatedAds && (
        <div className="space-y-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-heading">Generated Ad Variations</h2>
            <PrimaryButton onClick={resetForm} className="text-sm px-4 py-2">
              Create New Ad
            </PrimaryButton>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {generatedAds.visuals.map((visual, index) => {
              const copy = generatedAds.copy[index] || generatedAds.copy[0];
              const postKey = `${visual.id}-${copy.id}`;
              
              return (
                <AdCard
                  key={`${visual.id}-${copy.id}`}
                  visual={visual}
                  copy={copy}
                  variant="generated"
                  onPost={() => handlePost(visual.id, copy.id, copy.platform)}
                  isPosting={postingStates[postKey]}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Generation Form */}
      {!generatedAds && (
        <div className="space-y-lg">
          <div className="text-center">
            <h2 className="text-display mb-md">Create AI-Powered Social Ads</h2>
            <p className="text-body max-w-2xl mx-auto">
              Upload your product image and let AI generate compelling visuals and copy 
              optimized for TikTok and Instagram.
            </p>
          </div>

          <div className="card p-xl space-y-lg max-w-2xl mx-auto">
            {/* File Upload */}
            <div>
              <h3 className="text-lg font-semibold mb-md">1. Upload Product Image</h3>
              <UploadArea onFileSelect={setSelectedFile} />
              {selectedFile && (
                <div className="mt-md p-md bg-green-50 rounded-md">
                  <p className="text-sm text-green-800">
                    ✓ {selectedFile.name} uploaded successfully
                  </p>
                </div>
              )}
            </div>

            {/* Product Description */}
            <div>
              <h3 className="text-lg font-semibold mb-md">2. Describe Your Product</h3>
              <TextInputWithLabel
                id="product-description"
                label="Product Description"
                variant="textarea"
                placeholder="e.g., Organic skincare serum that reduces wrinkles and brightens skin..."
                value={productDescription}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setProductDescription(e.target.value)}
              />
            </div>

            {/* Target Audience */}
            <div>
              <h3 className="text-lg font-semibold mb-md">3. Define Your Audience</h3>
              <TextInputWithLabel
                id="target-audience"
                label="Target Audience"
                placeholder="e.g., Women aged 25-40 interested in natural beauty products"
                value={targetAudience}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setTargetAudience(e.target.value)}
              />
            </div>

            {/* Ad Goal */}
            <div>
              <h3 className="text-lg font-semibold mb-md">4. Set Your Goal</h3>
              <TextInputWithLabel
                id="ad-goal"
                label="What action do you want users to take?"
                placeholder="e.g., Visit website, make purchase, sign up for newsletter"
                value={adGoal}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setAdGoal(e.target.value)}
              />
            </div>

            {/* Generate Button */}
            <div className="pt-md">
              <PrimaryButton
                onClick={handleGenerate}
                disabled={!canGenerate}
                className="text-lg py-4"
              >
                {userCredits > 0 
                  ? `Generate AI Ads (${userCredits} credits)` 
                  : 'No Credits Available'
                }
              </PrimaryButton>
              
              {userCredits === 0 && (
                <p className="text-sm text-red-500 text-center mt-2">
                  You need credits to generate ads. Upgrade your plan to continue.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
