import { Poster } from "./poster.model";

export interface RelatedSection {
  id: number;
  related_head: string;
  related_titles: Poster[];
}
