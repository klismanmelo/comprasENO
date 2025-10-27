// src/types/Pedido.ts
export interface Pedido {
  id: string;
  produto: string;
  descricao: string;
  quantidade: number;
  urgencia: "Normal" | "Alta";
  status: "Em Análise" | "Orçamento" | "Compra Realizada" | "Produto Entregue" | "Em Estoque" | "Cancelado";
  valorFinal?: number;
  criadoPor: string; // ID do vendedor ou algo, mas para simulação, string
  criadoEm: Date;
}