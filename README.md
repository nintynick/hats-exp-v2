# Hats Protocol Farcaster Miniapp

A Farcaster miniapp for creating and managing DAO roles using Hats Protocol on Base.

## Features

- **View Hats**: Look up any hat by ID to see its details, supply, and your status
- **Create Top Hat**: Mint a new top hat (root of a hat tree) to yourself
- **Create Hat**: Create child hats under hats you admin
- **Mint Hat**: Assign hats to addresses

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. For testing in Warpcast, use ngrok to tunnel your local server:
   ```bash
   ngrok http 3000
   ```

4. Open the Frame Playground in Warpcast (mobile) and enter your ngrok URL.

## Manifest Configuration

Before deploying, update `public/.well-known/farcaster.json` with:

1. Your account association (generated via Warpcast developer tools)
2. Your production URLs for icons and images

## Contract

This app interacts with Hats Protocol deployed on Base:
- Contract: `0x3bc1A0Ad72417f2d411118085256fC53CBdDd137`

## Tech Stack

- Next.js 15
- Farcaster Miniapp SDK
- wagmi + viem for Ethereum interactions
- Tailwind CSS
