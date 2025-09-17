'use client';

import { MapPin, Clock, DollarSign } from 'lucide-react';
import type { Gig } from '../lib/types';

interface GigCardProps {
  gig: Gig;
  variant: 'available' | 'claimed' | 'complete';
  onClick?: () => void;
  onAccept?: () => void;
}

export function GigCard({ gig, variant, onClick, onAccept }: GigCardProps) {
  const getStatusColor = () => {
    switch (variant) {
      case 'available':
        return 'border-l-accent';
      case 'claimed':
        return 'border-l-orange-500';
      case 'complete':
        return 'border-l-green-600';
      default:
        return 'border-l-gray-300';
    }
  };

  const getStatusText = () => {
    switch (variant) {
      case 'available':
        return 'Available';
      case 'claimed':
        return 'In Progress';
      case 'complete':
        return 'Completed';
      default:
        return 'Unknown';
    }
  };

  return (
    <div 
      className={`gig-card border-l-4 ${getStatusColor()} cursor-pointer hover:shadow-lg transition-shadow duration-200`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-medium text-foreground mb-1 line-clamp-2">
            {gig.description}
          </h3>
          <div className="flex items-center text-sm text-muted mb-2">
            <MapPin className="w-4 h-4 mr-1" />
            {gig.location}
          </div>
        </div>
        <div className="text-right ml-4">
          <div className="text-lg font-semibold text-accent">
            ${gig.payoutAmount}
          </div>
          <div className={`text-xs px-2 py-1 rounded-full ${
            variant === 'available' ? 'bg-green-100 text-green-800' :
            variant === 'claimed' ? 'bg-orange-100 text-orange-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {getStatusText()}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center text-sm text-muted">
          <Clock className="w-4 h-4 mr-1" />
          {new Date(gig.createdAt).toLocaleDateString()}
        </div>
        
        {variant === 'available' && onAccept && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAccept();
            }}
            className="accept-button text-sm px-4 py-2"
          >
            Accept
          </button>
        )}
      </div>
    </div>
  );
}
