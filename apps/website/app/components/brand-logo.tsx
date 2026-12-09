import { Link } from "react-router";

export function BrandLogo({ variant = "horizontal", className = "" }: { variant?: "horizontal" | "stacked" | "icon" | "reverse"; className?: string }) {
  const source = variant === "stacked" ? "/brand/virabana-stacked.svg" : variant === "icon" ? "/brand/virabana-icon.svg" : variant === "reverse" ? "/brand/virabana-reverse.svg" : "/brand/virabana-horizontal.svg";
  return <Link className={`brand-logo ${className}`} to="/" aria-label="ویرا‌بنا، صفحه اصلی"><img src={source} width={variant === "icon" ? 72 : 280} height={variant === "stacked" ? 180 : variant === "icon" ? 72 : 76} alt="ویرا‌بنا" /></Link>;
}