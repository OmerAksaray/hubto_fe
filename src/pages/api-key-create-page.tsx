import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { apiKeysApi } from "@/features/api-keys/api/api-keys-api";
import { ApiError } from "@/shared/api/base-api";

const createApiKeySchema = z.object({
  label: z.string().min(2, "Etiket en az 2 karakter olmalidir."),
  organizationId: z.string().min(1, "Organization ID zorunludur."),
  capabilities: z.string().min(1, "En az bir capability giriniz."),
  expiresAt: z.string().optional(),
});

type CreateApiKeyFormValues = z.infer<typeof createApiKeySchema>;

export default function ApiKeyCreatePage() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [createdPlainTextKey, setCreatedPlainTextKey] = useState<string | null>(null);

  const optionsQuery = useQuery({
    queryKey: ["api-keys", "options"],
    queryFn: apiKeysApi.getOptions,
  });

  const form = useForm<CreateApiKeyFormValues>({
    resolver: zodResolver(createApiKeySchema),
    defaultValues: {
      label: "",
      organizationId: "",
      capabilities: "",
      expiresAt: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: apiKeysApi.create,
    onSuccess: (response) => {
      setCreatedPlainTextKey(response.plainTextKey);
      setSubmitError(null);
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        return;
      }
      setSubmitError("API key olusturulurken bir hata olustu.");
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    const capabilities = values.capabilities
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    await createMutation.mutateAsync({
      label: values.label,
      organizationId: values.organizationId,
      capabilities,
      expiresAt: values.expiresAt || undefined,
    });
  });

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Yeni API Key</h1>
        <p className="text-sm text-muted-foreground">Capability secimi ile yeni API key olusturun.</p>
      </header>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>API Key Formu</CardTitle>
          <CardDescription>
            Mevcut capability secenekleri:{" "}
            {optionsQuery.data?.availableCapabilities.map((item) => item.code).join(", ") || "Yukleniyor..."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              void handleSubmit(event);
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="label">Etiket</Label>
              <Input id="label" {...form.register("label")} />
              {form.formState.errors.label ? (
                <p className="text-xs text-destructive">{form.formState.errors.label.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="organizationId">Organization ID</Label>
              <Input id="organizationId" {...form.register("organizationId")} />
              {form.formState.errors.organizationId ? (
                <p className="text-xs text-destructive">{form.formState.errors.organizationId.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="capabilities">Capabilities (virgulle ayir)</Label>
              <Input id="capabilities" {...form.register("capabilities")} />
              {form.formState.errors.capabilities ? (
                <p className="text-xs text-destructive">{form.formState.errors.capabilities.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiresAt">Bitis Tarihi (ISO, opsiyonel)</Label>
              <Input id="expiresAt" placeholder="2026-12-31T23:59:59Z" {...form.register("expiresAt")} />
              {form.formState.errors.expiresAt ? (
                <p className="text-xs text-destructive">{form.formState.errors.expiresAt.message}</p>
              ) : null}
            </div>

            {submitError ? <p className="text-xs text-destructive">{submitError}</p> : null}

            <Button type="submit" disabled={createMutation.isPending}>
              {createMutation.isPending ? "Olusturuluyor..." : "Olustur"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {createdPlainTextKey ? (
        <Card className="max-w-2xl border-emerald-500/50">
          <CardHeader>
            <CardTitle>Olusturulan Anahtar</CardTitle>
            <CardDescription>Bu degeri guvenli bir yerde saklayin.</CardDescription>
          </CardHeader>
          <CardContent>
            <code className="break-all rounded-lg bg-muted p-2 text-xs">{createdPlainTextKey}</code>
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}
