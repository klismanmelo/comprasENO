// src/components/shared/Navbar.tsx
"use client";

import { usePedido } from "@/context/PedidoContext";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { perfil, setPerfil } = usePedido();
  const router = useRouter();

  const handleLogout = () => {
    setPerfil(null);
    router.push("/login");
  };

  return (
    <nav className="flex items-center justify-between p-4 bg-white shadow-sm border-b">
      <h1 className="text-xl font-bold">Sistema de Pedidos</h1>
      <div className="flex items-center gap-4">
        <span>Perfil: {perfil}</span>
        <Button onClick={handleLogout} variant="outline">
          Logout
        </Button>
      </div>
    </nav>
  );
}