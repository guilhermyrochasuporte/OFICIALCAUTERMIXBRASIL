import { useEffect, useState } from "react";
import { grantMetaConsent, revokeMetaConsent, readStoredConsent } from "@/lib/fbq";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = readStoredConsent();
    if (stored === "granted") grantMetaConsent();
    else if (stored === "revoked") revokeMetaConsent();
    else setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 text-sm md:flex-row md:items-center md:justify-between">
        <p className="text-muted-foreground">
          Usamos cookies e tecnologias similares (incluindo Meta Pixel) para análise e publicidade,
          conforme nossa <a href="/privacidade" className="underline">Política de Privacidade</a> e a LGPD.
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            onClick={() => { revokeMetaConsent(); setVisible(false); }}
            className="rounded-md border border-border px-4 py-2 text-xs font-medium text-foreground hover:bg-card"
          >
            Recusar
          </button>
          <button
            onClick={() => { grantMetaConsent(); setVisible(false); }}
            className="rounded-md bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90"
          >
            Aceitar cookies
          </button>
        </div>
      </div>
    </div>
  );
}
