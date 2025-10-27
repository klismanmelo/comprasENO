// src/app/vendedor/page.tsx
"use client";

import { usePedido } from "@/context/PedidoContext";
import PedidoForm from "@/components/forms/PedidoForm";
import PedidoCard from "@/components/cards/PedidoCard";

export default function VendedorPage() {
  const { pedidos, perfil } = usePedido();

  const meusPedidos = pedidos.filter((p) => p.criadoPor === perfil);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Vendedor</h1>
      <PedidoForm />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {meusPedidos.map((pedido) => (
          <PedidoCard key={pedido.id} pedido={pedido} />
        ))}
      </div>
    </div>
  );
}