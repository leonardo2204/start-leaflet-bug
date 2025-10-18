import { createFileRoute } from "@tanstack/react-router";
import { SimpleMap } from "../components/Map";

export const Route = createFileRoute("/map-no-ssr")({
  component: RouteComponent,
  ssr: false,
});

function RouteComponent() {
  return (
    <div className="w-full h-[calc(100vh-4rem)]">
      <SimpleMap />
    </div>
  );
}
