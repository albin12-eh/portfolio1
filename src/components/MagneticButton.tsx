import { useRef, type ReactNode, type MouseEvent } from 'react';

interface Props {
  children: ReactNode;
  href: string;
  className?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}

/** Anchor button that leans toward the cursor while hovered. */
export default function MagneticButton({
  children,
  href,
  className = 'btn',
  download,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      data-hot
      download={download}
      target={target}
      rel={rel}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      {children}
    </a>
  );
}
