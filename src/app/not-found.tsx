import { NotFoundPanel } from "@/components/site/NotFoundPanel";
import { PortfolioShell } from "@/components/site/PortfolioShell";
import { loadBundle } from "@/lib/content";

export default async function NotFound() {
  const bundle = await loadBundle();
  return (
    <PortfolioShell bundle={bundle}>
      <NotFoundPanel />
    </PortfolioShell>
  );
}
