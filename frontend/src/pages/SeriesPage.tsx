import { useEffect, useState } from "react";
import { fetchArtworks } from "../api";
import type { Artwork, PaginatedResponse } from "../types";
import type { SeriesInfo } from "../data/series";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import "./SeriesPage.css";

interface Props {
  series: SeriesInfo;
}

export default function SeriesPage({ series }: Props) {
  useDocumentTitle(series.name);

  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(false);

    fetchArtworks({ seriesSlug: series.slug, limit: 100 })
      .then((data: PaginatedResponse<Artwork>) => {
        if (!cancelled) setArtworks(data.data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    // Stops a slow response for the previous series overwriting this one
    return () => {
      cancelled = true;
    };
  }, [series.slug]);

  // The complete set at the top; the rest form the grid.
  const set = artworks.find((a) => a.is_set);
  const prints = artworks.filter((a) => !a.is_set);

  const details = (a: Artwork) =>
    [a.year, a.dimensions].filter(Boolean).join(" · ");

  return (
    <div className="series-page">
      <div className="content-column">
        <h1 className="series-page__title">{series.name}</h1>

        {loading && <p className="state-loading">Loading</p>}
        {error && <p className="state-error">Could not load works.</p>}
        {!loading && !error && artworks.length === 0 && (
          <p className="state-empty">Works for this series are coming soon.</p>
        )}

        {/* The complete set, as one piece */}
        {set && (
          <figure className="series-set">
            <div className="series-set__image-wrap">
              {set.image_url ? (
                <img
                  src={set.image_url}
                  alt={set.title}
                  className="series-set__img"
                  onContextMenu={(e) => e.preventDefault()}
                  draggable={false}
                />
              ) : (
                <div
                  className="series-skeleton series-set__skeleton"
                  role="img"
                  aria-label={`${set.title} (image coming soon)`}
                />
              )}
            </div>
            <figcaption className="series-set__caption">
              <span className="series-set__name">{set.title}</span>
              {details(set) && (
                <span className="series-set__meta">{details(set)}</span>
              )}
              {set.medium && (
                <span className="series-set__medium">{set.medium}</span>
              )}
              {set.description && (
                <p className="series-set__description">{set.description}</p>
              )}
            </figcaption>
          </figure>
        )}

        {/* The individual prints */}
        <div className="series-grid">
          {prints.map((artwork) => (
            <figure key={artwork.id} className="series-thumb">
              <div className="series-thumb__image-wrap">
                {artwork.thumbnail_url ? (
                  <img
                    src={artwork.thumbnail_url}
                    alt={artwork.title}
                    className="series-thumb__img"
                    loading="lazy"
                    onContextMenu={(e) => e.preventDefault()}
                    draggable={false}
                  />
                ) : (
                  <div
                    className="series-skeleton series-thumb__skeleton"
                    role="img"
                    aria-label={`${artwork.title} (image coming soon)`}
                  />
                )}
              </div>
              <figcaption className="series-thumb__caption">
                <span className="series-thumb__name">{artwork.title}</span>
                {details(artwork) && (
                  <span className="series-thumb__meta">{details(artwork)}</span>
                )}
                {artwork.medium && (
                  <span className="series-thumb__medium">{artwork.medium}</span>
                )}
                {artwork.description && (
                  <p className="series-thumb__description">
                    {artwork.description}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
