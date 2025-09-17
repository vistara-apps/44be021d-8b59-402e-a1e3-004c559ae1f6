'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h2 className="text-xl font-semibold text-foreground mb-4">
          Something went wrong!
        </h2>
        <p className="text-muted mb-6">
          We encountered an error while loading GigDrop. Please try again.
        </p>
        <button
          onClick={reset}
          className="primary-button"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
