export type GalleryPhoto = {
  id: string;
  url: string;
  alt: string;
  caption: string | null;
  mimeType: string;
  width: number | null;
  height: number | null;
  createdAt: string;
};

export function isVideo(photo: GalleryPhoto) {
  return photo.mimeType.startsWith("video/");
}
