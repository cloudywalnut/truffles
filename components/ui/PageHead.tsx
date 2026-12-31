import type { ReactNode } from "react";

export function PageHead({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={`page-head dark brown ${className}`.trim()}>
      <div className="wrap">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
