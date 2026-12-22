import { Car } from "@/types/car";
import data from "@/data/carPhotos.json";

/**
 * Car photos, from Wikimedia Commons (free licences that ask for the photographer's name).
 *
 * The files are ours to serve, in `public/car-photos`: `<key>.webp` (800 wide) and
 * `<key>.thumb.webp` (240 x 150). `carPhotos.json` maps each car id to a photo and holds its
 * credit, which the detail view and the /credits page show. Cars of one generation share a
 * photo, so trim and model year can differ. A car with no entry gets the silhouette.
 */
export interface PhotoCredit {
  title: string;
  by: string;
  license: string;
  licenseUrl: string;
  source: string;
}

const photos = data.photos as Record<string, PhotoCredit>;
const cars = data.cars as Record<string, string>;
const base = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/car-photos`;

export interface CarPhoto extends PhotoCredit {
  src: string;
  thumb: string;
}

export function getCarPhoto(car: Pick<Car, "id">): CarPhoto | null {
  const key = cars[car.id];
  const credit = key ? photos[key] : undefined;
  if (!credit) return null;
  return { ...credit, src: `${base}/${key}.webp`, thumb: `${base}/${key}.thumb.webp` };
}

/** Every photo in use, by title, for the credits page. */
export const PHOTO_CREDITS: PhotoCredit[] = Object.values(photos).sort((a, b) =>
  a.title.localeCompare(b.title)
);
