import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function LegalLayout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-4xl font-bold text-foreground">{title}</h1>
        <div className="prose prose-invert mt-8 max-w-none space-y-4 text-muted-foreground [&_h2]:mt-8 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-foreground [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-foreground [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-primary">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
