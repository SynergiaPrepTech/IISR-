import { BrandText } from "@/components/shared/branding/BrandText";
import type { Article } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
import { ArrowUpRight } from "lucide-react";
export function ArticleCard({ article: a }: { article: Article }) {
  return (
    <article className="row paper">
      <div>
        <strong>{a.discipline}</strong>
        <small>
          {formatDate(a.date)} · Vol. {a.volume}, Issue {a.issue}
        </small>
      </div>
      <div>
        <h3>
          <a href={a.url}>
            <span>
              <BrandText>{a.title}</BrandText>
            </span>
            <ArrowUpRight size={22} />
          </a>
        </h3>
        <p>{a.authors.join(", ")}</p>
        {a.doi && <a href={"https://doi.org/" + a.doi}>DOI {a.doi}</a>}{" "}
        {a.pdf && <a href={a.pdf}>Read PDF</a>}
      </div>
    </article>
  );
}
