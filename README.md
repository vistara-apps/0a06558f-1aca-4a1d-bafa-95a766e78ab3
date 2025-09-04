# AdSpark AI - Base Mini App

Ignite your social ads with AI-powered visuals and copy, instantly.

## Features

- 🎨 **AI Visual Generator**: Upload a product image and generate 3-5 distinct visual variations
- ✍️ **AI Copywriter**: Generate compelling headlines and body copy for TikTok and Instagram
- 📱 **Social Integration**: Connect and post directly to test accounts
- 📊 **Performance Tracking**: Basic metrics and insights for posted ads
- 💎 **Subscription Tiers**: Free, Basic ($19.99/mo), and Pro ($49.99/mo) plans

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys:
   - OpenAI API key for content generation
   - OnchainKit API key for Base integration
   - Social media API keys (optional for demo)

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in your browser:**
   Visit [http://localhost:3000](http://localhost:3000)

## Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Web3**: OnchainKit, Wagmi, Viem
- **AI**: OpenAI GPT-4 for content generation
- **Storage**: LocalStorage (demo), designed for PostgreSQL/Prisma

## Architecture

### Data Models
- **User**: Wallet-based authentication with subscription tiers
- **GeneratedAd**: AI-generated content with performance tracking
- **Social Accounts**: Connected platform accounts for posting

### Core Services
- **AIService**: Content generation using OpenAI
- **StorageService**: Data persistence and user management

### Components
- **AdGenerator**: Main ad creation workflow
- **SocialConnections**: Platform account management
- **SubscriptionCard**: Plan management and upgrades

## Design System

Built with a comprehensive design system featuring:
- **Colors**: Light theme with primary blue and accent colors
- **Typography**: Display, heading, body, and caption text styles
- **Components**: Reusable UI components with consistent styling
- **Animations**: Smooth transitions and micro-interactions

## Deployment

This Base Mini App is designed to be deployed as a frame within:
- Base Wallet
- Farcaster clients
- Other Base-compatible platforms

## Environment Variables

Required for full functionality:
- `OPENAI_API_KEY`: For AI content generation
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: For Base integration
- Social media API keys for production posting features

## License

MIT License - see LICENSE file for details.
