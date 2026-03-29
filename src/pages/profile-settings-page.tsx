import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setUser } from "@/app/store/slices/auth-slice";
import { meApi } from "@/entities/user/api/me-api";
import { type ProfileFormValues, profileSchema } from "@/features/auth/model/auth-schemas";
import { ApiError } from "@/shared/api/base-api";

export default function ProfileSettingsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: user?.username ?? "",
      preferredLanguage: user?.preferredLanguage ?? "tr",
      profileImageUrl: user?.profileImageUrl ?? "",
    },
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    form.reset({
      username: user.username,
      preferredLanguage: user.preferredLanguage,
      profileImageUrl: user.profileImageUrl ?? "",
    });
  }, [form, user]);

  const updateMutation = useMutation({
    mutationFn: meApi.updateCurrentUser,
    onSuccess: (nextUser) => {
      dispatch(setUser(nextUser));
      setSuccessMessage("Profil bilgileriniz guncellendi.");
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        return;
      }
      setSubmitError("Profil guncellenirken bir hata olustu.");
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setSubmitError(null);
    setSuccessMessage(null);
    await updateMutation.mutateAsync({
      username: values.username,
      preferredLanguage: values.preferredLanguage,
      profileImageUrl: values.profileImageUrl || undefined,
    });
  });

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Profile Settings</h1>
        <p className="text-sm text-muted-foreground">Kullanici bilgilerinizi buradan yonetebilirsiniz.</p>
      </header>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Profil Bilgileri</CardTitle>
          <CardDescription>Degisiklikleriniz kaydedildiginde aktif oturuma yansitilir.</CardDescription>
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
              <Input id="username" {...form.register("username")} />
              {form.formState.errors.username ? (
                <p className="text-xs text-destructive">{form.formState.errors.username.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferredLanguage">Dil</Label>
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

            <div className="space-y-2">
              <Label htmlFor="profileImageUrl">Profil Resmi URL (Opsiyonel)</Label>
              <Input id="profileImageUrl" {...form.register("profileImageUrl")} />
              {form.formState.errors.profileImageUrl ? (
                <p className="text-xs text-destructive">{form.formState.errors.profileImageUrl.message}</p>
              ) : null}
            </div>

            {successMessage ? <p className="text-xs text-emerald-600">{successMessage}</p> : null}
            {submitError ? <p className="text-xs text-destructive">{submitError}</p> : null}

            <Button type="submit" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? "Kaydediliyor..." : "Kaydet"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}
