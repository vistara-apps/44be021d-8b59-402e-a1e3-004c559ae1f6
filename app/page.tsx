'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '../components/AppShell';
import { GigMap } from '../components/GigMap';
import { GigList } from '../components/GigList';
import { LocationService } from '../lib/location';
import { GigService } from '../lib/gigs';
import type { Gig, UserLocation } from '../lib/types';

export default function HomePage() {
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setLoading(true);
      
      // Get user location
      const location = await LocationService.getCurrentLocation();
      setUserLocation(location);
      
      // Fetch nearby gigs
      const nearbyGigs = await GigService.getNearbyGigs(location, 5); // 5km radius
      setGigs(nearbyGigs);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gigs');
    } finally {
      setLoading(false);
    }
  };

  const handleGigAccept = async (gigId: string) => {
    try {
      await GigService.acceptGig(gigId);
      // Refresh gigs
      if (userLocation) {
        const updatedGigs = await GigService.getNearbyGigs(userLocation, 5);
        setGigs(updatedGigs);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to accept gig');
    }
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={initializeApp}
            className="primary-button"
          >
            Try Again
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div>
            <h1 className="text-xl font-semibold">Micro Gigs</h1>
            <p className="text-sm text-muted-foreground">
              {gigs.length} gigs nearby
            </p>
          </div>
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1 rounded-md text-sm transition-colors duration-200 ${
                viewMode === 'map'
                  ? 'bg-white shadow-sm text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Map
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm transition-colors duration-200 ${
                viewMode === 'list' 
                  ? 'bg-white shadow-sm text-primary' 
                  : 'text-muted hover:text-foreground'
              }`}
            >
              List
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {viewMode === 'map' ? (
            <GigMap 
              gigs={gigs} 
              userLocation={userLocation}
              onGigSelect={handleGigAccept}
            />
          ) : (
            <GigList 
              gigs={gigs}
              onGigAccept={handleGigAccept}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
