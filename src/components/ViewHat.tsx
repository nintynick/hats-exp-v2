"use client";

import { useState } from "react";
import { useAccount } from "wagmi";
import { useHatDetails, useIsWearerOfHat, useIsAdminOfHat } from "@/hooks/useHats";
import { parseHatId, formatHatId } from "@/lib/hats";

export function ViewHat() {
  const { address } = useAccount();
  const [hatIdInput, setHatIdInput] = useState("");
  const [hatId, setHatId] = useState<bigint | undefined>();

  const { data: hatDetails, isLoading, error } = useHatDetails(hatId);
  const { data: isWearer } = useIsWearerOfHat(address, hatId);
  const { data: isAdmin } = useIsAdminOfHat(address, hatId);

  const handleLookup = () => {
    try {
      const parsed = parseHatId(hatIdInput);
      setHatId(parsed);
    } catch {
      alert("Invalid hat ID format");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Hat ID</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={hatIdInput}
            onChange={(e) => setHatIdInput(e.target.value)}
            placeholder="0x... or decimal"
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
          <button
            onClick={handleLookup}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Lookup
          </button>
        </div>
      </div>

      {isLoading && <div className="text-gray-400">Loading hat details...</div>}

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-3 text-red-300">
          Error loading hat: {error.message}
        </div>
      )}

      {hatDetails && hatId && (
        <div className="bg-gray-800 rounded-lg p-4 space-y-3">
          <div>
            <p className="text-xs text-gray-500">Hat ID</p>
            <p className="font-mono text-xs break-all">{formatHatId(hatId)}</p>
          </div>

          {hatDetails[5] && (
            <div>
              <p className="text-xs text-gray-500">Image</p>
              <img
                src={hatDetails[5]}
                alt="Hat"
                className="w-16 h-16 rounded-lg object-cover mt-1"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          )}

          <div>
            <p className="text-xs text-gray-500">Details</p>
            <p className="text-sm">{hatDetails[0] || "(no details)"}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-gray-500">Supply</p>
              <p className="text-sm">
                {hatDetails[2].toString()} / {hatDetails[1].toString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-sm">
                {hatDetails[8] ? (
                  <span className="text-green-400">Active</span>
                ) : (
                  <span className="text-red-400">Inactive</span>
                )}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Mutable</p>
              <p className="text-sm">{hatDetails[7] ? "Yes" : "No"}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-500">Eligibility Module</p>
            <p className="font-mono text-xs break-all">{hatDetails[3]}</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Toggle Module</p>
            <p className="font-mono text-xs break-all">{hatDetails[4]}</p>
          </div>

          <div className="pt-2 border-t border-gray-700">
            <p className="text-xs text-gray-500 mb-2">Your Status</p>
            <div className="flex gap-4">
              <span
                className={`text-sm ${isWearer ? "text-green-400" : "text-gray-500"}`}
              >
                {isWearer ? "✓ Wearer" : "✗ Not Wearer"}
              </span>
              <span
                className={`text-sm ${isAdmin ? "text-purple-400" : "text-gray-500"}`}
              >
                {isAdmin ? "✓ Admin" : "✗ Not Admin"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
