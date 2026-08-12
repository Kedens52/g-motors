"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export function MobileStickyCta() {
  const [show, setShow] = useState(false);
  const pathname = usePathname();
  const hide =
    pathname.startsWith("/parts/") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/order");

  useEffect(() => {
    if (hide) return;
    const onScroll = () => setShow(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hide]);

  if (hide || !show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <Button asChild variant="secondary" className="w-full min-h-11" size="lg">
          <Link href="/parts#finder">Запчасти</Link>
        </Button>
        <Button asChild className="w-full min-h-11" size="lg">
          <Link href="/contacts#booking">Записаться</Link>
        </Button>
      </div>
    </div>
  );
}
