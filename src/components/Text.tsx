import React from "react";
import { twMerge } from "tailwind-merge";

type Variant = "heading" | "body" | "caption";
type Size = "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
type Weight = "light" | "normal" | "medium" | "bold";

type TextProps<T extends React.ElementType> = {
  as?: T;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  weight?: Weight;
  color?: string;
  className?: string;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children">;

export default function Text<T extends React.ElementType = "p">({
  as,
  children,
  variant = "body",
  size = "md",
  weight = "normal",
  color = "text-gray-100",
  className = "",
  ...rest
}: TextProps<T>) {
  const Component = as || "p";

  const baseStyle = "leading-relaxed";

  const variants: Record<Variant, string> = {
    heading: "font-sans",
    body: "font-sans",
    caption: "font-sans",
  };

  const sizes: Record<Size, string> = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
  };

  const weights: Record<Weight, string> = {
    light: "font-light",
    normal: "font-normal",
    medium: "font-medium",
    bold: "font-bold",
  };

  return (
    <Component
      className={twMerge(
        baseStyle,
        variants[variant],
        sizes[size],
        weights[weight],
        color,
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}