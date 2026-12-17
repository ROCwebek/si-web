import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

const getButtonClasses = cva("border font-semibold", {
  variants: {
    variant: {
      primary: "border-transparent bg-[#4f46e5] text-white",
      secondary: "border-current bg-white text-[#4f46e5]",
      neutral: "border-gray-300 bg-white text-gray-900",
      danger: "border-transparent bg-[#b42318] text-white",
      dangerOutline: "border-current bg-white text-[#b42318]",
    },
    size: {
      sm: "min-h-10 rounded-lg px-4 text-sm lg:px-5",
      md: "min-h-12 rounded-xl px-5 text-base lg:px-7",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

type ButtonProps = ComponentProps<"button"> & VariantProps<typeof getButtonClasses>;

export function Button({
  type = "button",
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}
