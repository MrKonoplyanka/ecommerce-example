export interface Product {
  id: string;
  nombre: string;
  description: string;
  precio: PrecioVO;
  imageUrl: string;
  available: boolean;
}

export interface PrecioVO {
  value: number;
}