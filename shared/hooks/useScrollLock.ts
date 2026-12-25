"use client";

import { useEffect } from "react";

const useScrollLock = (isLocked: boolean): void => {

  useEffect(
    () => {

      if (!isLocked) {
        return;
      }

      const originalOverflow = document.body.style.overflow;

      document.body.style.overflow = "hidden";

      return (): void => {
        document.body.style.overflow = originalOverflow;
      };

    },
    [isLocked]
  );

};

export default useScrollLock;
