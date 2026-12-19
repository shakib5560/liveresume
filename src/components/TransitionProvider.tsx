"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  Suspense,
  useSyncExternalStore,
} from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { MotionConfig } from "framer-motion";
import CommandPalette from "@/components/CommandPalette";

interface TransitionContextType {
  navigateTo: (href: string) => void;
  isTransitioning: boolean;
  theme: "dark" | "light";
  toggleTheme: () => void;
  openCommandPalette: () => void;
}

const TransitionContext = createContext<TransitionContextType>({
  navigateTo: () => {},
  isTransitioning: false,
  theme: "light",
  toggleTheme: () => {},
  openCommandPalette: () => {},
});

export const useTransitionNavigation = () => useContext(TransitionContext);

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function LoadingBar({ isRouting }: { isRouting: boolean }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let interval: NodeJS.Timeout;

    if (isRouting) {
      const startTimeout = setTimeout(() => {
        setVisible(true);
        setProgress(15);
      }, 0);

      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return prev;
          }
          return prev + Math.random() * 10;
        });
      }, 450);

      return () => {
        clearTimeout(startTimeout);
        clearInterval(interval);
      };
    } else if (visible) {
      const finishTimeout = setTimeout(() => {
        setProgress(100);
      }, 0);
      timeout = setTimeout(() => {
        setVisible(false);
        setTimeout(() => {
          setProgress(0);
        }, 300);
      }, 300);

      return () => {
        clearTimeout(finishTimeout);
        clearTimeout(timeout);
      };
    }
  }, [isRouting, visible]);

  if (!visible && progress === 0) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
      style={{
        opacity: visible ? 1 : 0,
        transform: `scaleX(${progress / 100})`,
        transition: isReducedMotion
          ? "none"
          : `transform ${isRouting ? "0.45s ease" : "0.25s ease-out"}, opacity 0.25s ease ${
              isRouting ? "0s" : "0.25s"
            }`,
      }}
    />
  );
}

function NavigationEvents({
  setIsRouting,
}: {
  setIsRouting: (val: boolean) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRouting(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname, searchParams, setIsRouting]);

  return null;
}

export default function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const theme: "dark" | "light" = "light";
  const [isRouting, setIsRouting] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    // Single sunlit sky-white theme
  };

  const navigateTo = (href: string) => {
    if (typeof window !== "undefined") {
      const url = new URL(href, window.location.href);
      if (
        url.pathname !== window.location.pathname ||
        url.search !== window.location.search
      ) {
        setIsRouting(true);
      }
    }
    router.push(href);
  };

  return (
    <MotionConfig reducedMotion="user">
      <TransitionContext.Provider
        value={{
          navigateTo,
          isTransitioning: isRouting,
          theme,
          toggleTheme,
          openCommandPalette: () => setCommandOpen(true),
        }}
      >
        <Suspense fallback={null}>
          <NavigationEvents setIsRouting={setIsRouting} />
        </Suspense>
        <LoadingBar isRouting={isRouting} />
        {children}
        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
        />
      </TransitionContext.Provider>
    </MotionConfig>
  );
}
