"use client";

import { useState } from "react";
import { useMintHat } from "@/hooks/useHats";
import { parseHatId } from "@/lib/hats";
import { isAddress } from "viem";

export function MintHat() {
  const [hatIdInput, setHatIdInput] = useState("");
  const [wearerAddress, setWearerAddress] = useState("");

  const { mintHat, isPending, isConfirming, isSuccess, hash, error } = useMintHat();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAddress(wearerAddress)) {
      alert("Invalid wearer address");
      return;
    }

    try {
      const parsedHatId = parseHatId(hatIdInput);
      mintHat(parsedHatId, wearerAddress as `0x${string}`);
    } catch {
      alert("Invalid hat ID format");
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-800/50 rounded-lg p-4">
        <h3 className="font-medium mb-2">Mint a Hat</h3>
        <p className="text-sm text-gray-400">
          Assign a hat to someone. You must be an admin of the hat to mint it to others.
          The recipient must be eligible and the hat must be active.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Hat ID *
          </label>
          <input
            type="text"
            value={hatIdInput}
            onChange={(e) => setHatIdInput(e.target.value)}
            placeholder="0x... or decimal"
            required
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Wearer Address *
          </label>
          <input
            type="text"
            value={wearerAddress}
            onChange={(e) => setWearerAddress(e.target.value)}
            placeholder="0x..."
            required
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !hatIdInput || !wearerAddress}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
        >
          {isPending
            ? "Confirm in Wallet..."
            : isConfirming
            ? "Minting..."
            : "Mint Hat"}
        </button>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-3 text-red-300 text-sm">
          Error: {error.message}
        </div>
      )}

      {isSuccess && hash && (
        <div className="bg-green-900/50 border border-green-700 rounded-lg p-3 text-green-300">
          <p className="font-medium">Hat Minted!</p>
          <p className="text-sm mt-1 font-mono break-all">{hash}</p>
        </div>
      )}
    </div>
  );
}
