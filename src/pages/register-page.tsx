import { Link } from "react-router-dom";
import { Fingerprint, Sparkles } from "lucide-react";

import { RegisterForm } from "@/features/auth/ui/register-form";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl items-center px-4 py-12 lg:px-6">
      <section className="grid w-full gap-6 lg:grid-cols-[1.1fr_440px]">
        <article className="rounded-3xl border border-border/70 bg-card/70 p-8 shadow-[0_24px_70px_-48px_oklch(0.35_0.11_252)] backdrop-blur">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">Onboarding</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Takiminiz icin yeni bir operator hesabi olusturun.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground">
            Dashboard, organization yonetimi ve API key operasyonlarini tek panelden yonetin.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/70 bg-background/70 p-4">
              <Fingerprint className="size-4 text-primary" />
              <p className="mt-2 text-sm font-medium">Identity Ready</p>
              <p className="text-xs text-muted-foreground">Standart auth kontrati ile hizli kurulum</p>
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/70 p-4">
              <Sparkles className="size-4 text-primary" />
              <p className="mt-2 text-sm font-medium">Modern UI</p>
              <p className="text-xs text-muted-foreground">shadcn + Tailwind tabanli sade deneyim</p>
            </div>
          </div>
        </article>

        <section className="w-full space-y-4">
          <RegisterForm />
          <p className="text-center text-sm text-muted-foreground">
            Zaten hesabin var mi?{" "}
            <Link className="font-medium text-foreground underline underline-offset-4" to="/login">
              Giris Yap
            </Link>
          </p>
        </section>
      </section>
    </main>
  );
}
