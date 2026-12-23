"use client";

import { useState, useTransition } from "react";
import { submitBulkInquiryAction, type BulkInquiryPayload, type BulkInquiryResult } from "@/app/bulk-supply/actions";
import { bulkSupplyProducts } from "@/lib/bulk";
import { contactEmail } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type BulkInquiryFormProps = {
  selectedProduct: string;
};

const initialPayload: BulkInquiryPayload = {
  buyerName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  productInterest: bulkSupplyProducts[0]?.name ?? "",
  quantity: "",
  packagingRequirement: "",
  deliveryRequirement: "",
  message: ""
};

export function BulkInquiryForm({ selectedProduct }: BulkInquiryFormProps) {
  const [payload, setPayload] = useState({
    ...initialPayload,
    productInterest: selectedProduct || initialPayload.productInterest
  });
  const [result, setResult] = useState<BulkInquiryResult | null>(null);
  const [isPending, startTransition] = useTransition();

  function update<K extends keyof BulkInquiryPayload>(key: K, value: BulkInquiryPayload[K]) {
    setPayload((current) => ({ ...current, [key]: value }));
  }

  function submit() {
    setResult(null);
    startTransition(async () => {
      const response = await submitBulkInquiryAction(payload);
      setResult(response);

      if (response.ok) {
        setPayload({
          ...initialPayload,
          productInterest: payload.productInterest
        });
      }
    });
  }

  return (
    <Card id="bulk-inquiry-form" className="bg-white">
      <CardContent className="p-6 md:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">
          Request quote
        </p>
        <h2 className="mt-3 font-display text-4xl text-cinnamon-900">
          Tell us what you need to source.
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Input placeholder="Buyer name" value={payload.buyerName} onChange={(event) => update("buyerName", event.target.value)} />
          <Input placeholder="Company name" value={payload.companyName} onChange={(event) => update("companyName", event.target.value)} />
          <Input type="email" placeholder="Email" value={payload.email} onChange={(event) => update("email", event.target.value)} />
          <Input placeholder="Phone / WhatsApp" value={payload.phone} onChange={(event) => update("phone", event.target.value)} />
          <Input placeholder="Country" value={payload.country} onChange={(event) => update("country", event.target.value)} />
          <select
            className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            value={payload.productInterest}
            onChange={(event) => update("productInterest", event.target.value)}
            aria-label="Product interest"
          >
            {bulkSupplyProducts.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
          <Input placeholder="Expected quantity" value={payload.quantity} onChange={(event) => update("quantity", event.target.value)} />
          <Input placeholder="Packaging requirement" value={payload.packagingRequirement} onChange={(event) => update("packagingRequirement", event.target.value)} />
          <Input className="sm:col-span-2" placeholder="Delivery / export requirement" value={payload.deliveryRequirement} onChange={(event) => update("deliveryRequirement", event.target.value)} />
        </div>
        <textarea
          className="mt-4 min-h-32 w-full rounded-md border border-input bg-white px-3 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          placeholder="Tell us about target market, grade preference, monthly demand, certification expectations, or timeline."
          value={payload.message}
          onChange={(event) => update("message", event.target.value)}
        />
        {result ? (
          <p className={`mt-4 rounded-md px-4 py-3 text-sm ${result.ok ? "bg-leaf-100 text-leaf-700" : "bg-destructive/5 text-destructive"}`}>
            {result.message}
            {result.emailDraftUrl && (
              <a className="mt-2 block underline" href={result.emailDraftUrl}>
                Email this inquiry to {contactEmail}
              </a>
            )}
          </p>
        ) : null}
        <Button className="mt-5" onClick={submit} disabled={isPending}>
          {isPending ? "Submitting..." : "Submit bulk inquiry"}
        </Button>
      </CardContent>
    </Card>
  );
}
