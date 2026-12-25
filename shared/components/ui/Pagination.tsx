"use client";

import type { FC, ReactElement } from "react";
import type { ButtonSizes } from "@/shared/components/ui/Button";
import type { IconSizes } from "@/shared/components/ui/Icon";
import type { TypographyVariants } from "@/shared/components/ui/Typography";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import cn from "clsx";
import Button from "@/shared/components/ui/Button";
import Icon from "@/shared/components/ui/Icon";
import Typography from "@/shared/components/ui/Typography";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  setPageParam?: boolean;
  pageParamName?: string;
  scrollToTop?: boolean;
  size?: PaginationSizes;
  siblingCount?: number;
  showFirstLast?: boolean;
  className?: string;
}

type PaginationSizes = "sm" | "md" | "lg";

interface PaginationSizeStyle {
  buttonSize: ButtonSizes;
  dots: string;
  icon: IconSizes;
  typography: TypographyVariants;
}

const sizeStyles: Record<PaginationSizes, PaginationSizeStyle> = {
  sm: {
    buttonSize: "xs",
    dots: "size-7 text-xs",
    icon: "xs",
    typography: "caption",
  },
  md: {
    buttonSize: "sm",
    dots: "size-8 text-sm",
    icon: "sm",
    typography: "number-sm",
  },
  lg: {
    buttonSize: "md",
    dots: "size-10 text-base",
    icon: "md",
    typography: "body",
  },
};

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange = undefined,
  setPageParam = false,
  pageParamName = "page",
  scrollToTop = true,
  size = "md",
  siblingCount = 1,
  showFirstLast = true,
  className = undefined,
}): ReactElement | null => {

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSize = sizeStyles[size];

  const pages = useMemo(
    (): (number | "dots")[] => {

      const range = (start: number, end: number): number[] => {

        return Array.from({ length: end - start + 1 }, (_, idx) => start + idx);

      };

      const totalNumbers = siblingCount * 2 + 3;
      const totalBlocks = totalNumbers + 2;

      if (totalPages <= totalBlocks) {
        return range(1, totalPages);
      }

      const startPage = Math.max(2, currentPage - siblingCount);
      const endPage = Math.min(totalPages - 1, currentPage + siblingCount);

      const hasLeftDots = startPage > 2;
      const hasRightDots = endPage < totalPages - 1;

      if (!hasLeftDots && hasRightDots) {
        const leftItemCount = 3 + 2 * siblingCount;

        return [...range(1, leftItemCount), "dots", totalPages];
      }

      if (hasLeftDots && !hasRightDots) {
        const rightItemCount = 3 + 2 * siblingCount;

        return [1, "dots", ...range(totalPages - rightItemCount + 1, totalPages)];
      }

      return [1, "dots", ...range(startPage, endPage), "dots", totalPages];

    },
    [currentPage, totalPages, siblingCount]
  );

  const createPageChangeHandler = (page: number) => (): void => {

    if (page >= 1 && page <= totalPages && page !== currentPage) {
      if (setPageParam) {
        const params = new URLSearchParams(searchParams ? searchParams.toString() : "");

        params.set(pageParamName, String(page));

        const query = params.toString();

        router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
      }

      if (scrollToTop && typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      onPageChange?.(page);
    }

  };

  const firstHandler = createPageChangeHandler(1);
  const previousHandler = createPageChangeHandler(currentPage - 1);
  const nextHandler = createPageChangeHandler(currentPage + 1);
  const lastHandler = createPageChangeHandler(totalPages);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      role="navigation"
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-x-1 select-none", className)}
    >
      {
        showFirstLast && (
          <Button
            type="button"
            variant="outline"
            color="primary"
            size={currentSize.buttonSize}
            compact
            disabled={currentPage <= 1}
            onClick={firstHandler}
            aria-label="First page"
          >
            <Icon name="caret-double-left" size={currentSize.icon} color="current" className="rtl:rotate-180" />
          </Button>
        )
      }
      <Button
        type="button"
        variant="outline"
        color="primary"
        size={currentSize.buttonSize}
        compact
        disabled={currentPage <= 1}
        onClick={previousHandler}
        aria-label="Previous page"
      >
        <Icon name="caret-left" size={currentSize.icon} color="current" className="rtl:rotate-180" />
      </Button>
      {
        pages.map((page, index) => {

          if (page === "dots") {
            return (
              <span
                key={`dots-${index}`}
                className={cn(currentSize.dots, "flex items-center justify-center text-neutral-400 font-bold")}
              >
                ...
              </span>
            );
          }

          const isCurrent = page === currentPage;
          const pageClickHandler = createPageChangeHandler(page);

          return (
            <Button
              key={page}
              type="button"
              variant={isCurrent ? "fill" : "text"}
              color="primary"
              size={currentSize.buttonSize}
              compact
              aria-current={isCurrent ? "page" : undefined}
              onClick={pageClickHandler}
              className={cn("font-semibold", !isCurrent && "text-neutral-700 hover:bg-neutral-100")}
            >
              <Typography as="span" variant={currentSize.typography} color={isCurrent ? "inverted" : "primary"}>
                { page }
              </Typography>
            </Button>
          );

        })
      }
      <Button
        type="button"
        variant="outline"
        color="primary"
        size={currentSize.buttonSize}
        compact
        disabled={currentPage >= totalPages}
        onClick={nextHandler}
        aria-label="Next page"
      >
        <Icon name="caret-right" size={currentSize.icon} color="current" className="rtl:rotate-180" />
      </Button>
      {
        showFirstLast && (
          <Button
            type="button"
            variant="outline"
            color="primary"
            size={currentSize.buttonSize}
            compact
            disabled={currentPage >= totalPages}
            onClick={lastHandler}
            aria-label="Last page"
          >
            <Icon name="caret-double-right" size={currentSize.icon} color="current" className="rtl:rotate-180" />
          </Button>
        )
      }
    </nav>
  );

};

export type { PaginationProps, PaginationSizes };

export default Pagination;
