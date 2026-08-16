import type { ReactNode } from "react";

type NoticeVariant = "info" | "caution" | "success";

export function DisclosureNotice({ title, children, variant = "info" }: {
  title: string;
  children: ReactNode;
  variant?: NoticeVariant;
}) {
  return (
    <aside className={"trust-notice trust-notice-" + variant} aria-label={title}>
      <div className="trust-notice-mark" aria-hidden="true">{variant === "caution" ? "!" : "i"}</div>
      <div><p className="trust-notice-title">{title}</p><div className="trust-notice-copy">{children}</div></div>
    </aside>
  );
}
