import {
  useCallback,
  useEffect,
  useState,
  type ImgHTMLAttributes,
} from "react";
import { ImageOff } from "lucide-react";
import { useStateMotion } from "@/hooks/useStateMotion";

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string };
export function ProgressiveImage(props: Props) {
  return <ImageContent key={props.src} {...props} />;
}
function ImageContent({
  alt,
  width = 960,
  height = 640,
  onLoad,
  onError,
  ...props
}: Props) {
  const [state, setState] = useState<"initial" | "loading" | "ready" | "error">(
    "initial",
  );
  const motion = useStateMotion<HTMLSpanElement>(state === "loading");
  const imageRef = useCallback((image: HTMLImageElement | null) => {
    if (image)
      setState(
        image.complete
          ? image.naturalWidth > 0
            ? "ready"
            : "error"
          : "loading",
      );
  }, []);
  useEffect(() => {
    if (state !== "loading") return;
    let timer: number | undefined;
    let visible = false;
    const pause = () => {
      clearTimeout(timer);
      timer = undefined;
    };
    const sync = () => {
      if (!visible || document.hidden) pause();
      else if (timer === undefined)
        timer = window.setTimeout(() => setState("error"), 20000);
    };
    // Native lazy images may wait offscreen indefinitely without being broken.
    const observer =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          })
        : null;
    if (observer && motion.current) observer.observe(motion.current);
    else {
      visible = true;
      sync();
    }
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer?.disconnect();
      pause();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [state, motion]);
  return (
    <span
      ref={motion}
      className="image-frame state-motion"
      data-image={state}
      data-animate="false"
      style={{
        aspectRatio: `${Number(width) || 960} / ${Number(height) || 640}`,
      }}
    >
      <img
        {...props}
        ref={imageRef}
        alt={state === "error" ? "" : alt}
        width={width}
        height={height}
        onLoad={(event) => {
          setState("ready");
          onLoad?.(event);
        }}
        onError={(event) => {
          setState("error");
          onError?.(event);
        }}
      />
      {state === "loading" && (
        <span className="image-placeholder skeleton-block" aria-hidden="true" />
      )}
      {state === "error" && (
        <span
          className="image-fallback"
          role="img"
          aria-label={`${alt}. Image unavailable.`}
        >
          <ImageOff size={25} strokeWidth={1.5} aria-hidden="true" />
          <span>Image unavailable</span>
        </span>
      )}
    </span>
  );
}
