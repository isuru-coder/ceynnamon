import { createProductAction, updateProductAction } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckboxField, Field, TextArea, TextInput } from "@/components/admin/admin-fields";
import type { Tables } from "@/lib/supabase/database.types";

type ProductFormProps = {
  categories: Tables<"categories">[];
  product?: Tables<"products">;
};

export function ProductForm({ categories, product }: ProductFormProps) {
  const action = product
    ? updateProductAction.bind(null, product.id)
    : createProductAction;

  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <h2 className="font-display text-3xl text-cinnamon-900">
          {product ? "Edit product" : "Create product"}
        </h2>
        <form action={action} className="mt-6 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Name">
              <TextInput name="name" defaultValue={product?.name} required />
            </Field>
            <Field label="Slug">
              <TextInput name="slug" defaultValue={product?.slug} required />
            </Field>
          </div>
          <Field label="Short description">
            <TextInput name="short_description" defaultValue={product?.short_description} required />
          </Field>
          <Field label="Description">
            <TextArea name="description" defaultValue={product?.description} rows={6} />
          </Field>
          <div className="grid gap-4 md:grid-cols-3">
            <Field label="Category">
              <select
                name="category_id"
                defaultValue={product?.category_id ?? ""}
                className="h-10 rounded-md border border-input bg-white px-3 text-sm"
              >
                <option value="">Uncategorized</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Product type">
              <select
                name="product_type"
                defaultValue={product?.product_type ?? "retail"}
                className="h-10 rounded-md border border-input bg-white px-3 text-sm"
              >
                <option value="retail">Retail</option>
                <option value="bulk">Bulk</option>
                <option value="both">Both</option>
              </select>
            </Field>
            <Field label="Currency">
              <TextInput name="currency" defaultValue={product?.currency ?? "USD"} />
            </Field>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <Field label="Price">
              <TextInput name="price" type="number" defaultValue={product?.price} />
            </Field>
            <Field label="Stock">
              <TextInput name="stock_quantity" type="number" defaultValue={product?.stock_quantity ?? 0} />
            </Field>
            <Field label="MOQ">
              <TextInput name="moq" type="number" defaultValue={product?.moq} />
            </Field>
            <Field label="Weight / pack size">
              <TextInput name="weight" defaultValue={product?.weight} />
            </Field>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Origin">
              <TextInput name="origin" defaultValue={product?.origin ?? "Sri Lanka"} />
            </Field>
            <Field label="Grade">
              <TextInput name="grade" defaultValue={product?.grade} />
            </Field>
          </div>
          <div className="flex flex-wrap gap-5">
            <CheckboxField name="is_featured" label="Featured" defaultChecked={product?.is_featured} />
            <CheckboxField name="is_active" label="Active" defaultChecked={product?.is_active ?? true} />
          </div>
          <Button className="w-fit">{product ? "Save product" : "Create product"}</Button>
        </form>
      </CardContent>
    </Card>
  );
}
