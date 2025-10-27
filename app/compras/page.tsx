// src/app/compras/page.tsx
"use client";

import { usePedido } from "@/context/PedidoContext";
import PedidoCard from "@/components/cards/PedidoCard";

export default function ComprasPage() {
  const { pedidos } = usePedido();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Compras</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pedidos.map((pedido) => (
          <PedidoCard key={pedido.id} pedido={pedido} isCompras />
        ))}
      </div>
    </div>
  );
}