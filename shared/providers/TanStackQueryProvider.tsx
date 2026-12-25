"use client";

import type { ReactNode, FC, ReactElement } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/shared/lib/tanStackQuery";

interface Props {
  children: ReactNode;
}

const TanStackQueryProvider: FC<Props> = ({ children }): ReactElement => {
  return (
    <QueryClientProvider client={queryClient}>
      { children }
    </QueryClientProvider>
  );
};

export default TanStackQueryProvider;
