import { useRef, type PointerEvent, type ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function MagneticLink({
  href,
  children,
  variant = "primary",
}: MagneticLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    event.currentTarget.style.setProperty("--magnetic-x", `${x * 0.08}px`);
    event.currentTarget.style.setProperty("--magnetic-y", `${y * 0.12}px`);
  };

  const reset = () => {
    linkRef.current?.style.setProperty("--magnetic-x", "0px");
    linkRef.current?.style.setProperty("--magnetic-y", "0px");
  };

  return (
    <a
      ref={linkRef}
      className={`button button--${variant}`}
      href={href}
      onPointerMove={move}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </a>
  );
}
