import { uploadProductImageAction } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckboxField, Field, TextInput } from "@/components/admin/admin-fields";

export function ProductImageForm({ productId }: { productId: string }) {
  const action = uploadProductImageAction.bind(null, productId);

  return (
    <Card className="bg-white">
      <CardContent className="p-6">
        <h2 className="font-display text-3xl text-cinnamon-900">Upload product image</h2>
        <form action={action} className="mt-5 grid gap-4">
          <Field label="Image file">
            <input name="image" type="file" accept="image/png,image/jpeg,image/webp,image/avif" className="text-sm" />
          </Field>
          <Field label="Alt text">
            <TextInput name="alt_text" placeholder="Ceynavera Ceylon cinnamon product" />
          </Field>
          <Field label="Sort order">
            <TextInput name="sort_order" type="number" defaultValue={0} />
          </Field>
          <CheckboxField name="is_primary" label="Primary image" />
          <Button className="w-fit">Upload image</Button>
        </form>
      </CardContent>
    </Card>
  );
}
