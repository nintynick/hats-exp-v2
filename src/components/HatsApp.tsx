"use client";

import { useState } from "react";
import { useAccount, useConnect } from "wagmi";
import { useMiniApp } from "@/hooks/useMiniApp";
import { CreateTopHat } from "./CreateTopHat";
import { CreateHat } from "./CreateHat";
import { MintHat } from "./MintHat";
import { ViewHat } from "./ViewHat";

type Tab = "view" | "create-top" | "create" | "mint";

export default function HatsApp() {
  const { isReady, user } = useMiniApp();
  const { isConnected, address } = useAccount();
  const { connect, connectors } = useConnect();
  const [activeTab, setActiveTab] = useState<Tab>("view");

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 max-w-lg mx-auto">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-2">Hats Protocol</h1>
        {user && (
          <p className="text-sm text-gray-400">
            Welcome, {user.displayName || user.username || `FID: ${user.fid}`}
          </p>
        )}
      </header>

      {!isConnected ? (
        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <p className="mb-4 text-gray-300">Connect your wallet to manage hats</p>
          <button
            onClick={() => connect({ connector: connectors[0] })}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Connect Wallet
          </button>
        </div>
      ) : (
        <>
          <div className="bg-gray-800 rounded-lg p-3 mb-4">
            <p className="text-sm text-gray-400">Connected</p>
            <p className="font-mono text-sm truncate">{address}</p>
          </div>

          <nav className="flex gap-1 mb-6 bg-gray-800 rounded-lg p-1">
            {[
              { id: "view", label: "View" },
              { id: "create-top", label: "Top Hat" },
              { id: "create", label: "Create" },
              { id: "mint", label: "Mint" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-purple-600 text-white"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <main>
            {activeTab === "view" && <ViewHat />}
            {activeTab === "create-top" && <CreateTopHat />}
            {activeTab === "create" && <CreateHat />}
            {activeTab === "mint" && <MintHat />}
          </main>
        </>
      )}
    </div>
  );
}
