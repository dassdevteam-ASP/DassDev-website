"use client";
import { Footer16 } from "./ui/footer-16";

export default function Footer() {
  return (
    <div className="flex w-full items-end bg-zinc-950">
      <AnalyticsTest />
      <Footer16 brandName="DASS DEV." />
    </div>
  );
}

import { trackCTAClick } from "@/lib/analytics";

export function AnalyticsTest() {
  return (
    <button
      onClick={() =>
        trackCTAClick({
          buttonName: "Test CTA",
          section: "hero",
          destination: "#contact",
        })
      }
    >
      Test Analytics
    </button>
  );
}
