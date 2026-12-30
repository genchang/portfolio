"use client";

import { useEffect, useRef } from "react";

export default function SummaryDialog({ html }: { html: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onPageClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-summary-open]")) return;
      dialog.showModal();
      if (dialog.firstElementChild) dialog.firstElementChild.scrollTop = 0;
    };

    const onDialogClick = (e: MouseEvent) => {
      const target = e.target as Element;
      // The dialog itself is only hit outside its sheet, on the backdrop.
      if (target === dialog || target.closest("[data-summary-close]")) return dialog.close();

      const link = target.closest("a");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      dialog.close();
      if (link.pathname !== window.location.pathname) return;
      // Already on the study: move there instead of loading it again.
      e.preventDefault();
      const section = link.hash ? document.getElementById(link.hash.slice(1)) : document.documentElement;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      section?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    };

    document.addEventListener("click", onPageClick);
    dialog.addEventListener("click", onDialogClick);
    return () => {
      document.removeEventListener("click", onPageClick);
      dialog.removeEventListener("click", onDialogClick);
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="summary" aria-labelledby="summary-title">
      <div className="sheet" dangerouslySetInnerHTML={{ __html: html }} />
    </dialog>
  );
}
