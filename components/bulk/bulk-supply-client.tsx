"use client";

import { useState } from "react";
import { ArrowRight, ClipboardCheck, Globe2, Package, Scale } from "lucide-react";
import { BulkInquiryForm } from "@/components/bulk/bulk-inquiry-form";
import { Button } from "@/components/ui/button";
import { bulkSupplyProducts } from "@/lib/bulk";

const icons = [Package, Scale, ClipboardCheck, Globe2];

export function BulkSupplyClient() {
  const [selectedProduct, setSelectedProduct] = useState(bulkSupplyProducts[0]?.name ?? "");

  function requestQuote(productName: string) {
    setSelectedProduct(productName);
    window.requestAnimationFrame(() => {
      document.getElementById("bulk-inquiry-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  }

  return (
    <>
      <section className="container py-16">
        <div className="grid gap-5 md:grid-cols-4">
          {bulkSupplyProducts.map((product, index) => {
            const Icon = icons[index] ?? Package;

            return (
              <div key={product.slug} className="rounded-md border bg-white p-6 shadow-sm">
                <Icon className="h-6 w-6 text-gold-500" />
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                  {product.format}
                </p>
                <h2 className="mt-3 font-display text-2xl text-cinnamon-900">
                  {product.name}
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {product.description}
                </p>
                <div className="mt-5 space-y-2 text-sm text-cinnamon-800">
                  <p><strong>MOQ:</strong> {product.moq}</p>
                  <p><strong>Packing:</strong> {product.packaging}</p>
                </div>
                <Button className="mt-6 w-full" variant="secondary" onClick={() => requestQuote(product.name)}>
                  Request quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container pb-20">
        <BulkInquiryForm key={selectedProduct} selectedProduct={selectedProduct} />
      </section>
    </>
  );
}
