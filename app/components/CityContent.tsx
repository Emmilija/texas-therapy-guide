// components/CityContent.tsx
"use client";

import dynamic from "next/dynamic";

const cityMap: Record<string, any> = {
  austin: dynamic(() => import("@/content/cities/austin.mdx"), {
    ssr: false,
  }),
  dallas: dynamic(() => import("@/content/cities/dallas.mdx"), {
    ssr: false,
  }),
  houston: dynamic(() => import("@/content/cities/houston.mdx"), {
    ssr: false,
  }),
};

export default function CityContent({ city }: { city: string }) {
  const Content = cityMap[city];

  if (!Content) return null;

  return <Content />;
}
