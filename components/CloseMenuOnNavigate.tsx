"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The mobile menu is a CSS checkbox toggle and the header stays mounted between pages,
// so close it after each navigation.
export default function CloseMenuOnNavigate() {
  const pathname = usePathname();
  useEffect(() => {
    const toggle = document.getElementById("nav-toggle") as HTMLInputElement | null;
    if (toggle) toggle.checked = false;
  }, [pathname]);
  return null;
}
