import { QueryClient } from "@tanstack/react-query";

let instance: QueryClient | null = null;

const getTanStackQueryInstance = (): QueryClient => {

  if (!instance) {
    instance = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 30_000,
          retry: 1,
        },
        mutations: {
          retry: 0,
        },
      },
    });
  }

  return instance;

};

const queryClient: QueryClient = getTanStackQueryInstance();

export { queryClient };
