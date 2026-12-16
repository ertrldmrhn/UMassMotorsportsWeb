import { Maximize2 } from "lucide-react";

export const metadata = {
  title: "Spring 2027 Car Show Lot Plan",
  description:
    "Interactive 3D plan of the lot layout for the UMass Motorsports Spring 2027 car show: parking rows, show areas and entrances.",
  alternates: { canonical: "/carshow/map" },
};

/**
 * The plan itself is a self-contained Three.js page living in
 * public/carshow/spring-2027-lot-plan.html, embedded here rather than ported
 * to React. It ships its own renderer, geometry and orbit controls in one
 * file, sets html/body to fill the viewport, and listens for its own resize,
 * so an iframe gives it exactly the standalone viewport it expects while this
 * route keeps the site's header, footer and URL.
 */
export default function CarShowMapPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 md:py-10">
      <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
        Spring 2027 Car Show Lot Plan
      </h1>
      <p className="mt-3 max-w-2xl text-gray-600">
        Interactive 3D map for the 2027 Spring Car Show.
      </p>

      <div className="relative mt-6 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
        <iframe
          src="/carshow/spring-2027-lot-plan.html"
          title="Spring 2027 car show lot plan"
          className="block w-full h-[70svh] min-h-[380px] max-h-[760px]"
        />

        {/*
          A plain link rather than the Fullscreen API: iOS Safari refuses
          requestFullscreen() on an iframe, which is exactly the case this
          control matters most for. Opening the standalone page fills the
          screen everywhere, and needs no client component.
        */}
        <a
          href="/carshow/spring-2027-lot-plan.html"
          target="_blank"
          rel="noopener"
          aria-label="Open the lot plan full screen"
          title="Open full screen"
          className="absolute top-3 right-3 grid place-items-center size-10 rounded-lg bg-black/45 text-white backdrop-blur-sm ring-1 ring-white/20 transition hover:bg-black/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Maximize2 size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
