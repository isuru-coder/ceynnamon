import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/admin-shell";
import { CheckboxField, Field, TextArea, TextInput } from "@/components/admin/admin-fields";
import { updateWebsiteSettingAction } from "@/lib/admin/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { requireAdmin } from "@/lib/admin/auth";
import { hasSupabaseAdminEnv } from "@/lib/env";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Tables } from "@/lib/supabase/database.types";

export const metadata: Metadata = {
  title: "Website Settings",
  description: "Manage Ceynnamon website settings."
};

async function getSettings() {
  if (!hasSupabaseAdminEnv()) return [];
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("website_settings").select("*").order("key");
  if (error) throw error;
  return data as Tables<"website_settings">[];
}

export default async function AdminSettingsPage() {
  const user = await requireAdmin();
  const settings = await getSettings();

  return (
    <AdminShell userEmail={user.email}>
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-500">Settings</p>
        <h1 className="mt-3 font-display text-5xl text-cinnamon-900">Website settings.</h1>
      </div>
      <div className="grid gap-5">
        {settings.map((setting) => (
          <Card key={setting.id} className="bg-white">
            <CardContent className="p-6">
              <form action={updateWebsiteSettingAction} className="grid gap-4">
                <Field label="Key"><TextInput name="key" defaultValue={setting.key} required /></Field>
                <Field label="Description"><TextInput name="description" defaultValue={setting.description} /></Field>
                <Field label="JSON value"><TextArea name="value" defaultValue={JSON.stringify(setting.value, null, 2)} rows={8} /></Field>
                <CheckboxField name="is_public" label="Public setting" defaultChecked={setting.is_public} />
                <Button className="w-fit">Save setting</Button>
              </form>
            </CardContent>
          </Card>
        ))}
        <Card className="bg-white">
          <CardContent className="p-6">
            <h2 className="font-display text-3xl text-cinnamon-900">Create setting</h2>
            <form action={updateWebsiteSettingAction} className="mt-5 grid gap-4">
              <Field label="Key"><TextInput name="key" required /></Field>
              <Field label="Description"><TextInput name="description" /></Field>
              <Field label="JSON value"><TextArea name="value" defaultValue={'{\n  "value": true\n}'} rows={6} /></Field>
              <CheckboxField name="is_public" label="Public setting" defaultChecked />
              <Button className="w-fit">Create setting</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AdminShell>
  );
}
