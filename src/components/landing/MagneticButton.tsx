import { motion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";
import { useMagnetic } from "@/lib/motion";

type Base = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

type AsLink = Base & { href: string; onClick?: never; type?: never; disabled?: never };
type AsButton = Base & {
  href?: undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
  disabled?: boolean;
};

/**
 * A button or link that gently follows the cursor within its bounds, then
 * springs back to rest. Renders an <a> when `href` is provided, a <button>
 * otherwise.
 */
export function MagneticButton(props: AsLink | AsButton) {
  const { strength = 0.3 } = props;
  const { ref, x, y } = useMagnetic<HTMLElement>(strength);

  if (props.href) {
    const { href, children, className = "" } = props;
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        style={{ x, y }}
        className={className}
      >
        {children}
      </motion.a>
    );
  }

  const { children, className = "", onClick, type = "button", disabled } = props as AsButton;
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{ x, y }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
