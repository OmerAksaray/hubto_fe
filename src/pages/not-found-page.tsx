import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-3xl font-semibold">Sayfa bulunamadi</h1>
      <p className="text-sm text-muted-foreground">Aradiginiz sayfa tasinmis veya silinmis olabilir.</p>
      <Button asChild>
        <Link to="/dashboard">Dashboard'a Don</Link>
      </Button>
    </main>
  );
}
