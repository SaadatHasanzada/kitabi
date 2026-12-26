import Image from "next/image";

import { getFeaturedBooks } from "@/lib/featured-books";
import { cn } from "@/lib/utils";

type BookStackSize = "sm" | "lg";

const SIZES = {
  sm: {
    gap: "gap-4",
    side: {
      className: "w-[78px] desktop:w-[124px]",
      sizes: "(min-width: 68rem) 124px, 78px",
    },
    middle: {
      className:
        "w-[92px] -translate-y-[18px] hover:-translate-y-[28px] desktop:w-[144px]",
      sizes: "(min-width: 68rem) 144px, 92px",
    },
  },
  lg: {
    gap: "gap-3 md:gap-4.5",
    side: {
      className: "w-[98px] md:w-[150px]",
      sizes: "(min-width: 48rem) 150px, 98px",
    },
    middle: {
      className:
        "w-[128px] -translate-y-[18px] hover:-translate-y-[28px] md:w-[190px] md:-translate-y-[26px] md:hover:-translate-y-[36px]",
      sizes: "(min-width: 48rem) 190px, 128px",
    },
  },
} as const;

const SLOTS = [
  {
    position: "side",
    className:
      "-rotate-[7deg] rounded-sm bg-cover-clay shadow-xl hover:-translate-y-2.5 hover:shadow-2xl",
  },
  {
    position: "middle",
    className: "rounded-lg bg-cover-sage shadow-2xl",
  },
  {
    position: "side",
    className:
      "rotate-[7deg] rounded-sm bg-cover-linen shadow-xl hover:-translate-y-2.5 hover:shadow-2xl",
  },
] as const;

const coverClassName =
  "relative z-10 aspect-[2/3] overflow-hidden transition-[translate,scale,box-shadow] duration-[280ms] hover:z-20 hover:scale-[1.07]";

interface BookStackProps {
  readonly size?: BookStackSize;
  readonly className?: string;
}

export async function BookStack({ size = "sm", className }: BookStackProps) {
  const books = await getFeaturedBooks();

  if (books.length === 0) {
    return null;
  }

  const sizeStyles = SIZES[size];

  return (
    <div className={cn("mt-6 flex items-end", sizeStyles.gap, className)}>
      {books.map((book, index) => {
        const slot = SLOTS[index];
        const slotSize = sizeStyles[slot.position];

        return (
          <div
            key={book.src}
            className={cn(coverClassName, slot.className, slotSize.className)}
          >
            <Image
              src={book.src}
              alt={`Cover of ${book.title} by ${book.author}`}
              fill
              sizes={slotSize.sizes}
              className="object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}
