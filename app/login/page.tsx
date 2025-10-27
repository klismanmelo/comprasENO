// src/app/login/page.tsx
"use client";

import { usePedido } from "@/context/PedidoContext";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { setPerfil } = usePedido();
  const router = useRouter();

  const handleLogin = (perfil: "Vendedor" | "Compras") => {
    setPerfil(perfil);
    router.push(perfil === "Vendedor" ? "/vendedor" : "/compras");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="p-8 bg-white rounded-2xl shadow-sm border space-y-4">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <p className="text-center">Selecione seu perfil:</p>
        <div className="flex gap-4">
          <Button onClick={() => handleLogin("Vendedor")} className="flex-1">Vendedor</Button>
          <Button onClick={() => handleLogin("Compras")} className="flex-1">Compras</Button>
        </div>
      </div>
    </div>
  );
}