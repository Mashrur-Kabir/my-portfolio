import Link from "next/link";
import { cn } from "@/lib/utils";

type Base = {
  variant?: "default" | "accent";
  size?: "sm" | "md" | "lg" | "icon";
};
type ButtonProps = Base &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = Base &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const keycapClass = (
  variant: Base["variant"] = "default",
  size: Base["size"] = "md",
  className?: string,
) =>
  cn(
    "keycap",
    variant === "accent" && "keycap--accent",
    size === "sm" && "keycap--sm",
    size === "lg" && "keycap--lg",
    size === "icon" && "keycap--icon",
    className,
  );

export default function Keycap(props: ButtonProps | AnchorProps) {
  if (props.href !== undefined) {
    const { variant, size, className, href, children, ...rest } = props;
    const cls = keycapClass(variant, size, className);
    if (href.startsWith("/") && !/\.[a-z0-9]+$/i.test(href)) {
      return (
        <Link href={href} className={cls} {...rest}>
          {children}
        </Link>
      );
    }
    const extra = /^https?:/.test(href)
      ? { target: "_blank", rel: "noopener noreferrer" }
      : {};
    return (
      <a href={href} className={cls} {...extra} {...rest}>
        {children}
      </a>
    );
  }
  const { variant, size, className, type = "button", ...rest } = props;
  return (
    <button
      type={type}
      className={keycapClass(variant, size, className)}
      {...rest}
    />
  );
}
