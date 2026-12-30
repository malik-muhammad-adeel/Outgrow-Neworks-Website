import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { siteCopy } from "@/content/site";
import "./hero.css";

export function Hero() {
  const { hero } = siteCopy.home;
  return (
    <section className="home-hero" aria-labelledby="hero-heading">
      <Container>
        <div className="home-hero-grid">
          <div className="home-hero-copy">
            <p className="home-hero-positioning">{hero.eyebrow}</p>
            <h1 id="hero-heading">{hero.headlineLines.map(line => <span key={line}>{line}</span>)}</h1>
            <p className="home-hero-description">{hero.sub}</p>
            <div className="home-hero-actions">
              <Button href="/contact">{hero.primaryCta}</Button>
              <Button href="/services" variant="secondary" tone="dark">{hero.secondaryCta}</Button>
            </div>
          </div>
          <div className="home-hero-sculpture" aria-hidden="true">
            <div className="home-hero-orbit orbit-one" />
            <div className="home-hero-orbit orbit-two" />
            <div className="home-hero-mark mark-shadow"><Logo variant="mark" /></div>
            <div className="home-hero-mark mark-face"><Logo variant="mark" /></div>
            <div className="home-hero-signature">{hero.artCaption}</div>
          </div>
        </div>
        <div className="home-hero-services" aria-label={hero.servicesLabel}>
          {hero.serviceLinks.map(item => <Link href={item.href} key={item.href}><span>{item.name}</span><span>{item.description}</span><span aria-hidden="true">&#8599;</span></Link>)}
        </div>
      </Container>
    </section>
  );
}
