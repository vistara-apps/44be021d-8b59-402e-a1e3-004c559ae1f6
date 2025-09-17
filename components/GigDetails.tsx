'use client';

import { MapPin, Clock, DollarSign, User, MessageCircle } from 'lucide-react';
import type { Gig } from '../lib/types';

interface GigDetailsProps {
  gig: Gig;
  onAccept?: () => void;
  onComplete?: () => void;
  onStartChat?: () => void;
}

export function GigDetails({ gig, onAccept, onComplete, onStartChat }: GigDetailsProps) {
  const getStatusColor = () => {
    switch (gig.status) {
      case 'available':
        return 'text-green-600 bg-green-100';
      case 'claimed':
        return 'text-orange-600 bg-orange-100';
      case 'complete':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = () => {
    switch (gig.status) {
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
    <div className="p-4 space-y-6">
      {/* Status Badge */}
      <div className="flex justify-center">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>

      {/* Gig Info */}
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {gig.description}
          </h2>
          <div className="flex items-center text-muted mb-2">
            <MapPin className="w-5 h-5 mr-2" />
            {gig.location}
          </div>
          <div className="flex items-center text-muted">
            <Clock className="w-5 h-5 mr-2" />
            Posted {new Date(gig.createdAt).toLocaleDateString()}
          </div>
        </div>

        {/* Payout */}
        <div className="bg-accent bg-opacity-10 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <DollarSign className="w-6 h-6 text-accent mr-2" />
              <span className="text-lg font-semibold text-foreground">
                Payout
              </span>
            </div>
            <span className="text-2xl font-bold text-accent">
              ${gig.payoutAmount}
            </span>
          </div>
          <p className="text-sm text-muted mt-2">
            You'll receive ${(gig.payoutAmount * 0.95).toFixed(2)} after 5% platform fee
          </p>
        </div>

        {/* Poster Info */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-primary bg-opacity-20 rounded-full flex items-center justify-center mr-3">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Posted by</p>
              <p className="text-sm text-muted">User #{gig.posterId.slice(-6)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {gig.status === 'available' && onAccept && (
          <button
            onClick={onAccept}
            className="accept-button w-full"
          >
            Accept This Gig
          </button>
        )}

        {gig.status === 'claimed' && (
          <div className="space-y-3">
            {onStartChat && (
              <button
                onClick={onStartChat}
                className="primary-button w-full flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat with Poster
              </button>
            )}
            {onComplete && (
              <button
                onClick={onComplete}
                className="complete-button w-full"
              >
                Mark as Complete
              </button>
            )}
          </div>
        )}

        {gig.status === 'complete' && (
          <div className="text-center py-4">
            <div className="text-4xl mb-2">✅</div>
            <p className="text-lg font-medium text-foreground">Gig Completed!</p>
            <p className="text-sm text-muted">Payment has been sent to your wallet</p>
          </div>
        )}
      </div>
    </div>
  );
}
