import { SiteFooter } from "@/components/layout/site-footer";
import { AppShell } from "@/components/layout/app-shell";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell>
      {children}
      <SiteFooter />
    </AppShell>
  );
}
