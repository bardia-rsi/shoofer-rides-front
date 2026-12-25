"use client";

import type { FC, ReactElement, Ref, SyntheticEvent } from "react";
import type { ImageProps as NextImageProps } from "next/image";
import { useState } from "react";
import NextImage from "next/image";
import cn from "clsx";
import Skeleton from "@/shared/components/ui/Skeleton";

interface ImageProps extends Omit<NextImageProps, "fill"> {
  wrapperClassName?: string;
  imageClassName?: string;
  ref?: Ref<HTMLDivElement>;
}

const Image: FC<ImageProps> = ({
  alt = "",
  loading = "lazy",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  wrapperClassName = undefined,
  imageClassName = undefined,
  className = undefined,
  onLoad = undefined,
  onError = undefined,
  ref = undefined,
  ...props
}): ReactElement => {

  const [isLoading, setIsLoading] = useState(true);

  const loadHandler = (event: SyntheticEvent<HTMLImageElement, Event>): void => {
    setIsLoading(false);
    onLoad?.(event);
  };

  const errorHandler = (event: SyntheticEvent<HTMLImageElement, Event>): void => {
    setIsLoading(false);
    onError?.(event);
  };

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", wrapperClassName, className)}
    >
      { isLoading && <Skeleton className="absolute inset-0 size-full" /> }
      <NextImage
        fill
        alt={alt}
        sizes={sizes}
        loading={props.preload ? undefined : loading}
        className={cn(
          "object-cover transition-opacity duration-150",
          isLoading ? "opacity-0" : "opacity-100",
          imageClassName
        )}
        onLoad={loadHandler}
        onError={errorHandler}
        {...props}
      />
    </div>
  );

};

export type { ImageProps };

export default Image;
