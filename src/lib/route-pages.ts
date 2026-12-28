import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

import { problems } from "@/components/features/interview/problems";
import { allTutorials } from "@/components/features/tutorials/catalog";

export const pagePaths = [
  "/about",
  "/algo-guide",
  "/algorithm-comparison",
  "/algorithm-trainer",
  "/cs-math",
  "/design-system",
  "/interview",
  "/practice",
  "/progress",
  "/python-techniques",
  "/systems-design",
  "/tutorials",
];

export const sitePaths = () => [
  ...pagePaths,
  ...problems.map((p) => `/interview/${p.id}`),
  ...allTutorials.map((t) => `/tutorials/${t.id}`),
];

export const writeRoutePages = (dir: string) => {
  const html = readFileSync(join(dir, "index.html"), "utf8");
  if (/(?:src|href)="\.\//.test(html)) {
    throw new Error(
      "index.html uses relative asset links; build with BASE_PATH set before writing route pages"
    );
  }
  const written = sitePaths().map((path) => {
    const folder = join(dir, path);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "index.html"), html);
    return join(folder, "index.html");
  });
  writeFileSync(join(dir, "404.html"), html);
  return [...written, join(dir, "404.html")];
};
