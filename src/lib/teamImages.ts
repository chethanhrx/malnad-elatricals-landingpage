import fs from "node:fs";
import path from "node:path";
import { leadSpecialists, type LeadSpecialist } from "@/data/team";

export interface ResolvedLeadSpecialist extends LeadSpecialist {
  imageSrc: string | null;
}

export function resolvePublicImage(candidates: string[]): string | null {
  const imagesDir = path.join(process.cwd(), "public", "images");
  for (const filename of candidates) {
    const fullPath = path.join(imagesDir, filename);
    if (fs.existsSync(fullPath)) {
      return `/images/${filename}`;
    }
  }
  return null;
}

export function getResolvedLeadSpecialists(): ResolvedLeadSpecialist[] {
  return leadSpecialists.map((lead) => ({
    ...lead,
    imageSrc: resolvePublicImage(lead.imageCandidates),
  }));
}
