"use client";

import dynamic from "next/dynamic";

const HatsApp = dynamic(() => import("@/components/HatsApp"), {
  ssr: false,
});

export default function Home() {
  return <HatsApp />;
}
