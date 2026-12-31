/**
 * Centralised image configuration for our three 2026 landscape photographs.
 *
 * HOW TO ADD YOUR THREE REAL PHOTOGRAPHS:
 * 1. Create the folder `public/images/` in this project.
 * 2. Place your three 16:9 landscape photos inside `public/images/`:
 *    - public/images/memory1.jpg
 *    - public/images/memory2.jpg
 *    - public/images/memory3.jpg
 *    (PNG and WebP work too — just match the filename extension below.)
 * 3. Update `src` below from "" to "/images/memory1.jpg", etc.
 * 4. Adjust `objectPosition` if needed to keep faces perfectly framed
 *    (examples: "center center", "center 25%", "center 40%", "left center").
 */

export interface MemoryImageAsset {
  /** Stable slot identifier (memory1 | memory2 | memory3) */
  id: 'memory1' | 'memory2' | 'memory3';
  /** Path to your photo file inside /public (e.g. "/images/memory1.jpg"). Leave "" to show the styled placeholder. */
  src: string;
  /** Accessible description of the photograph */
  alt: string;
  /** CSS object-position value to protect important faces and subjects */
  objectPosition: string;
  /** Expected filename hint displayed only inside the creator placeholder before an image is added */
  fileHint: string;
}

export const MEMORY_IMAGES: Record<'memory1' | 'memory2' | 'memory3', MemoryImageAsset> = {
  memory1: {
    id: 'memory1',
    src: './images/memory1.png',
    alt: 'Photograph 1 — Ajay and Winnieeeee together in 2026',
    objectPosition: 'center top',
    fileHint: 'memory1',
  },
  memory2: {
    id: 'memory2',
    src: './images/memory2.png',
    alt: 'Photograph 2 — A moment worth remembering from 2026',
    objectPosition: 'center 22%',
    fileHint: 'memory2',
  },
  memory3: {
    id: 'memory3',
    src: './images/memory3.png',
    alt: 'Photograph 3 — Taking our 2026 memories into 2027',
    objectPosition: 'center top',
    fileHint: 'memory3',
  },
};
