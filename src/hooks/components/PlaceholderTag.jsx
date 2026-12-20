import { SHOW_PLACEHOLDER_TAGS } from '../data/site';

/** Etiketë e vogël që tregon përmbajtje ende të paverifikuar. */
export default function PlaceholderTag({ show = true, label = 'Placeholder' }) {
  if (!SHOW_PLACEHOLDER_TAGS || !show) return null;
  return <span className="placeholder-tag">{label}</span>;
}
