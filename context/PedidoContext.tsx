// src/context/PedidoContext.tsx
"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { Pedido } from "@/types/Pedido";

interface PedidoContextType {
  pedidos: Pedido[];
  addPedido: (pedido: Omit<Pedido, "id" | "status" | "criadoEm">) => void;
  updateStatus: (id: string, status: Pedido["status"]) => void;
  updateValorFinal: (id: string, valorFinal: number) => void;
  perfil: "Vendedor" | "Compras" | null;
  setPerfil: (perfil: "Vendedor" | "Compras" | null) => void;
}

const PedidoContext = createContext<PedidoContextType | undefined>(undefined);

export const PedidoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [perfil, setPerfil] = useState<"Vendedor" | "Compras" | null>(null);

  const addPedido = (pedido: Omit<Pedido, "id" | "status" | "criadoEm">) => {
    const newPedido: Pedido = {
      ...pedido,
      id: Date.now().toString(),
      status: "Em Análise",
      criadoEm: new Date(),
    };
    setPedidos((prev) => [...prev, newPedido]);
  };

  const updateStatus = (id: string, status: Pedido["status"]) => {
    setPedidos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
  };

  const updateValorFinal = (id: string, valorFinal: number) => {
    setPedidos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, valorFinal } : p))
    );
  };

  return (
    <PedidoContext.Provider
      value={{
        pedidos,
        addPedido,
        updateStatus,
        updateValorFinal,
        perfil,
        setPerfil,
      }}
    >
      {children}
    </PedidoContext.Provider>
  );
};

export const usePedido = () => {
  const context = useContext(PedidoContext);
  if (!context) {
    throw new Error("usePedido must be used within a PedidoProvider");
  }
  return context;
};