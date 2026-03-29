import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CircleUserRound, Cloud, Workflow } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { queryClient } from "@/app/providers/query-client";
import { useAppDispatch } from "@/app/store/hooks";
import { setAuthenticated } from "@/app/store/slices/auth-slice";
import { authService } from "@/features/auth/api/auth-service";
import { type LoginFormValues, loginSchema } from "@/features/auth/model/auth-schemas";
import { ApiError } from "@/shared/api/base-api";
import { env } from "@/shared/config/env";

export function LoginForm() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: async (response) => {
      const requiresTwoFactor = Boolean(response.requiresTwoFactor);
      if (requiresTwoFactor) {
        setInfoMessage("Iki adimli dogrulama gerekiyor. Lutfen TOTP kodunu dogrulayin.");
        return;
      }

      const user = await authService.bootstrapSession();
      dispatch(setAuthenticated(user));
      await queryClient.invalidateQueries({ queryKey: ["auth"] });
      void navigate("/dashboard", { replace: true });
    },
    onError: (error) => {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        return;
      }
      setSubmitError("Giris islemi sirasinda beklenmeyen bir hata olustu.");
    },
  });

  const handleSubmit = form.handleSubmit(async (values) => {
    setInfoMessage(null);
    setSubmitError(null);

    const bypassEnabled = env.authBypassEnabled;
    const bypassIdentifierMatch = values.identifier === env.authBypassAdminUsername;
    const bypassPasswordMatch = values.password === env.authBypassAdminPassword;

    if (bypassEnabled && bypassIdentifierMatch && bypassPasswordMatch) {
      dispatch(
        setAuthenticated({
          id: "dev-admin",
          username: env.authBypassAdminDisplayName,
          email: env.authBypassAdminEmail,
          preferredLanguage: "tr",
          systemRole: "Admin",
          isActive: true,
          profileImageUrl: null,
        }),
      );
      await queryClient.invalidateQueries({ queryKey: ["auth"] });
      void navigate("/dashboard", { replace: true });
      return;
    }

    await loginMutation.mutateAsync({
      email: values.identifier,
      password: values.password,
    });
  });

  return (
    <Card className="w-full max-w-md border-border bg-card/95 shadow-[0_26px_70px_-50px_rgba(0,0,0,0.6)]">
      <CardHeader>
        <CardTitle className="text-center">Log in to {env.appName}</CardTitle>
        <CardDescription className="text-center">Use your credentials to continue.</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            void handleSubmit(event);
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="identifier">Username or Email</Label>
            <Input
              id="identifier"
              autoComplete="username"
              placeholder="you@example.com"
              {...form.register("identifier")}
            />
            {form.formState.errors.identifier ? (
              <p className="text-xs text-destructive">{form.formState.errors.identifier.message}</p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              {...form.register("password")}
            />
            {form.formState.errors.password ? (
              <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
            ) : null}
          </div>

          {env.authBypassEnabled ? (
            <p className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
              Dev bypass aktif. Username: <strong>{env.authBypassAdminUsername}</strong> Password:{" "}
              <strong>{env.authBypassAdminPassword}</strong>
            </p>
          ) : null}

          {infoMessage ? <p className="text-xs text-muted-foreground">{infoMessage}</p> : null}
          {submitError ? <p className="text-xs text-destructive">{submitError}</p> : null}

          <Button className="w-full cursor-pointer bg-foreground text-background hover:bg-foreground/90" type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Logging in..." : "Continue"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          OR
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-2">
          <Button type="button" variant="outline" className="cursor-pointer justify-start border-border bg-background/70">
            <CircleUserRound className="size-4" />
            Continue with GitHub
          </Button>
          <Button type="button" variant="outline" className="cursor-pointer justify-start border-border bg-background/70">
            <Workflow className="size-4" />
            Continue with GitLab
          </Button>
          <Button type="button" variant="outline" className="cursor-pointer justify-start border-border bg-background/70">
            <Cloud className="size-4" />
            Continue with Bitbucket
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
