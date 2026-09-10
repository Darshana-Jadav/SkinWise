import { useCallback, useEffect, useRef, useState } from "react";

/*
  Seconds countdown used for the "Resend code" cooldown.

  It tracks a deadline rather than decrementing a counter, so it
  stays accurate even if the tab is throttled in the background.

  start(seconds) restarts it, and it stops on its own at 0.
*/
export function useCountdown(initialSeconds = 0) {
  const [seconds, setSeconds] = useState(Math.max(0, initialSeconds));

  const deadlineRef = useRef(
    initialSeconds > 0 ? Date.now() + initialSeconds * 1000 : 0
  );

  const start = useCallback((value) => {
    const safe = Math.max(0, Math.ceil(value || 0));

    deadlineRef.current = safe > 0 ? Date.now() + safe * 1000 : 0;

    setSeconds(safe);
  }, []);

  useEffect(() => {
    if (seconds <= 0) return undefined;

    const id = setInterval(() => {
      const left = Math.ceil((deadlineRef.current - Date.now()) / 1000);

      setSeconds(left > 0 ? left : 0);
    }, 1000);

    return () => clearInterval(id);
  }, [seconds > 0]);

  return { seconds, start };
}

export default useCountdown;
