import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import Link from "next/link";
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
      sm: "min-h-10 rounded-lg px-4 text-sm",
      md: "min-h-12 rounded-xl px-5 text-base",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

type NativeButtonProps = ComponentProps<"button"> & {
  href?: never;
};

type LinkButtonProps = Omit<ComponentProps<typeof Link>, "href" | "type"> & {
  href: string;
  disabled?: never;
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
