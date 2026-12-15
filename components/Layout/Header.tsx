"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import Menu from "@/components/Layout/Menu";
import useScreenWidth from "@/utils/useScreenWidth";
import Logo from "@/components/Common/Logo";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const router = useRouter();
  const pathname = usePathname();

  const screenWidth = useScreenWidth();

  const logoSize = {
    width: screenWidth <= 768 ? 140 : screenWidth <= 1920 ? 150 : 180,
    height: screenWidth <= 768 ? 22 : screenWidth <= 1920 ? 24 : 28,
  };

  const handleLogoClick = () => {
    setIsMenuOpen(false);
    if (pathname === "/") {
      window.location.reload();
    } else {
      router.push("/");
    }
  };

  const closeMenu = () => setIsMenuOpen(false);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.documentElement.classList.add("nav-lock");

    const blockScroll = (event: Event) => {
      const panel = document.getElementById(menuId);
      if (panel && event.target instanceof Node && panel.contains(event.target)) {
        return;
      }
      event.preventDefault();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }

      const panel = document.getElementById(menuId);
      if (!panel) return;

      const items = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      if (!items.length) return;

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        const links = items.filter((item) => item.tagName === "A");
        const index = links.indexOf(document.activeElement as HTMLElement);
        if (index === -1) return;
        event.preventDefault();
        const next =
          event.key === "ArrowDown"
            ? links[(index + 1) % links.length]
            : links[(index - 1 + links.length) % links.length];
        next.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === triggerRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });
    document.addEventListener("keydown", onKeyDown);

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(menuId)
        ?.querySelector<HTMLElement>("a[href]")
        ?.focus({ preventScroll: true });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.documentElement.style.overflow = previousOverflow;
      document.documentElement.classList.remove("nav-lock");
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
      document.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus({ preventScroll: true });
    };
  }, [isMenuOpen, menuId]);

  return (
    <div>
      <div className="absolute z-50 top-0 px-[16px] w-full pointer-events-none h-20 md:h-[100px] md:px-[30px] lg:px-[70px] lg:h-[120px] xl:h-[140px]">
        <div className="flex items-center justify-between w-full h-full pointer-events-auto">
          <Logo
            onClick={handleLogoClick}
            className="cursor-pointer"
            fill="#ffffff"
            width={logoSize.width}
            height={logoSize.height}
          />
        </div>
      </div>

      <div className="menu-anchor">
        <button
          ref={triggerRef}
          type="button"
          className="menu-trigger"
          aria-expanded={isMenuOpen}
          aria-controls={menuId}
          aria-label={isMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
          onClick={toggleMenu}
        >
          <span className="menu-eq" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="menu-trigger-label" aria-hidden="true">
            <span>Menu</span>
            <span>Close</span>
          </span>
        </button>
        <Menu id={menuId} open={isMenuOpen} setIsMenuOpen={closeMenu} />
      </div>
    </div>
  );
}
