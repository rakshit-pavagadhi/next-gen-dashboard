"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 space-y-6">
      <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
        <AlertCircle className="w-8 h-8" />
      </div>
      
      <div className="text-center space-y-2 max-w-md">
        <h2 className="text-2xl font-bold text-white">Something went wrong!</h2>
        <p className="text-zinc-400">
          We encountered an unexpected error while loading your dashboard. Please try again or contact support if the problem persists.
        </p>
      </div>

      <button
        onClick={() => reset()}
        className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full font-medium transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
