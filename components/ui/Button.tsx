import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";

const getButtonClasses = cva(
  "inline-flex items-center justify-center border font-semibold",
  {
    variants: {
      variant: {
        primary: "border-transparent bg-purple text-white",
        secondary: "border-current bg-white text-purple",
        neutral: "border-medium-grey bg-white text-dark-grey",
        danger: "border-transparent bg-warning-red text-white",
        dangerOutline: "border-current bg-white text-warning-red",
      },
      size: {
        sm: "min-h-ml rounded-lg px-xs text-sm",
        md: "min-h-lg rounded-xl px-s text-md",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type NativeButtonProps = ComponentProps<"button"> & {
  href?: never;
};

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  type?: never;
};

type ButtonProps = VariantProps<typeof getButtonClasses> &
  (NativeButtonProps | LinkButtonProps);

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, className, ...linkProps } = props;

    return (
      <Link
        className={getButtonClasses({ variant, size, className })}
        {...linkProps}
      />
    );
  }

  const { variant, size, className, type = "button", ...buttonProps } = props;

  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, className })}
      {...buttonProps}
    />
  );
}
