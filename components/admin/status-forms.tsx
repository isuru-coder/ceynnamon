import {
  updateBulkInquiryAdminAction,
  updateOrderStatusAction
} from "@/lib/admin/actions";
import { bulkInquiryStatuses } from "@/lib/bulk";
import { Button } from "@/components/ui/button";
import { TextArea } from "@/components/admin/admin-fields";
import type { Database } from "@/lib/supabase/database.types";

const orderStatuses: Database["public"]["Enums"]["order_status"][] = [
  "pending",
  "paid",
  "processing",
  "shipped",
  "completed",
  "cancelled",
  "refunded"
];

export function OrderStatusForm({ orderId, status }: { orderId: string; status: string }) {
  return (
    <form action={updateOrderStatusAction} className="flex gap-2">
      <input type="hidden" name="orderId" value={orderId} />
      <select name="status" defaultValue={status} className="h-10 rounded-md border bg-white px-3 text-sm">
        {orderStatuses.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
      <Button size="sm">Update</Button>
    </form>
  );
}

export function BulkInquiryAdminForm({
  inquiryId,
  status,
  internalNotes
}: {
  inquiryId: string;
  status: string;
  internalNotes?: string | null;
}) {
  return (
    <form action={updateBulkInquiryAdminAction} className="grid gap-3">
      <input type="hidden" name="inquiryId" value={inquiryId} />
      <select name="status" defaultValue={status} className="h-10 rounded-md border bg-white px-3 text-sm">
        {bulkInquiryStatuses.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>
      <TextArea name="internal_notes" defaultValue={internalNotes} placeholder="Internal notes for quote follow-up, samples, pricing, or negotiation context." rows={4} />
      <Button size="sm">Save inquiry</Button>
    </form>
  );
}
