"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { HATS_CONTRACT_ADDRESS, HATS_ABI } from "@/lib/hats";
import { base } from "wagmi/chains";

// Read hat details
export function useHatDetails(hatId: bigint | undefined) {
  return useReadContract({
    address: HATS_CONTRACT_ADDRESS,
    abi: HATS_ABI,
    functionName: "viewHat",
    args: hatId ? [hatId] : undefined,
    chainId: base.id,
    query: {
      enabled: !!hatId,
    },
  });
}

// Check if user wears a hat
export function useIsWearerOfHat(user: `0x${string}` | undefined, hatId: bigint | undefined) {
  return useReadContract({
    address: HATS_CONTRACT_ADDRESS,
    abi: HATS_ABI,
    functionName: "isWearerOfHat",
    args: user && hatId ? [user, hatId] : undefined,
    chainId: base.id,
    query: {
      enabled: !!user && !!hatId,
    },
  });
}

// Check if user is admin of a hat
export function useIsAdminOfHat(user: `0x${string}` | undefined, hatId: bigint | undefined) {
  return useReadContract({
    address: HATS_CONTRACT_ADDRESS,
    abi: HATS_ABI,
    functionName: "isAdminOfHat",
    args: user && hatId ? [user, hatId] : undefined,
    chainId: base.id,
    query: {
      enabled: !!user && !!hatId,
    },
  });
}

// Mint a top hat (create a new tree)
export function useMintTopHat() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const mintTopHat = (target: `0x${string}`, details: string, imageURI: string) => {
    writeContract({
      address: HATS_CONTRACT_ADDRESS,
      abi: HATS_ABI,
      functionName: "mintTopHat",
      args: [target, details, imageURI],
      chainId: base.id,
    });
  };

  return {
    mintTopHat,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Create a new hat under an admin
export function useCreateHat() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const createHat = (
    admin: bigint,
    details: string,
    maxSupply: number,
    eligibility: `0x${string}`,
    toggle: `0x${string}`,
    mutable_: boolean,
    imageURI: string
  ) => {
    writeContract({
      address: HATS_CONTRACT_ADDRESS,
      abi: HATS_ABI,
      functionName: "createHat",
      args: [admin, details, maxSupply, eligibility, toggle, mutable_, imageURI],
      chainId: base.id,
    });
  };

  return {
    createHat,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Mint a hat to a wearer
export function useMintHat() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const mintHat = (hatId: bigint, wearer: `0x${string}`) => {
    writeContract({
      address: HATS_CONTRACT_ADDRESS,
      abi: HATS_ABI,
      functionName: "mintHat",
      args: [hatId, wearer],
      chainId: base.id,
    });
  };

  return {
    mintHat,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}

// Renounce a hat
export function useRenounceHat() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const renounceHat = (hatId: bigint) => {
    writeContract({
      address: HATS_CONTRACT_ADDRESS,
      abi: HATS_ABI,
      functionName: "renounceHat",
      args: [hatId],
      chainId: base.id,
    });
  };

  return {
    renounceHat,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}
