import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Cta } from "@/components/ui/cta";

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Page not found."
        lead="The page you're looking for doesn't exist or may have moved."
        crumbs={[]}
      />
      <section className="py-section">
        <Container>
          <div className="flex flex-wrap gap-4">
            <Cta href="/en" variant="primary">Go to homepage</Cta>
            <Cta href="/en/projects" variant="secondary">Browse projects</Cta>
          </div>
        </Container>
      </section>
    </>
  );
}
