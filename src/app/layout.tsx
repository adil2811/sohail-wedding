import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sohail & Alisha | Dawat-e-Walima",
  description:
    "You are warmly invited to the Dawat-e-Walima of Sohail and Alisha on Saturday, 2 January 2027 at EEE Sasson High School, Mumbai.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="sealed">{children}</body>
    </html>
  );
}
