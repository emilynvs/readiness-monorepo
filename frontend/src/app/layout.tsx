import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TarefaProvider } from "@/context/TarefaContext";
import SideBar from "@/components/templates/commomUi/sideBar/SideBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Readiness",
  description: "Um monorepo de lista de tarefas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="m-0 p-0">
        <TarefaProvider>
          <div className="flex min-h-screen">
            <SideBar />
            <main className="flex-1">{children}</main>
          </div>
        </TarefaProvider>
      </body>
    </html>
  );
}
