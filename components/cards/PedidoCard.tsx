// src/components/cards/PedidoCard.tsx
"use client";

import { Pedido } from "@/types/Pedido";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import StatusTimeline from "@/components/timeline/StatusTimeline";
import { usePedido } from "@/context/PedidoContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface PedidoCardProps {
  pedido: Pedido;
  isCompras?: boolean;
}

export default function PedidoCard({ pedido, isCompras = false }: PedidoCardProps) {
  const { updateStatus, updateValorFinal } = usePedido();
  const [newStatus, setNewStatus] = useState(pedido.status);
  const [newValor, setNewValor] = useState(pedido.valorFinal || 0);

  const handleUpdateStatus = () => {
    updateStatus(pedido.id, newStatus);
  };

  const handleUpdateValor = () => {
    updateValorFinal(pedido.id, newValor);
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          {pedido.produto}
          <Badge variant={pedido.urgencia === "Alta" ? "destructive" : "secondary"}>{pedido.urgencia}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p><strong>Descrição:</strong> {pedido.descricao}</p>
        <p><strong>Quantidade:</strong> {pedido.quantidade}</p>
        <p><strong>Valor Final:</strong> {pedido.valorFinal ? `R$ ${pedido.valorFinal}` : "Não definido"}</p>
        <StatusTimeline status={pedido.status} />
        {isCompras && (
          <div className="space-y-2">
            <div>
              <label>Status:</label>
              <Select value={newStatus} onValueChange={(value: Pedido["status"]) => setNewStatus(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Em Análise">Em Análise</SelectItem>
                  <SelectItem value="Orçamento">Orçamento</SelectItem>
                  <SelectItem value="Compra Realizada">Compra Realizada</SelectItem>
                  <SelectItem value="Produto Entregue">Produto Entregue</SelectItem>
                  <SelectItem value="Em Estoque">Em Estoque</SelectItem>
                  <SelectItem value="Cancelado">Cancelado</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleUpdateStatus} className="mt-2">Atualizar Status</Button>
            </div>
            <div>
              <label>Valor Final:</label>
              <Input type="number" value={newValor} onChange={(e) => setNewValor(Number(e.target.value))} />
              <Button onClick={handleUpdateValor} className="mt-2">Atualizar Valor</Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}