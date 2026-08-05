import type { Metadata } from "next";

import "./globals.css";
import { Gnb } from "@/components/layout/Gnb/Gnb";
import { Container } from "@/components/layout/Container/Container";

export const metadata: Metadata = {
  title: "do it",
  description: "간단하고 빠른 할 일 관리 앱",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Gnb />
        <Container>{children}</Container>
      </body>
    </html>
  );
}
