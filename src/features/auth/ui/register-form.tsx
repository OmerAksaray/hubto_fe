import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authService } from "@/features/auth/api/auth-service";
import { type RegisterFormValues, registerSchema } from "@/features/auth/model/auth-schemas";
import { ApiError } from "@/shared/api/base-api";

export function RegisterForm() {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      preferredLanguage: "tr",
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
    onSuccess: () => {
      setSuccessMessage("Kayit tamamlandi. Giris ekranina yonlendiriliyorsunuz.");
      window.setTimeout(() => {
        void navigate("/login", { replace: true });
      }, 600);
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        return;
      }
      setSubmitError("Kayit islemi sirasinda beklenmeyen bir hata olustu.");
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    setSuccessMessage(null);
    await registerMutation.mutateAsync(values);
  });

  return (
    <Card className="w-full max-w-md border-border/80 bg-card/90 shadow-[0_24px_70px_-50px_oklch(0.37_0.12_252)]">
      <CardHeader>
        <CardTitle>Kayit Ol</CardTitle>
        <CardDescription>Hesabinizi olusturup guvenli auth akisina dahil olun.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="username">Kullanici Adi</Label>
            <Input id="username" autoComplete="username" {...form.register("username")} />
            {form.formState.errors.username ? (
              <p className="text-xs text-destructive">{form.formState.errors.username.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-posta</Label>
            <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
            {form.formState.errors.email ? (
              <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Sifre</Label>
            <Input id="password" type="password" autoComplete="new-password" {...form.register("password")} />
            {form.formState.errors.password ? (
              <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="preferredLanguage">Tercih Edilen Dil</Label>
            <select
              id="preferredLanguage"
              className="flex h-10 w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus-visible:border-ring focus-visible:outline-none"
              {...form.register("preferredLanguage")}
            >
              <option value="tr">Turkce</option>
              <option value="en">English</option>
            </select>
            {form.formState.errors.preferredLanguage ? (
              <p className="text-xs text-destructive">{form.formState.errors.preferredLanguage.message}</p>
            ) : null}
          </div>

          {successMessage ? <p className="text-xs text-emerald-600">{successMessage}</p> : null}
          {submitError ? <p className="text-xs text-destructive">{submitError}</p> : null}

          <Button className="w-full cursor-pointer" type="submit" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? "Kaydediliyor..." : "Kayit Ol"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
