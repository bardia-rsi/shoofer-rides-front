import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import TanStackQueryProvider from "@/shared/providers/TanStackQueryProvider";
import { ToastProvider } from "@/shared/components/ui/Toast";
import "@/shared/styles/index.css";

const metadata: Metadata = {
  title: "شوفر | شهر در دستان توست",
  description:
    "از درخواست سفر و ارسال بسته تا خرید روزانه از فروشگاه‌های نزدیک؛ با شوفر خدمات موردنیازت را سریع، آسان و هوشمند تجربه کن.",
};

const RootLayout: FC<LayoutProps<"/">> = ({ children }): ReactElement => {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-neutral-200/70 text-black antialiased">
        <TanStackQueryProvider>
          <ToastProvider>{ children }</ToastProvider>
        </TanStackQueryProvider>
      </body>
    </html>
  );
}

export { metadata };

export default RootLayout;