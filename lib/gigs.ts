import type { Gig, UserLocation, GigFilter } from './types';
import { LocationService } from './location';

// Mock data for demonstration
const MOCK_GIGS: Gig[] = [
  {
    gigId: '1',
    posterId: 'user123',
    description: 'Pick up groceries from Main St. Market',
    location: 'Main St. Market, Downtown',
    coordinates: { latitude: 40.7128, longitude: -74.0060 },
    status: 'available',
    payoutAmount: 15,
    createdAt: new Date(Date.now() - 3600000), // 1 hour ago
    category: 'grocery'
  },
  {
    gigId: '2',
    posterId: 'user456',
    description: 'Grocery run for elderly neighbor',
    location: 'Whole Foods, 5th Ave',
    coordinates: { latitude: 40.7589, longitude: -73.9851 },
    status: 'available',
    payoutAmount: 20,
    createdAt: new Date(Date.now() - 7200000), // 2 hours ago
    category: 'grocery'
  },
  {
    gigId: '3',
    posterId: 'user789',
    description: 'Mini help with package pickup',
    location: 'UPS Store, Broadway',
    coordinates: { latitude: 40.7505, longitude: -73.9934 },
    status: 'available',
    payoutAmount: 10,
    createdAt: new Date(Date.now() - 1800000), // 30 minutes ago
    category: 'delivery'
  },
  {
    gigId: '4',
    posterId: 'user101',
    description: 'Quick coffee run for office',
    location: 'Starbucks, Wall St',
    coordinates: { latitude: 40.7074, longitude: -74.0113 },
    status: 'claimed',
    workerId: 'current-user',
    payoutAmount: 12,
    createdAt: new Date(Date.now() - 5400000), // 1.5 hours ago
    category: 'food'
  }
];

export class GigService {
  static async getNearbyGigs(
    userLocation: UserLocation,
    radiusKm: number = 5,
    filter?: GigFilter
  ): Promise<Gig[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    let filteredGigs = MOCK_GIGS.filter(gig => {
      if (!gig.coordinates) return false;
      
      const distance = LocationService.calculateDistance(
        userLocation,
        gig.coordinates
      );
      
      return distance <= radiusKm;
    });

    // Apply additional filters
    if (filter) {
      if (filter.minPayout) {
        filteredGigs = filteredGigs.filter(gig => gig.payoutAmount >= filter.minPayout!);
      }
      if (filter.maxPayout) {
        filteredGigs = filteredGigs.filter(gig => gig.payoutAmount <= filter.maxPayout!);
      }
      if (filter.category) {
        filteredGigs = filteredGigs.filter(gig => gig.category === filter.category);
      }
    }

    // Sort by creation time (newest first)
    return filteredGigs.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  static async getGigById(gigId: string): Promise<Gig> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const gig = MOCK_GIGS.find(g => g.gigId === gigId);
    if (!gig) {
      throw new Error('Gig not found');
    }

    return gig;
  }

  static async acceptGig(gigId: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const gigIndex = MOCK_GIGS.findIndex(g => g.gigId === gigId);
    if (gigIndex === -1) {
      throw new Error('Gig not found');
    }

    if (MOCK_GIGS[gigIndex].status !== 'available') {
      throw new Error('Gig is no longer available');
    }

    // Update gig status
    MOCK_GIGS[gigIndex] = {
      ...MOCK_GIGS[gigIndex],
      status: 'claimed',
      workerId: 'current-user'
    };
  }

  static async completeGig(gigId: string): Promise<void> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const gigIndex = MOCK_GIGS.findIndex(g => g.gigId === gigId);
    if (gigIndex === -1) {
      throw new Error('Gig not found');
    }

    if (MOCK_GIGS[gigIndex].status !== 'claimed') {
      throw new Error('Gig cannot be completed');
    }

    // Update gig status
    MOCK_GIGS[gigIndex] = {
      ...MOCK_GIGS[gigIndex],
      status: 'complete',
      completedAt: new Date()
    };

    // Simulate wallet payout
    await this.processPayment(MOCK_GIGS[gigIndex]);
  }

  private static async processPayment(gig: Gig): Promise<void> {
    // In a real app, this would integrate with Base wallet
    console.log(`Processing payment of $${gig.payoutAmount * 0.95} for gig ${gig.gigId}`);
    
    // Simulate blockchain transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log(`Payment completed for gig ${gig.gigId}`);
  }

  static async createGig(gigData: Omit<Gig, 'gigId' | 'createdAt' | 'status'>): Promise<Gig> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newGig: Gig = {
      ...gigData,
      gigId: Date.now().toString(),
      status: 'available',
      createdAt: new Date()
    };

    MOCK_GIGS.unshift(newGig);
    return newGig;
  }
}
