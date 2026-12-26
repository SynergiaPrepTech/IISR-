/**
 * Tailwind class lists shared by the public pages. They leave out whatever varies between
 * uses, such as size and margin, so nothing added beside them has to override them.
 */

const interactive =
  "cursor-pointer underline-offset-[0.3em] transition-[color,background-color,border-color] duration-200 ease-[ease]";
export const link = `${interactive} hover:underline`;
/** A link that shows its hover state in some other way. */
export const quietLink = interactive;
/** A square icon button. Add `grid`, or another display. */
export const button = `${interactive} min-h-11 min-w-11 place-items-center`;

/* Layout */
export const wrap = "mx-auto w-[min(88%,1380px)] max-phone:w-[89%]";
/** Actions inside a line sit closer to their arrows. */
export const line = "flex items-center [--action-gap:0.65rem]";
export const heading = `${line} justify-between gap-[0.65rem] max-phone:flex-col max-phone:items-start max-phone:gap-1.5`;
export const headingSpace = "mb-[clamp(28px,3.2vw,48px)]";
export const row =
  "grid grid-cols-[29%_1fr] gap-[5%] max-tablet:grid-cols-[1fr] max-tablet:gap-[18px]";
export const split =
  "grid items-center gap-[7%] max-phone:grid-cols-[1fr] max-phone:gap-8";
/** Bleeds a split off the left or right edge while its text keeps to the page width. */
export const bleedLeft =
  "mr-[max(6%,calc((100%-1380px)/2))] max-phone:mr-0 max-phone:pt-0";
export const bleedRight =
  "ml-[max(6%,calc((100%-1380px)/2))] max-phone:ml-0 max-phone:pb-0";
export const bleedText = "max-phone:mx-auto max-phone:w-[89%]";

/* Type */
export const serif = "font-serif tracking-[-0.028em] text-balance";
export const display = `${serif} text-display leading-[1.02] font-normal`;
export const title = `${serif} leading-[1.22] font-[550]`;
/** Running text. Add a size, usually `text-prose`. */
export const prose = "max-w-[64ch] leading-[1.65] text-pretty text-text-secondary";
export const lede =
  "max-w-[64ch] font-serif text-lede leading-[1.23] font-[420] tracking-[-0.025em] text-pretty text-text-secondary";
export const note = "block text-sm leading-normal text-text-secondary";
export const meta = "text-[0.92rem] font-[650] text-text-primary";
/** A short gold rule under a page or section heading. */
export const ruled =
  "bg-[linear-gradient(var(--color-institute-primary),var(--color-institute-primary))] bg-size-[88px_2px] bg-bottom-left bg-no-repeat pb-7";

/* Actions */
const action = `${interactive} group/action relative flex min-h-11 w-fit items-center gap-(--action-gap,12px) text-[0.9375rem] font-[650]`;
const boxed = "rounded-[3px] border px-[22px] py-[13px]";
/** The line drawn under plain actions and navigation links. Add its colour and position. */
export const underline =
  "after:absolute after:inset-x-0 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-[280ms] after:ease-editorial hover:after:scale-x-100";
export const actionStyles = {
  plain: `${action} ${underline} text-text-primary after:bottom-[5px] after:bg-institute-primary`,
  solid: `${action} ${boxed} border-transparent bg-institute-primary text-text-primary hover:bg-accent-orange`,
  inverse: `${action} ${boxed} border-transparent bg-text-primary text-surface hover:bg-surface hover:text-text-primary`,
  outline: `${action} ${boxed} border-accent-dark text-text-primary hover:border-institute-primary hover:bg-institute-primary`,
};
export type ActionVariant = keyof typeof actionStyles;
const slide = "transition-transform duration-[250ms] ease-editorial";
export const actionIcon = `${slide} group-hover/action:translate-x-1`;
/** The gold arrow at the end of a listed link. The link needs `group/link`. */
export const linkArrow = `${slide} group-hover/link:translate-x-1`;

/* Photographs */
export const enlargeIcon =
  "absolute right-0 bottom-0 size-10 bg-institute-primary p-[11px] text-text-primary opacity-0 transition-opacity duration-200 ease-[ease] group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100";
export const photoCaption =
  "max-w-[64ch] text-[0.94rem] leading-[1.45] max-phone:text-[0.89rem]";
export const backdrop = "backdrop:bg-text-primary/80";
