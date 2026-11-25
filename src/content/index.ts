import type { Locale } from "@/lib/site";
import { fr } from "./fr";
import { en } from "./en";

/** The French file is the reference: English has to provide the same keys. */
export type Content = typeof fr;

const contents: Record<Locale, Content> = { fr, en };

export function getContent(locale: Locale): Content {
    return contents[locale];
}
