export interface Produtos {
  id: string;
  name: string;
  description?: string | null;
  created_at: Date;
  update_at: Date;
}