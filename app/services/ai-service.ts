import OpenAI from 'openai';
import { GenerationRequest, VisualAsset, AdCopy } from '../types';

let openai: OpenAI | null = null;

function getOpenAI(): OpenAI {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || 'dummy-key-for-build',
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    });
  }
  return openai;
}

export class AIService {
  static async generateAdCopy(request: GenerationRequest): Promise<AdCopy[]> {
    try {
      const prompt = `
Create 3 compelling social media ad variations for a ${request.productDescription}.

Target Audience: ${request.targetAudience}
Ad Goal: ${request.adGoal}

For each variation, provide:
1. A catchy headline (max 60 characters)
2. Engaging body text (max 125 characters for Instagram, max 100 for TikTok)
3. A strong call-to-action phrase

Create one variation optimized for Instagram and two for TikTok.
Focus on emotions, benefits, and urgency.
Use modern social media language and trending phrases.

Format as JSON array with objects containing: headline, bodyText, callToAction, platform
`;

      const completion = await getOpenAI().chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 1000,
      });

      const response = completion.choices[0]?.message?.content;
      if (!response) throw new Error('No response from AI');

      // Parse the JSON response
      const jsonMatch = response.match(/\[[\s\S]*\]/);
      if (!jsonMatch) throw new Error('Invalid JSON response');

      const adCopyData = JSON.parse(jsonMatch[0]);
      
      return adCopyData.map((copy: any, index: number) => ({
        id: `copy-${Date.now()}-${index}`,
        headline: copy.headline,
        bodyText: copy.bodyText,
        callToAction: copy.callToAction,
        platform: copy.platform
      }));

    } catch (error) {
      console.error('Error generating ad copy:', error);
      // Fallback copy
      return [
        {
          id: `copy-${Date.now()}-1`,
          headline: '🔥 Don\'t Miss Out!',
          bodyText: `Transform your life with ${request.productDescription}. Limited time offer!`,
          callToAction: 'Shop Now',
          platform: 'instagram' as const
        },
        {
          id: `copy-${Date.now()}-2`,
          headline: 'This Changed Everything ✨',
          bodyText: `POV: You discovered ${request.productDescription} and your life got 10x better`,
          callToAction: 'Get Yours',
          platform: 'tiktok' as const
        },
        {
          id: `copy-${Date.now()}-3`,
          headline: 'Mind = Blown 🤯',
          bodyText: `Everyone's talking about ${request.productDescription}. Here's why...`,
          callToAction: 'Learn More',
          platform: 'tiktok' as const
        }
      ];
    }
  }

  static async generateVisualPrompts(request: GenerationRequest): Promise<string[]> {
    try {
      const prompt = `
Create 3 distinct visual style prompts for product photography of: ${request.productDescription}

Target audience: ${request.targetAudience}
Ad goal: ${request.adGoal}

Generate 3 different aesthetic styles:
1. Clean and minimal
2. Lifestyle/aspirational 
3. Bold and dynamic

Each prompt should be detailed and specify:
- Lighting style
- Background/setting
- Color palette
- Composition
- Mood/feeling

Format as a simple array of 3 strings, each being a complete image generation prompt.
`;

      const completion = await getOpenAI().chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 800,
      });

      const response = completion.choices[0]?.message?.content;
      if (!response) throw new Error('No response from AI');

      // Extract prompts from response
      const lines = response.split('\n').filter(line => line.trim().length > 20);
      const prompts = lines.slice(0, 3).map(line => 
        line.replace(/^\d+\.?\s*/, '').replace(/^["']|["']$/g, '').trim()
      );

      return prompts.length >= 3 ? prompts : [
        `Clean, minimal product photography of ${request.productDescription}, white background, soft natural lighting, centered composition, high-end commercial style`,
        `Lifestyle shot of ${request.productDescription} in use, warm golden hour lighting, aspirational setting, depth of field, Instagram aesthetic`,
        `Bold, dynamic product shot of ${request.productDescription}, vibrant colors, dramatic lighting, creative angle, eye-catching composition for social media`
      ];

    } catch (error) {
      console.error('Error generating visual prompts:', error);
      return [
        `Professional product photography of ${request.productDescription}, clean white background, studio lighting`,
        `Lifestyle photography of ${request.productDescription}, natural setting, warm lighting, aspirational mood`,
        `Creative product shot of ${request.productDescription}, bold colors, dynamic composition, social media optimized`
      ];
    }
  }

  static async generateVisuals(prompts: string[]): Promise<VisualAsset[]> {
    // Since we can't actually generate images in this demo, we'll create mock assets
    // In a real implementation, you would use DALL-E or another image generation API
    
    const mockImages = [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'
    ];

    const styles = ['Clean & Minimal', 'Lifestyle', 'Bold & Dynamic'];

    return prompts.map((prompt, index) => ({
      id: `visual-${Date.now()}-${index}`,
      imageUrl: mockImages[index] || mockImages[0],
      style: styles[index] || 'Custom',
      prompt: prompt
    }));
  }

  static async generateCompleteAd(request: GenerationRequest): Promise<{
    visuals: VisualAsset[];
    copy: AdCopy[];
  }> {
    try {
      // Generate both visuals and copy concurrently
      const [visualPrompts, copy] = await Promise.all([
        this.generateVisualPrompts(request),
        this.generateAdCopy(request)
      ]);

      const visuals = await this.generateVisuals(visualPrompts);

      return { visuals, copy };
    } catch (error) {
      console.error('Error generating complete ad:', error);
      throw new Error('Failed to generate ad content');
    }
  }
}
