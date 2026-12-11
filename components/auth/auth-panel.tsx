import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { SECTION_PADDING_Y } from "@/lib/constants";
import { cn } from "@/lib/utils";

const authPanelVariants = cva(
  "flex flex-1 flex-col md:px-10 desktop:px-14 desktop:pb-14",
  {
    variants: {
      variant: {
        form: ["gap-3 px-4", SECTION_PADDING_Y],
        showcase:
          "relative min-h-122 overflow-hidden bg-accent px-5 py-8 desktop:justify-center",
      },
    },
    defaultVariants: {
      variant: "form",
    },
  },
);

type AuthPanelProps = ComponentProps<"section"> &
  VariantProps<typeof authPanelVariants>;

export function AuthPanel({ className, variant, ...props }: AuthPanelProps) {
  return (
    <section
      data-slot="auth-panel"
      className={cn(authPanelVariants({ variant }), className)}
      {...props}
    />
  );
}
