import type { AnchorHTMLAttributes } from "react";

const BASE = import.meta.env.BASE_URL;

// "/lesson/tenses" -> "/kotoba/lesson/tenses/"
export const href = (to: string) => {
  const [path, query] = to.slice(1).split("?");
  return BASE + (path && `${path}/`) + (query ? `?${query}` : "");
};
// Adresin bölümleri: ["lesson", "tenses"]
export const PATH = location.pathname.slice(BASE.length).split("/").filter(Boolean);

export const go = (to: string, replace = false) => (replace ? location.replace(href(to)) : location.assign(href(to)));

export const Link = ({ to, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={href(to)} {...rest} />;
