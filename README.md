# GigDrop - Instant Gigs, Local Payouts

A Base MiniApp connecting users with same-day micro-gigs based on proximity, ensuring reliable completion and flexible earning.

## Features

- **Proximity-Based Gig Discovery**: Find micro-gigs within your specified radius
- **In-App Gig Acceptance & Chat**: Accept gigs and communicate directly with posters
- **Task Completion Verification**: Simple confirmation mechanisms for reliability
- **Streamlined Wallet Payouts**: Automatic payments to Base wallet upon completion

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS
- **Blockchain**: Base (via MiniKit)
- **TypeScript**: Full type safety
- **Icons**: Lucide React

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and add your API keys:
   ```bash
   NEXT_PUBLIC_MINIKIT_API_KEY=your_minikit_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page with gig discovery
│   ├── providers.tsx      # MiniKit provider setup
│   └── gig/[id]/         # Individual gig pages
├── components/            # Reusable UI components
│   ├── AppShell.tsx      # Main app container
│   ├── GigCard.tsx       # Gig display component
│   ├── GigMap.tsx        # Map view for gigs
│   ├── GigList.tsx       # List view for gigs
│   ├── GigDetails.tsx    # Detailed gig view
│   └── ChatInterface.tsx # In-app messaging
├── lib/                  # Utilities and services
│   ├── types.ts          # TypeScript type definitions
│   ├── location.ts       # Location services
│   ├── gigs.ts           # Gig management service
│   └── constants.ts      # App configuration
└── public/               # Static assets
```

## Key Components

### GigCard
Displays gig information with different variants:
- `available`: Green accent, shows "Accept" button
- `claimed`: Orange accent, shows "In Progress"
- `complete`: Green accent, shows "Completed"

### GigMap
Interactive map view showing:
- User location with blue marker
- Gig locations with colored markers based on status
- Popup details when markers are clicked

### ChatInterface
Real-time messaging between gig posters and workers:
- Message bubbles with sender identification
- Timestamp display
- "Mark as Complete" functionality

## Business Model

- **Commission**: 5% platform fee on completed gigs
- **Instant Payouts**: Direct to Base wallet upon completion
- **Micro-transactions**: Optimized for small, frequent payments

## Location Services

The app uses browser geolocation to:
- Find nearby gigs within specified radius
- Calculate distances between user and gigs
- Enable proximity-based matching

## Development Notes

- Uses mock data for demonstration (replace with real API)
- Location permissions required for core functionality
- Responsive design optimized for mobile devices
- Error handling for location access and network issues

## Deployment

The app is ready for deployment on Vercel or similar platforms. Make sure to:

1. Set environment variables in your deployment platform
2. Configure domain settings for Base MiniKit
3. Test location services on HTTPS (required for geolocation)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
