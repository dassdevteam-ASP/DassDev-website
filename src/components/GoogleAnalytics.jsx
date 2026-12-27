"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

    if (!GA_ID || typeof window.gtag !== "function") {
      return;
    }

    const search = searchParams.toString();

    const pageLocation =
      window.location.origin +
      pathname +
      (search ? `?${search}` : "") +
      window.location.hash;

    window.gtag("event", "page_view", {
      page_path: pathname + (search ? `?${search}` : ""),
      page_location: pageLocation,
      page_title: document.title,
    });
  }, [pathname, searchParams]);

  return null;
}