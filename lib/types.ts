export interface User {
  userId: string;
  walletAddress: string;
  farcasterId: string;
  reputationScore: number;
  currentLocation?: UserLocation;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Gig {
  gigId: string;
  posterId: string;
  workerId?: string;
  description: string;
  location: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  status: 'available' | 'claimed' | 'complete';
  payoutAmount: number;
  createdAt: Date;
  completedAt?: Date;
  category?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
  senderType: 'poster' | 'worker';
}

export interface GigFilter {
  radius: number; // in kilometers
  minPayout?: number;
  maxPayout?: number;
  category?: string;
}
