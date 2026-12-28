import { writeRoutePages } from "@/lib/route-pages";

console.log(`Wrote ${writeRoutePages(process.argv[2] ?? "dist").length} route pages`);
