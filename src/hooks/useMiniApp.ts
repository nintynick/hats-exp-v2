"use client";

import { useEffect, useState, useCallback } from "react";
import { sdk } from "@farcaster/miniapp-sdk";

interface FarcasterContext {
  user?: {
    fid: number;
    username?: string;
    displayName?: string;
    pfpUrl?: string;
  };
}

export function useMiniApp() {
  const [isReady, setIsReady] = useState(false);
  const [context, setContext] = useState<FarcasterContext | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        // Get context first
        const ctx = await sdk.context;
        setContext(ctx as FarcasterContext);

        // Signal ready to hide splash screen
        await sdk.actions.ready();
        setIsReady(true);
      } catch (err) {
        console.error("Failed to initialize miniapp:", err);
        setError(err instanceof Error ? err.message : "Failed to initialize");
        // Still mark as ready to allow development outside Farcaster
        setIsReady(true);
      }
    };

    init();
  }, []);

  const close = useCallback(() => {
    sdk.actions.close();
  }, []);

  const openUrl = useCallback((url: string) => {
    sdk.actions.openUrl(url);
  }, []);

  return {
    isReady,
    context,
    error,
    close,
    openUrl,
    user: context?.user,
  };
}
