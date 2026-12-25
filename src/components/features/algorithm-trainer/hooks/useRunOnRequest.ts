import { useEffect, useRef } from "react";

export const useRunOnRequest = (request: number, run: () => void) => {
  const latestRun = useRef(run);
  const handled = useRef(request);

  latestRun.current = run;

  useEffect(() => {
    if (request === handled.current) return;
    handled.current = request;
    latestRun.current();
  }, [request]);
};
