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
    fetchArtworks({ seriesSlug: "etchings", limit: 100 })
      .then((data: PaginatedResponse<Artwork>) =>
        setArtworks(data.data.filter((a) => a.group_name === series.name)),
      )
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [series.name]);

  const cover = artworks.find((a) => a.slug.endsWith("-0"));
  const prints = artworks.filter((a) => a !== cover);

  return (
    <div className="series-page">
      <div className="content-column">
        <h1 className="series-page__title">{series.name}</h1>

        {loading && <p className="state-loading">Loading</p>}
        {error && <p className="state-error">Could not load works.</p>}
        {!loading && !error && prints.length === 0 && (
          <p className="state-empty">Works for this series are coming soon.</p>
        )}

        {cover?.description && (
          <p className="series-page__intro">{cover.description}</p>
        )}

        <div className="series-page__grid">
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
                    className="series-thumb__skeleton"
                    role="img"
                    aria-label={`${artwork.title} (image coming soon)`}
                  />
                )}
              </div>
              <figcaption className="series-thumb__caption">
                <span className="series-thumb__title">{artwork.title}</span>
                <span className="series-thumb__meta">
                  {[artwork.year, artwork.dimensions]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
