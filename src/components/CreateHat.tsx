"use client";

import { useState } from "react";
import { useCreateHat } from "@/hooks/useHats";
import { parseHatId } from "@/lib/hats";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000001";

export function CreateHat() {
  const [adminHatId, setAdminHatId] = useState("");
  const [details, setDetails] = useState("");
  const [maxSupply, setMaxSupply] = useState("100");
  const [eligibility, setEligibility] = useState(ZERO_ADDRESS);
  const [toggle, setToggle] = useState(ZERO_ADDRESS);
  const [isMutable, setIsMutable] = useState(true);
  const [imageURI, setImageURI] = useState("");

  const { createHat, isPending, isConfirming, isSuccess, hash, error } = useCreateHat();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const parsedAdminId = parseHatId(adminHatId);
      createHat(
        parsedAdminId,
        details,
        parseInt(maxSupply),
        eligibility as `0x${string}`,
        toggle as `0x${string}`,
        isMutable,
        imageURI
      );
    } catch {
      alert("Invalid admin hat ID format");
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-gray-800/50 rounded-lg p-4">
        <h3 className="font-medium mb-2">Create a Child Hat</h3>
        <p className="text-sm text-gray-400">
          Create a hat under an existing hat you admin. You must wear or admin the parent
          hat to create children.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Admin Hat ID *
          </label>
          <input
            type="text"
            value={adminHatId}
            onChange={(e) => setAdminHatId(e.target.value)}
            placeholder="0x... (parent hat ID)"
            required
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Details / Description
          </label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="e.g., Treasury Manager"
            rows={2}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Max Supply
            </label>
            <input
              type="number"
              value={maxSupply}
              onChange={(e) => setMaxSupply(e.target.value)}
              min="1"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-purple-500"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isMutable}
                onChange={(e) => setIsMutable(e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm text-gray-300">Mutable</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Eligibility Module
          </label>
          <input
            type="text"
            value={eligibility}
            onChange={(e) => setEligibility(e.target.value)}
            placeholder="0x..."
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Default uses address(1) which makes everyone eligible
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Toggle Module
          </label>
          <input
            type="text"
            value={toggle}
            onChange={(e) => setToggle(e.target.value)}
            placeholder="0x..."
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Default uses address(1) which keeps the hat always active
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Image URI (optional)
          </label>
          <input
            type="text"
            value={imageURI}
            onChange={(e) => setImageURI(e.target.value)}
            placeholder="https://example.com/hat.png"
            className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending || isConfirming || !adminHatId}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium transition-colors"
        >
          {isPending
            ? "Confirm in Wallet..."
            : isConfirming
            ? "Creating..."
            : "Create Hat"}
        </button>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-3 text-red-300 text-sm">
          Error: {error.message}
        </div>
      )}

      {isSuccess && hash && (
        <div className="bg-green-900/50 border border-green-700 rounded-lg p-3 text-green-300">
          <p className="font-medium">Hat Created!</p>
          <p className="text-sm mt-1 font-mono break-all">{hash}</p>
        </div>
      )}
    </div>
  );
}
