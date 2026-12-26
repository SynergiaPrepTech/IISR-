import { BrandText } from "@/components/shared/branding/BrandText";
import {
  link,
  linkArrow,
  meta,
  note,
  prose,
  row,
  title,
} from "@/components/shared/styles";
import type { Article } from "@/features/home/types/home.types";
import { formatDate } from "@/utils/formatDate";
import { ArrowUpRight } from "lucide-react";
export function ArticleCard({ article: a }: { article: Article }) {
  return (
    <article
      className={`${row} border-rule hover:border-institute-primary max-phone:gap-3 max-phone:py-[22px] border-t py-[30px] transition-[border-color] duration-[250ms] ease-[ease]`}
    >
      <div>
        <strong className={meta}>{a.discipline}</strong>
        <small className={`${note} max-phone:mt-0.5 mt-2.5`}>
          {formatDate(a.date)} · Vol. {a.volume}, Issue {a.issue}
        </small>
      </div>
      <div>
        <h3 className={`${title} text-title`}>
          <a
            href={a.url}
            className={`${link} group/link hover:text-text-primary flex items-baseline justify-between gap-[0.65rem] hover:decoration-1`}
          >
            <span>
              <BrandText>{a.title}</BrandText>
            </span>
            <ArrowUpRight
              size={22}
              className={`${linkArrow} text-accent-dark self-center`}
            />
          </a>
        </h3>
        <p className={`${prose} mt-2.5 text-base`}>{a.authors.join(", ")}</p>
        {a.doi && (
          <a className={link} href={"https://doi.org/" + a.doi}>
            DOI {a.doi}
          </a>
        )}{" "}
        {a.pdf && (
          <a className={link} href={a.pdf}>
            Read PDF
          </a>
        )}
      </div>
    </article>
  );
}
