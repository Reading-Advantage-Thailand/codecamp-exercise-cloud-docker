import type { ReactNode } from "react";

export const metadata = {
  title: "Docker Exercise App",
  description: "Codecamp Cloud & Dockerization Exercise",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
