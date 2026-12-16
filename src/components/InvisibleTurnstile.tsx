import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

type TurnstileOptions = {
  sitekey: string;
  size: "invisible";
  callback: (token: string) => void;
  "error-callback": () => void;
  "expired-callback": () => void;
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  execute: (widgetId: string) => void;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

export type InvisibleTurnstileHandle = {
  execute: () => void;
  reset: () => void;
};

type Props = {
  siteKey: string | undefined;
  onError: () => void;
  onStatusChange: (status: "disabled" | "loading" | "ready" | "error") => void;
  onToken: (token: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileLoad: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoad) return turnstileLoad;

  turnstileLoad = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.defer = true;
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.dataset.turnstile = "true";
    script.addEventListener(
      "load",
      () => {
        if (window.turnstile) {
          resolve(window.turnstile);
        } else {
          reject(new Error("Cloudflare Turnstile loaded without its API."));
        }
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("Cloudflare Turnstile failed to load.")),
      { once: true },
    );
    document.head.append(script);
  }).catch((error: unknown) => {
    turnstileLoad = null;
    throw error;
  });

  return turnstileLoad;
}

const InvisibleTurnstile = forwardRef<InvisibleTurnstileHandle, Props>(
  function InvisibleTurnstile(
    { siteKey, onError, onStatusChange, onToken },
    ref,
  ) {
    const containerRef = useRef<HTMLDivElement>(null);
    const apiRef = useRef<TurnstileApi | null>(null);
    const widgetIdRef = useRef<string | null>(null);
    const onErrorRef = useRef(onError);
    const onTokenRef = useRef(onToken);

    onErrorRef.current = onError;
    onTokenRef.current = onToken;

    useImperativeHandle(
      ref,
      () => ({
        execute() {
          if (!apiRef.current || !widgetIdRef.current) {
            throw new Error("Cloudflare Turnstile is not ready.");
          }
          apiRef.current.execute(widgetIdRef.current);
        },
        reset() {
          if (apiRef.current && widgetIdRef.current) {
            apiRef.current.reset(widgetIdRef.current);
          }
        },
      }),
      [],
    );

    useEffect(() => {
      if (!siteKey) {
        onStatusChange("disabled");
        return;
      }

      let active = true;
      onStatusChange("loading");

      void loadTurnstile()
        .then((api) => {
          if (!active || !containerRef.current) return;
          apiRef.current = api;
          widgetIdRef.current = api.render(containerRef.current, {
            sitekey: siteKey,
            size: "invisible",
            callback: (token) => onTokenRef.current(token),
            "error-callback": () => onErrorRef.current(),
            "expired-callback": () => onTokenRef.current(""),
          });
          onStatusChange("ready");
        })
        .catch((error: unknown) => {
          if (!active) return;
          console.error("Could not initialize Cloudflare Turnstile.", error);
          onStatusChange("error");
          onErrorRef.current();
        });

      return () => {
        active = false;
        if (apiRef.current && widgetIdRef.current) {
          apiRef.current.remove(widgetIdRef.current);
        }
        apiRef.current = null;
        widgetIdRef.current = null;
      };
    }, [onStatusChange, siteKey]);

    return (
      <div
        className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
        ref={containerRef}
      />
    );
  },
);

export default InvisibleTurnstile;
