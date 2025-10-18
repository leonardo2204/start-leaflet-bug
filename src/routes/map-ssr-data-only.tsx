import { createFileRoute } from "@tanstack/react-router";
import { SimpleMap } from "../components/Map";
import { createServerFn } from "@tanstack/react-start";

const serverFn = createServerFn().handler(async () => {
  await new Promise((res) => {
    setTimeout(res, 1000);
  });

  return { result: "ok" };
});

export const Route = createFileRoute("/map-ssr-data-only")({
  component: RouteComponent,
  ssr: "data-only",
  loader: () => serverFn(),
});

function RouteComponent() {
  const { result } = Route.useLoaderData();
  return (
    <div className="w-full h-[calc(100vh-4rem)]">
      <h1>Result: {result}</h1>
      <SimpleMap />
    </div>
  );
}
