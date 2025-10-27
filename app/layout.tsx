// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PedidoProvider } from "@/context/PedidoContext";
import Navbar from "@/components/shared/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sistema de Pedidos",
  description: "Sistema de controle de pedidos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PedidoProvider>
          <Navbar />
          <main className="p-4">{children}</main>
        </PedidoProvider>
      </body>
    </html>
  );
}