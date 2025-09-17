'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppShell } from '../../../components/AppShell';
import { GigDetails } from '../../../components/GigDetails';
import { ChatInterface } from '../../../components/ChatInterface';
import { GigService } from '../../../lib/gigs';
import type { Gig } from '../../../lib/types';
import { ArrowLeft } from 'lucide-react';

export default function GigDetailPage() {
  const params = useParams();
  const router = useRouter();
  const gigId = params.id as string;
  
  const [gig, setGig] = useState<Gig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    loadGig();
  }, [gigId]);

  const loadGig = async () => {
    try {
      setLoading(true);
      const gigData = await GigService.getGigById(gigId);
      setGig(gigData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gig');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptGig = async () => {
    if (!gig) return;
    
    try {
      await GigService.acceptGig(gig.gigId);
      setShowChat(true);
      // Reload gig to get updated status
      await loadGig();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to accept gig');
    }
  };

  const handleCompleteGig = async () => {
    if (!gig) return;
    
    try {
      await GigService.completeGig(gig.gigId);
      await loadGig();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete gig');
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

  if (error || !gig) {
    return (
      <AppShell>
        <div className="text-center py-8">
          <p className="text-red-600 mb-4">{error || 'Gig not found'}</p>
          <button 
            onClick={() => router.back()}
            className="primary-button"
          >
            Go Back
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center p-4 border-b border-gray-200">
          <button
            onClick={() => router.back()}
            className="mr-3 p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-medium">Gig Details</h1>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {showChat && gig.status === 'claimed' ? (
            <ChatInterface 
              gig={gig}
              onComplete={handleCompleteGig}
            />
          ) : (
            <GigDetails 
              gig={gig}
              onAccept={handleAcceptGig}
              onComplete={handleCompleteGig}
              onStartChat={() => setShowChat(true)}
            />
          )}
        </div>
      </div>
    </AppShell>
  );
}
