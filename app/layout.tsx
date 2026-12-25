import type { Metadata } from "next";
import type { FC, ReactElement } from "react";
import "@/shared/styles/index.css";

const metadata: Metadata = {
  title: "Shoofer Rides Task",
};

const RootLayout: FC<LayoutProps<"/">> = ({ children }): ReactElement => {
  return (
    <html lang="fa" dir="rtl">
      <body>
        { children }
      </body>
    </html>
  );
}

export { metadata };

export default RootLayout;