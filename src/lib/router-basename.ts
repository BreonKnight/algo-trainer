export const routerBasename = (baseUrl: string) =>
  baseUrl.startsWith("/") && baseUrl !== "/" ? baseUrl.replace(/\/$/, "") : undefined;
