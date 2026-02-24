import { ProductForm } from "@/components/admin/product-form";

export default function AdminNewProductPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl font-medium mb-6">New Product</h1>
      <ProductForm />
    </div>
  );
}
