import { buttonVariants, cn, type ButtonVariants } from "@heroui/styles";
import Link from "next/link";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link> & Pick<ButtonVariants, "variant" | "size" | "fullWidth">;

/** A link that looks exactly like the HeroUI button. */
export function ButtonLink({ variant = "primary", size, fullWidth, className, ...props }: Props) {
  return <Link {...props} className={cn(buttonVariants({ variant, size, fullWidth }), className as string)} />;
}
