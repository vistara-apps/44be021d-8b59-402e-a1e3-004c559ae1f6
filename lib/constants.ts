export const APP_CONFIG = {
  name: 'GigDrop',
  tagline: 'Instant Gigs, Local Payouts',
  description: 'A Base MiniApp connecting users with same-day micro-gigs based on proximity',
  version: '1.0.0',
  
  // Business model
  platformFeePercentage: 0.05, // 5%
  
  // Location settings
  defaultRadius: 5, // kilometers
  maxRadius: 25, // kilometers
  
  // Payout settings
  minPayout: 5,
  maxPayout: 100,
  
  // UI settings
  maxGigsDisplayed: 50,
  refreshInterval: 30000, // 30 seconds
} as const;

export const GIG_CATEGORIES = [
  { id: 'grocery', name: 'Grocery Shopping', icon: '🛒' },
  { id: 'delivery', name: 'Package Delivery', icon: '📦' },
  { id: 'food', name: 'Food Pickup', icon: '🍕' },
  { id: 'errands', name: 'General Errands', icon: '✅' },
  { id: 'transport', name: 'Transportation', icon: '🚗' },
] as const;

export const GIG_STATUS = {
  AVAILABLE: 'available',
  CLAIMED: 'claimed',
  COMPLETE: 'complete',
} as const;

export const NOTIFICATION_TYPES = {
  NEW_GIG_NEARBY: 'new_gig_nearby',
  GIG_ACCEPTED: 'gig_accepted',
  GIG_COMPLETED: 'gig_completed',
  NEW_MESSAGE: 'new_message',
} as const;
