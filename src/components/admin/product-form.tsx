"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { createProduct, updateProduct } from "@/lib/actions/admin";
import { slugify } from "@/lib/utils";
import type { Product } from "@/types/database";

interface ProductFormProps {
  product?: Product;
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isEdit = !!product;

  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [description, setDescription] = useState(product?.description || "");
  const [category, setCategory] = useState<string>(product?.category || "home-objects");
  const [priceEur, setPriceEur] = useState(product?.price_eur?.toString() || "");
  const [compareAtPrice, setCompareAtPrice] = useState(
    product?.compare_at_price_eur?.toString() || ""
  );
  const [inventoryCount, setInventoryCount] = useState(
    product?.inventory_count?.toString() || "0"
  );
  const [isLimitedEdition, setIsLimitedEdition] = useState(
    product?.is_limited_edition || false
  );
  const [editionTotal, setEditionTotal] = useState(
    product?.edition_total?.toString() || ""
  );
  const [editionText, setEditionText] = useState(
    product?.edition_numbering_text || ""
  );
  const [materials, setMaterials] = useState(product?.materials || "");
  const [dimensions, setDimensions] = useState(product?.dimensions || "");
  const [weightKg, setWeightKg] = useState(product?.weight_kg?.toString() || "");
  const [care, setCare] = useState(product?.care || "");
  const [provenance, setProvenance] = useState(product?.provenance || "");
  const [makerName, setMakerName] = useState(product?.maker_name || "");
  const [makerRegion, setMakerRegion] = useState(product?.maker_region || "");
  const [technique, setTechnique] = useState(product?.technique || "");
  const [tags, setTags] = useState(product?.tags?.join(", ") || "");
  const [featured, setFeatured] = useState(product?.featured || false);
  const [status, setStatus] = useState(product?.status || "draft");

  function handleNameChange(value: string) {
    setName(value);
    if (!isEdit) {
      setSlug(slugify(value));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const data = {
      name,
      slug,
      description,
      category,
      price_eur: parseFloat(priceEur),
      compare_at_price_eur: compareAtPrice ? parseFloat(compareAtPrice) : null,
      inventory_count: parseInt(inventoryCount),
      is_limited_edition: isLimitedEdition,
      edition_total: editionTotal ? parseInt(editionTotal) : null,
      edition_numbering_text: editionText || null,
      materials,
      dimensions,
      weight_kg: parseFloat(weightKg),
      care,
      provenance,
      maker_name: makerName,
      maker_region: makerRegion,
      technique,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      featured,
      status,
    };

    const result = isEdit
      ? await updateProduct(product.id, data)
      : await createProduct(data);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push("/admin/products");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {error && (
        <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-xl">
          {error}
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Product Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          required
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="home-objects">Home Objects</option>
            <option value="heirloom-textiles">Heirloom Textiles</option>
            <option value="fragrance">Fragrance</option>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price (EUR)</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={priceEur}
            onChange={(e) => setPriceEur(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="comparePrice">Compare At Price</Label>
          <Input
            id="comparePrice"
            type="number"
            step="0.01"
            value={compareAtPrice}
            onChange={(e) => setCompareAtPrice(e.target.value)}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="inventory">Inventory Count</Label>
          <Input
            id="inventory"
            type="number"
            value={inventoryCount}
            onChange={(e) => setInventoryCount(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="weight">Weight (kg)</Label>
          <Input
            id="weight"
            type="number"
            step="0.01"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="dimensions">Dimensions</Label>
          <Input
            id="dimensions"
            value={dimensions}
            onChange={(e) => setDimensions(e.target.value)}
            placeholder="e.g. 20 x 15 x 10 cm"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="materials">Materials</Label>
        <Input
          id="materials"
          value={materials}
          onChange={(e) => setMaterials(e.target.value)}
          placeholder="e.g. Brass, silver inlay"
          required
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="makerName">Maker Name</Label>
          <Input
            id="makerName"
            value={makerName}
            onChange={(e) => setMakerName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="makerRegion">Maker Region</Label>
          <Input
            id="makerRegion"
            value={makerRegion}
            onChange={(e) => setMakerRegion(e.target.value)}
            placeholder="e.g. Bidar, Karnataka"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="technique">Technique</Label>
          <Input
            id="technique"
            value={technique}
            onChange={(e) => setTechnique(e.target.value)}
            placeholder="e.g. Bidriware"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="provenance">Provenance / Object Biography</Label>
        <Textarea
          id="provenance"
          value={provenance}
          onChange={(e) => setProvenance(e.target.value)}
          rows={3}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="care">Care Instructions</Label>
        <Textarea
          id="care"
          value={care}
          onChange={(e) => setCare(e.target.value)}
          rows={2}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input
          id="tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="e.g. bidri, metal, handcrafted"
        />
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={isLimitedEdition}
            onChange={(e) => setIsLimitedEdition(e.target.checked)}
            className="rounded"
          />
          Limited Edition
        </label>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="rounded"
          />
          Featured
        </label>
      </div>

      {isLimitedEdition && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="editionTotal">Edition Total</Label>
            <Input
              id="editionTotal"
              type="number"
              value={editionTotal}
              onChange={(e) => setEditionTotal(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="editionText">Edition Text</Label>
            <Input
              id="editionText"
              value={editionText}
              onChange={(e) => setEditionText(e.target.value)}
              placeholder="e.g. 7 of 25"
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as "draft" | "published")}
        >
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </Select>
      </div>

      <div className="flex gap-4">
        <Button type="submit" variant="luxury" disabled={loading}>
          {loading
            ? "Saving..."
            : isEdit
              ? "Update Product"
              : "Create Product"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
