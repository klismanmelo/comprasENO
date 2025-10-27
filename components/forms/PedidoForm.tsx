// src/components/forms/PedidoForm.tsx
"use client";

import { useState } from "react";
import { usePedido } from "@/context/PedidoContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PedidoForm() {
  const { addPedido, perfil } = usePedido();
  const [produto, setProduto] = useState("");
  const [descricao, setDescricao] = useState("");
  const [quantidade, setQuantidade] = useState(1);
  const [urgencia, setUrgencia] = useState<"Normal" | "Alta">("Normal");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addPedido({
      produto,
      descricao,
      quantidade,
      urgencia,
      criadoPor: perfil || "",
    });
    setProduto("");
    setDescricao("");
    setQuantidade(1);
    setUrgencia("Normal");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white rounded-2xl shadow-sm border">
      <h2 className="text-lg font-semibold">Novo Pedido</h2>
      <div>
        <Label htmlFor="produto">Nome do Produto</Label>
        <Input id="produto" value={produto} onChange={(e) => setProduto(e.target.value)} required />
      </div>
      <div>
        <Label htmlFor="descricao">Descrição</Label>
        <Textarea id="descricao" value={descricao} onChange={(e) => setDescricao(e.target.value)} required />
      </div>
      <div>
        <Label htmlFor="quantidade">Quantidade</Label>
        <Input id="quantidade" type="number" value={quantidade} onChange={(e) => setQuantidade(Number(e.target.value))} min={1} required />
      </div>
      <div>
        <Label htmlFor="urgencia">Urgência</Label>
        <Select value={urgencia} onValueChange={(value: "Normal" | "Alta") => setUrgencia(value)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Normal">Normal</SelectItem>
            <SelectItem value="Alta">Alta</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="w-full">Enviar Pedido</Button>
    </form>
  );
}