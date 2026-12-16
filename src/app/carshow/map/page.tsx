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
        A working layout of the lot: parking rows, show areas and entrances.
        Drag to orbit, scroll to zoom, double-click to reset the view. Nothing
        here is final, so treat it as a starting point for the planning
        session rather than a finished map.
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 shadow-sm">
        <iframe
          src="/carshow/spring-2027-lot-plan.html"
          title="Spring 2027 car show lot plan"
          className="block w-full h-[70svh] min-h-[380px] max-h-[760px]"
        />
      </div>

      <p className="mt-3 text-sm text-gray-500">
        Trouble with the embed?{" "}
        <a
          href="/carshow/spring-2027-lot-plan.html"
          className="font-medium text-umass underline underline-offset-2 hover:no-underline"
        >
          Open the plan on its own
        </a>
        .
      </p>
    </div>
  );
}
