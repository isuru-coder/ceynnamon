"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowRight,
  ClipboardCheck,
  Globe2,
  Package,
  Scale,
} from "lucide-react";
import { BulkInquiryForm } from "@/components/bulk/bulk-inquiry-form";
import { Button } from "@/components/ui/button";
import { bulkSupplyProducts } from "@/lib/bulk";

const icons = [Package, Scale, ClipboardCheck, Globe2];

export function BulkSupplyClient() {
  const [selectedProduct, setSelectedProduct] = useState(
    bulkSupplyProducts[0]?.name ?? "",
  );

  function requestQuote(productName: string) {
    setSelectedProduct(productName);
    window.requestAnimationFrame(() => {
      document.getElementById("bulk-inquiry-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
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
              <div
                key={product.slug}
                className="flex h-full flex-col overflow-hidden rounded-md border bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] shrink-0 bg-cinnamon-50">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    className="object-cover"
                    style={{ objectPosition: product.imagePosition }}
                    sizes="(min-width: 768px) 25vw, 100vw"
                  />
                  <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-cinnamon-800 shadow-sm ring-1 ring-gold-300/60">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex min-h-[340px] flex-1 flex-col p-6">
                  <p className="line-clamp-2 min-h-[2rem] text-xs font-semibold uppercase tracking-[0.18em] text-gold-500">
                    {product.format}
                  </p>
                  <h2 className="line-clamp-2 mt-3 min-h-[3.75rem] font-display text-2xl leading-tight text-cinnamon-900">
                    {product.name}
                  </h2>
                  <p className="line-clamp-3 mt-2 min-h-[3rem] text-sm leading-6 text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="mt-3 min-h-[5.5rem] space-y-2 text-sm leading-6 text-cinnamon-800">
                    <p className="line-clamp-1">
                      <strong>MOQ:</strong> {product.moq}
                    </p>
                    <p className="line-clamp-2">
                      <strong>Packing:</strong> {product.packaging}
                    </p>
                  </div>
                  <Button
                    className="mt-2 w-full"
                    variant="secondary"
                    onClick={() => requestQuote(product.name)}
                  >
                    Request quote
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container pb-20">
        <BulkInquiryForm
          key={selectedProduct}
          selectedProduct={selectedProduct}
        />
      </section>
    </>
  );
}
