import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { SimpleMap } from "../components/Map";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="p-2 w-full h-[calc(100vh-4rem)]">
      <ClientOnly>
        <SimpleMap />
      </ClientOnly>
    </div>
  );
}
