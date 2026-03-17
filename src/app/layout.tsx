import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import BottomNavigation from "@/components/BottomNavigation";

export const metadata: Metadata = {
  title: "Adhiraj Hub",
  description: "The best premium content hub",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div className="flex w-full sm:pt-16">
          <Sidebar />
          <main className="flex-1 min-w-0 xl:ml-64 p-4 sm:p-6 min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] pb-20 sm:pb-6">
            {children}
          </main>
        </div>
        <BottomNavigation />
      </body>
    </html>
  );
}
