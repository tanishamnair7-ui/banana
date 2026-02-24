export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  slug: string;
  category: string;
  price_eur: number;
  quantity: number;
  image_url: string;
  image_alt: string;
  inventory_count: number;
  is_limited_edition: boolean;
  edition_numbering_text: string | null;
}

export interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;
}
