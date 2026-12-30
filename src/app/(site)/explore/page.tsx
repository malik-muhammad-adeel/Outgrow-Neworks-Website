import { ExplorationTools } from '@/components/explore/exploration-tools';
import { explorationCopy } from '@/content/explore';
import { createPageMetadata } from '@/lib/seo';
export const metadata=createPageMetadata('/explore',{title:'Explore your next step | Outgrow Networks',description:explorationCopy.intro});
export default function ExplorePage(){return <main id="main-content" className="bg-background px-6 py-16 sm:px-10"><div className="mx-auto max-w-6xl"><h1 className="max-w-[20ch] font-serif text-h1 text-primary">{explorationCopy.title}</h1><p className="mt-6 max-w-[65ch] text-body text-text-muted">{explorationCopy.intro}</p><ExplorationTools/></div></main>;}
