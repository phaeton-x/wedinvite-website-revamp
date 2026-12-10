import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type Tilt = { x: number; y: number };

const REST: Tilt = { x: 0, y: 0 };

export function usePointerParallax(maxDeg = 4) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [tilt, setTilt] = useState<Tilt>(REST);
  const [finePointer, setFinePointer] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (reduced || !finePointer) return;
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        setTilt({
          x: +(py * -maxDeg).toFixed(2),
          y: +(px * maxDeg).toFixed(2),
        });
      });
    },
    [finePointer, maxDeg, reduced],
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    setTilt(REST);
  }, []);

  useEffect(
    () => () => cancelAnimationFrame(frame.current),
    [],
  );

  const enabled = !reduced && finePointer;
  const style = enabled
    ? {
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: tilt.x === 0 && tilt.y === 0
          ? "transform 320ms var(--ease-out)"
          : "transform 80ms linear",
      }
    : undefined;

  return { ref, style, onPointerMove, onPointerLeave, enabled };
}
