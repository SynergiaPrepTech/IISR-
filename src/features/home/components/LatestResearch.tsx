import { ArticleCard } from "@/features/journal/components/articles/ArticleCard";
import { FadeUp } from "@/components/animations/FadeUp";
import { Action } from "@/components/shared/CallToAction";
import { links } from "@/config/site.config";
import type { Home } from "../types/home.types";
export function LatestResearch({ articles }: Pick<Home, "articles">) {
  return (
    <section id="research" className="wrap space">
      <div className="line heading">
        <h2>Latest research</h2>
        <Action href={links.current}>All publications</Action>
      </div>
      {articles.length ? (
        articles.slice(0, 5).map((a, i) => (
          <FadeUp key={a.title} delay={i * 0.07}>
            <ArticleCard article={a} />
          </FadeUp>
        ))
      ) : (
        <p>No articles to display. Explore the journal archive.</p>
      )}
    </section>
  );
}
