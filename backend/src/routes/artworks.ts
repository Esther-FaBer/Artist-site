import { Router } from "express";
import { query } from "../lib/db";

const router = Router();

// The columns every artwork response returns.
// is null - when an artwork has no series.
const ARTWORK_FIELDS = `
  a.id,
  a.title,
  a.slug,
  a.year,
  a.image_url,
  a.thumbnail_url,
  a.dimensions,
  a.medium,
  a.description,
  a.is_set,
  CASE WHEN s.id IS NULL THEN NULL ELSE JSON_BUILD_OBJECT(
    'id', s.id, 'name', s.name, 'slug', s.slug,
    'description', s.description, 'cover_image', s.cover_image
  ) END AS series
`;

// GET /api/artworks
// ?seriesSlug=rosa-mystica  ?search=rosa  ?page=1  ?limit=100
router.get("/", async (req, res, next) => {
  try {
    const { page = "1", limit = "20", seriesSlug, search } = req.query;

    // Guard against ?page=abc or ?limit=99999
    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const limitNum = Math.min(
      200,
      Math.max(1, parseInt(limit as string, 10) || 20),
    );
    const offset = (pageNum - 1) * limitNum;

    const conditions: string[] = [];
    const params: unknown[] = [];

    if (seriesSlug) {
      params.push(seriesSlug);
      conditions.push(`s.slug = $${params.length}`);
    }

    if (search) {
      params.push(`%${search}%`);
      conditions.push(
        `(a.title ILIKE $${params.length} OR a.description ILIKE $${params.length})`,
      );
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const countResult = await query(
      `SELECT COUNT(*) FROM artworks a
       LEFT JOIN series s ON s.id = a.series_id
       ${whereClause}`,
      params,
    );

    const total = parseInt(countResult.rows[0].count, 10);

    params.push(limitNum);
    params.push(offset);

    // ORDER BY a.id = the order the works appear in artworks.data.ts,
    // which puts the complete set first and then the prints in sequence.
    const result = await query(
      `SELECT ${ARTWORK_FIELDS}
       FROM artworks a
       LEFT JOIN series s ON s.id = a.series_id
       ${whereClause}
       ORDER BY a.id
       LIMIT $${params.length - 1} OFFSET $${params.length}`,
      params,
    );

    res.json({
      data: result.rows,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/artworks/series
// Must stay above /:slug, or "series" is read as an artwork slug.
router.get("/series", async (_req, res, next) => {
  try {
    const result = await query(
      `SELECT
         s.id,
         s.name,
         s.slug,
         s.description,
         s.cover_image,
         COUNT(a.id)::int AS artwork_count
       FROM series s
       LEFT JOIN artworks a ON a.series_id = s.id
       GROUP BY s.id
       ORDER BY s.id`,
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

// GET /api/artworks/:slug
router.get("/:slug", async (req, res, next) => {
  try {
    const result = await query(
      `SELECT ${ARTWORK_FIELDS}
       FROM artworks a
       LEFT JOIN series s ON s.id = a.series_id
       WHERE a.slug = $1`,
      [req.params.slug],
    );

    const artwork = result.rows[0];
    if (!artwork) {
      res.status(404).json({ error: "Not found" });
      return;
    }
    res.json(artwork);
  } catch (err) {
    next(err);
  }
});

export default router;
