"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { useMintTopHat } from "@/hooks/useHats";

export function CreateTopHat() {
  const { address } = useAccount();
  const [details, setDetails] = useState("");
  const [imageURI, setImageURI] = useState("");

  const { mintTopHat, isPending, isConfirming, isSuccess, hash, error } = useMintTopHat();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address) return;
    mintTopHat(address, details, imageURI);
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-800/50 rounded-lg p-4">
        <h3 className="font-medium mb-2">What is a Top Hat?</h3>
        <p className="text-sm text-gray-400">
          A Top Hat is the root of a hat tree. It&apos;s self-administered, meaning the wearer
          controls it. You&apos;ll be minted the Top Hat and can create child hats under it.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Details / Description
          </label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="e.g., DAO Admin Role"
            rows={3}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Image URI (optional)
          </label>
          <input
            type="text"
            value={imageURI}
            onChange={(e) => setImageURI(e.target.value)}
            placeholder="https://example.com/hat.png or ipfs://..."
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
        >
          {isPending
            ? "Confirm in Wallet..."
            : isConfirming
            ? "Creating..."
            : "Create Top Hat"}
        </button>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-3 text-red-300 text-sm">
          Error: {error.message}
        </div>
      )}

      {isSuccess && hash && (
        <div className="bg-green-900/50 border border-green-700 rounded-lg p-3 text-green-300">
          <p className="font-medium">Top Hat Created!</p>
          <p className="text-sm mt-1 font-mono break-all">{hash}</p>
        </div>
      )}
    </div>
  );
}
