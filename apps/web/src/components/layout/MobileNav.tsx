import { useEffect, useState } from "react";
import { urlFor } from "@/lib/image";
import type { NavItem, SanityImage } from "../../types/sanity";

interface Props {
  items: NavItem[];
  title?: string;
  logo?: SanityImage;
}

export default function MobileNav({ items, title, logo }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      {/* Flytande Knapp */}
      <button
        type="button"
        onClick={toggleMenu}
        className="fixed right-6 bottom-10 z-100 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition-transform hover:scale-105 active:scale-95"
        aria-label={isOpen ? "Stäng meny" : "Öppna meny"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        {isOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <title>Stäng</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <title>Meny</title>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        )}
      </button>

      {/* Overlay */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        className={`fixed inset-0 z-80 bg-slate-900/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            setIsOpen(false);
          }
        }}
        aria-label="Stäng meny"
        aria-hidden={!isOpen}
      />

      {/* Meny-panel */}
      <nav
        id="mobile-navigation"
        aria-label="Mobil navigation"
        className={`fixed top-0 bottom-0 left-0 z-90 w-[85%] max-w-sm border-r border-slate-100 bg-white transition-transform duration-500 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ visibility: isOpen ? "visible" : "hidden" }}
      >
        <div className="flex h-full flex-col overflow-y-auto px-8 pt-12 pb-12">
          {/* Logo/Title i menyn */}
          <div className="mb-8 md:mb-12 shrink-0">
            <a
              href="/"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3"
            >
              {logo?.asset ? (
                <img
                  src={
                    logo.asset.extension === "svg"
                      ? logo.asset.url || ""
                      : urlFor(logo).width(60).height(60).url()
                  }
                  alt={title || "Logotyp"}
                  width={logo.asset.metadata?.dimensions?.width || 60}
                  height={logo.asset.metadata?.dimensions?.height || 60}
                  className="h-10 md:h-12 w-auto"
                />
              ) : (
                <span className="font-heading text-xl md:text-2xl font-black tracking-tighter text-slate-900 uppercase italic">
                  {title || "Åby Byaråd"}
                </span>
              )}
            </a>
          </div>

          <span className="mb-6 md:mb-8 text-[10px] font-black tracking-[0.2em] text-slate-400 uppercase shrink-0">
            Navigering
          </span>

          <div className="flex flex-col gap-4 md:gap-6">
            {items?.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={() => setIsOpen(false)}
                className="font-heading text-3xl md:text-4xl tracking-tight text-slate-900 transition-colors hover:text-blue-600 italic"
              >
                {item.title}
              </a>
            ))}
          </div>

          <div className="mt-12 md:mt-auto border-t border-slate-100 pt-8 shrink-0">
            <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">
              {title || "Åby Byaråd"}
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
}
