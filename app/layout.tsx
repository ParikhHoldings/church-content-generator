import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SermonSuite — AI Content Platform for Small Church Pastors",
  description: "Generate a full week's church content from your sermon text in 10 minutes. Bulletins, social posts, discussion questions — in your denomination's language and your preferred Bible translation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en"><body className={inter.className}>{children}</body></html>
    </ClerkProvider>
  );
}
