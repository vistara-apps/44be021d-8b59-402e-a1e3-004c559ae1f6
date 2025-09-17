'use client';

import { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import type { Gig, UserLocation } from '../lib/types';

interface GigMapProps {
  gigs: Gig[];
  userLocation: UserLocation | null;
  onGigSelect: (gigId: string) => void;
}

export function GigMap({ gigs, userLocation, onGigSelect }: GigMapProps) {
  const [selectedGig, setSelectedGig] = useState<Gig | null>(null);

  // Mock map implementation - in a real app, you'd use Google Maps or similar
  return (
    <div className="relative h-full bg-gray-100">
      {/* Map Container */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
          <p className="text-muted text-sm">Interactive Map View</p>
          <p className="text-xs text-muted mt-1">
            {gigs.length} gigs in your area
          </p>
        </div>
      </div>

      {/* Map Markers */}
      <div className="absolute inset-0 p-4">
        {/* User Location */}
        {userLocation && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg">
              <div className="w-8 h-8 bg-blue-600 bg-opacity-20 rounded-full absolute -top-2 -left-2 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* Gig Markers */}
        {gigs.slice(0, 5).map((gig, index) => (
          <div
            key={gig.gigId}
            className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${
              index === 0 ? 'top-1/3 left-1/4' :
              index === 1 ? 'top-1/4 right-1/3' :
              index === 2 ? 'bottom-1/3 left-1/3' :
              index === 3 ? 'bottom-1/4 right-1/4' :
              'top-2/3 right-1/2'
            }`}
            onClick={() => setSelectedGig(gig)}
          >
            <div className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold ${
              gig.status === 'available' ? 'bg-accent' :
              gig.status === 'claimed' ? 'bg-orange-500' :
              'bg-green-600'
            }`}>
              ${gig.payoutAmount}
            </div>
          </div>
        ))}
      </div>

      {/* Gig Details Popup */}
      {selectedGig && (
        <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg shadow-modal p-4 animate-slide-up">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-medium text-foreground">{selectedGig.description}</h3>
              <p className="text-sm text-muted">{selectedGig.location}</p>
            </div>
            <button
              onClick={() => setSelectedGig(null)}
              className="text-muted hover:text-foreground"
            >
              ×
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-muted">
              <Navigation className="w-4 h-4 mr-1" />
              0.5 km away
            </div>
            <div className="text-lg font-semibold text-accent">
              ${selectedGig.payoutAmount}
            </div>
          </div>
          
          {selectedGig.status === 'available' && (
            <button
              onClick={() => {
                onGigSelect(selectedGig.gigId);
                setSelectedGig(null);
              }}
              className="accept-button w-full mt-3"
            >
              Accept Gig
            </button>
          )}
        </div>
      )}
    </div>
  );
}
