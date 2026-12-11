import { SECTION_PADDING_X, SECTION_PADDING_Y } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly as?:
    "section" | "div" | "header" | "footer" | "main" | "article" | "aside";
}

export function SectionWrapper({
  children,
  className,
  as,
}: SectionWrapperProps) {
  const Tag = as || "section";
  return (
    <Tag className={cn(SECTION_PADDING_X, SECTION_PADDING_Y, className)}>
      {children}
    </Tag>
  );
}
