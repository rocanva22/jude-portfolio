"use client";

import { ReadyProvider } from "./ReadyContext";
import SmoothScroll from "./SmoothScroll";
import Cursor from "./Cursor";
import Preloader from "./Preloader";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReadyProvider>
      <SmoothScroll />
      <Cursor />
      <Preloader />
      {children}
    </ReadyProvider>
  );
}
