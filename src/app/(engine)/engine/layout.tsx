import type { ReactNode } from "react";
import { createPageMetadata } from '@/lib/seo';
export const metadata = createPageMetadata('/engine', {
 title: 'Outgrow Engine | Outgrow Networks',
 description: 'Explore how strategy, creativity, distribution and optimization connect, then experiment with hypothetical growth projections.',
});
export default function EngineLayout({ children }: { children: ReactNode }) {
 return <div className="min-h-dvh bg-dark text-white">{children}</div>;
}
