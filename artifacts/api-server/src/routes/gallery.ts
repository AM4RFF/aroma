import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, galleryTable } from "@workspace/db";
import {
  AddGalleryImageBody,
  AddGalleryImageResponse,
  DeleteGalleryImageParams,
  DeleteGalleryImageResponse,
  ListGalleryResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

function requireAuth(req: any, res: any): boolean {
  if (!(req.session as any).userId) {
    res.status(401).json({ error: "Not authenticated" });
    return false;
  }
  return true;
}

function formatImage(g: any) {
  return {
    id: g.id,
    url: g.url,
    caption: g.caption,
    category: g.category,
    createdAt: g.createdAt instanceof Date ? g.createdAt.toISOString() : g.createdAt,
  };
}

router.get("/gallery", async (_req, res): Promise<void> => {
  const images = await db.select().from(galleryTable).orderBy(galleryTable.createdAt);
  res.json(ListGalleryResponse.parse(images.map(formatImage)));
});

router.post("/gallery", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const parsed = AddGalleryImageBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [image] = await db.insert(galleryTable).values(parsed.data as any).returning();
  res.status(201).json(AddGalleryImageResponse.parse(formatImage(image)));
});

router.delete("/gallery/:id", async (req, res): Promise<void> => {
  if (!requireAuth(req, res)) return;

  const raw = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const params = DeleteGalleryImageParams.safeParse({ id: parseInt(raw, 10) });
  if (!params.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }

  const [image] = await db.delete(galleryTable).where(eq(galleryTable.id, params.data.id)).returning();
  if (!image) {
    res.status(404).json({ error: "Image not found" });
    return;
  }

  res.json(DeleteGalleryImageResponse.parse({ success: true }));
});

export default router;
