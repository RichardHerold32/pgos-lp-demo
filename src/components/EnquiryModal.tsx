"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import type { EnquiryConfig } from "@/content/enquiry";
import Icon from "./Icon";
import EnquiryForm from "./EnquiryForm";

type OpenEnquiry = () => void;

const EnquiryContext = createContext<OpenEnquiry>(() => {});

/** The branch the page's enquiry forms belong to: its curricula, grades and thank-you page (src/content/enquiry.ts). */
const EnquiryConfigContext = createContext<EnquiryConfig | null>(null);

export const useEnquiry = () => useContext(EnquiryContext);

export function useEnquiryConfig(): EnquiryConfig {
  const config = useContext(EnquiryConfigContext);
  if (!config) throw new Error("EnquiryForm must be rendered inside <EnquiryProvider>");
  return config;
}

/** Wraps a branch page: gives its enquiry forms the branch's config and holds the popup form. */
export function EnquiryProvider({ config, children }: { config: EnquiryConfig; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const openEnquiry = useCallback<OpenEnquiry>(() => setOpen(true), []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  return (
    <EnquiryConfigContext.Provider value={config}>
    <EnquiryContext.Provider value={openEnquiry}>
      {children}

      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[1050] bg-black transition-opacity duration-150 ease-linear ${
          open ? "opacity-50" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquire-modal-title"
        tabIndex={-1}
        inert={!open}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={`fixed inset-0 z-[1055] overflow-y-auto overflow-x-hidden outline-none transition-opacity duration-150 ease-linear ${
          open ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      >
        <div
          className={`pointer-events-none relative m-2 flex min-h-[calc(100%-1rem)] items-center transition-transform duration-300 ease-out min-[576px]:mx-auto min-[576px]:my-7 min-[576px]:min-h-[calc(100%-3.5rem)] min-[576px]:max-w-[500px] ${
            open ? "translate-y-0" : "-translate-y-[50px]"
          }`}
        >
          <div className="pointer-events-auto relative flex w-full flex-col overflow-hidden rounded-[24px] bg-white px-[18px] pb-2.5 pt-[22px]">
            <button
              type="button"
              aria-label="Close"
              onClick={close}
              className="absolute right-3.5 top-2.5 z-[2] grid size-[34px] place-items-center rounded-full bg-mint-100 text-navy transition-colors duration-200 hover:bg-mint-200"
            >
              <Icon name="X" className="size-[18px]" />
            </button>
            <EnquiryForm variant="popup" titleId="enquire-modal-title" />
          </div>
        </div>
      </div>
    </EnquiryContext.Provider>
    </EnquiryConfigContext.Provider>
  );
}

/** Any element that opens the enquiry modal. */
export function EnquiryTrigger({
  as = "button",
  className,
  children,
}: {
  as?: "button" | "div";
  className?: string;
  children: ReactNode;
}) {
  const openEnquiry = useEnquiry();

  if (as === "button") {
    return (
      <button type="button" className={className} onClick={openEnquiry}>
        {children}
      </button>
    );
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openEnquiry();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className={className}
      onClick={openEnquiry}
      onKeyDown={onKeyDown}
    >
      {children}
    </div>
  );
}
