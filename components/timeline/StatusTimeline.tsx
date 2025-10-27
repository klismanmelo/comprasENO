// src/components/timeline/StatusTimeline.tsx
"use client";

import { Pedido } from "@/types/Pedido";
import { CircleDot, ClipboardList, ShoppingCart, Package, Warehouse, XCircle } from "lucide-react";

const statusConfig = {
  "Em Análise": { icon: CircleDot, color: "text-yellow-500" },
  "Orçamento": { icon: ClipboardList, color: "text-blue-500" },
  "Compra Realizada": { icon: ShoppingCart, color: "text-green-500" },
  "Produto Entregue": { icon: Package, color: "text-purple-500" },
  "Em Estoque": { icon: Warehouse, color: "text-indigo-500" },
  "Cancelado": { icon: XCircle, color: "text-red-500" },
};

const statusOrder = ["Em Análise", "Orçamento", "Compra Realizada", "Produto Entregue", "Em Estoque", "Cancelado"];

interface StatusTimelineProps {
  status: Pedido["status"];
}

export default function StatusTimeline({ status }: StatusTimelineProps) {
  const currentIndex = statusOrder.indexOf(status);

  return (
    <div className="flex items-center space-x-4 overflow-x-auto">
      {statusOrder.map((s, index) => {
        const { icon: Icon, color } = statusConfig[s as keyof typeof statusConfig];
        const isActive = index <= currentIndex;
        const isCurrent = index === currentIndex;
        return (
          <div key={s} className="flex flex-col items-center">
            <div className={`p-2 rounded-full ${isActive ? color : "text-gray-300"} ${isCurrent ? "bg-gray-100" : ""}`}>
              <Icon size={20} />
            </div>
            <span className={`text-xs mt-1 ${isActive ? "text-gray-700" : "text-gray-400"}`}>{s}</span>
          </div>
        );
      })}
    </div>
  );
}