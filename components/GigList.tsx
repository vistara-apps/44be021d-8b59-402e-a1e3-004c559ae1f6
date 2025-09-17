'use client';

import { useRouter } from 'next/navigation';
import { GigCard } from './GigCard';
import type { Gig } from '../lib/types';

interface GigListProps {
  gigs: Gig[];
  onGigAccept: (gigId: string) => void;
}

export function GigList({ gigs, onGigAccept }: GigListProps) {
  const router = useRouter();

  const handleGigClick = (gig: Gig) => {
    router.push(`/gig/${gig.gigId}`);
  };

  if (gigs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center p-4">
        <div className="text-4xl mb-4">🎯</div>
        <h3 className="text-lg font-medium text-foreground mb-2">No gigs nearby</h3>
        <p className="text-muted text-sm">
          Check back later or expand your search radius
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4 overflow-y-auto h-full">
      {gigs.map((gig) => (
        <GigCard
          key={gig.gigId}
          gig={gig}
          variant={gig.status}
          onClick={() => handleGigClick(gig)}
          onAccept={() => onGigAccept(gig.gigId)}
        />
      ))}
    </div>
  );
}
