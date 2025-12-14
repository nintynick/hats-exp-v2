// Hats Protocol contract configuration for Base
export const HATS_CONTRACT_ADDRESS = "0x3bc1A0Ad72417f2d411118085256fC53CBdDd137" as const;

export const HATS_ABI = [
  // Hat Creation
  {
    name: "mintTopHat",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_target", type: "address" },
      { name: "_details", type: "string" },
      { name: "_imageURI", type: "string" },
    ],
    outputs: [{ name: "topHatId", type: "uint256" }],
  },
  {
    name: "createHat",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_admin", type: "uint256" },
      { name: "_details", type: "string" },
      { name: "_maxSupply", type: "uint32" },
      { name: "_eligibility", type: "address" },
      { name: "_toggle", type: "address" },
      { name: "_mutable", type: "bool" },
      { name: "_imageURI", type: "string" },
    ],
    outputs: [{ name: "newHatId", type: "uint256" }],
  },
  // Hat Minting
  {
    name: "mintHat",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_hatId", type: "uint256" },
      { name: "_wearer", type: "address" },
    ],
    outputs: [{ name: "success", type: "bool" }],
  },
  {
    name: "batchMintHats",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_hatIds", type: "uint256[]" },
      { name: "_wearers", type: "address[]" },
    ],
    outputs: [{ name: "success", type: "bool" }],
  },
  // Hat Transfer & Management
  {
    name: "transferHat",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "_hatId", type: "uint256" },
      { name: "_from", type: "address" },
      { name: "_to", type: "address" },
    ],
    outputs: [],
  },
  {
    name: "renounceHat",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [{ name: "_hatId", type: "uint256" }],
    outputs: [],
  },
  // View Functions
  {
    name: "viewHat",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "_hatId", type: "uint256" }],
    outputs: [
      { name: "details", type: "string" },
      { name: "maxSupply", type: "uint32" },
      { name: "supply", type: "uint32" },
      { name: "eligibility", type: "address" },
      { name: "toggle", type: "address" },
      { name: "imageURI", type: "string" },
      { name: "lastHatId", type: "uint16" },
      { name: "mutable_", type: "bool" },
      { name: "active", type: "bool" },
    ],
  },
  {
    name: "isWearerOfHat",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "_user", type: "address" },
      { name: "_hatId", type: "uint256" },
    ],
    outputs: [{ name: "isWearer", type: "bool" }],
  },
  {
    name: "isAdminOfHat",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "_user", type: "address" },
      { name: "_hatId", type: "uint256" },
    ],
    outputs: [{ name: "isAdmin", type: "bool" }],
  },
  {
    name: "isEligible",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "_wearer", type: "address" },
      { name: "_hatId", type: "uint256" },
    ],
    outputs: [{ name: "eligible", type: "bool" }],
  },
  {
    name: "isInGoodStanding",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "_wearer", type: "address" },
      { name: "_hatId", type: "uint256" },
    ],
    outputs: [{ name: "standing", type: "bool" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [
      { name: "_wearer", type: "address" },
      { name: "_hatId", type: "uint256" },
    ],
    outputs: [{ name: "balance", type: "uint256" }],
  },
  {
    name: "hatSupply",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "_hatId", type: "uint256" }],
    outputs: [{ name: "supply", type: "uint32" }],
  },
  {
    name: "getHatMaxSupply",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "_hatId", type: "uint256" }],
    outputs: [{ name: "maxSupply", type: "uint32" }],
  },
  {
    name: "getImageURIForHat",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "_hatId", type: "uint256" }],
    outputs: [{ name: "_uri", type: "string" }],
  },
  {
    name: "getNextId",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "_admin", type: "uint256" }],
    outputs: [{ name: "nextId", type: "uint256" }],
  },
  // Events
  {
    name: "HatCreated",
    type: "event",
    inputs: [
      { name: "id", type: "uint256", indexed: false },
      { name: "details", type: "string", indexed: false },
      { name: "maxSupply", type: "uint32", indexed: false },
      { name: "eligibility", type: "address", indexed: false },
      { name: "toggle", type: "address", indexed: false },
      { name: "mutable_", type: "bool", indexed: false },
      { name: "imageURI", type: "string", indexed: false },
    ],
  },
  {
    name: "TransferSingle",
    type: "event",
    inputs: [
      { name: "operator", type: "address", indexed: true },
      { name: "from", type: "address", indexed: true },
      { name: "to", type: "address", indexed: true },
      { name: "id", type: "uint256", indexed: false },
      { name: "amount", type: "uint256", indexed: false },
    ],
  },
] as const;

// Helper to format hat IDs for display
export function formatHatId(hatId: bigint): string {
  return `0x${hatId.toString(16).padStart(64, "0")}`;
}

// Helper to parse hat ID from string
export function parseHatId(hatIdStr: string): bigint {
  if (hatIdStr.startsWith("0x")) {
    return BigInt(hatIdStr);
  }
  return BigInt(hatIdStr);
}
