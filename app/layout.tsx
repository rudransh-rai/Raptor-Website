import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactModalProvider } from "@/context/contact-modal";
import { ContactModal } from "@/components/ContactModal";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raptor Technologies",
  description: "Raptor Technologies company website.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <ContactModalProvider>
          <Navbar />
          <main>{children}</main>
          <ContactModal />
        </ContactModalProvider>
      </body>
    </html>
  );
}
