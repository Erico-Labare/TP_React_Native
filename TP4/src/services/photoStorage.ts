import { Directory, File, Paths } from "expo-file-system";

import type { Photo } from "../types/index";

const PHOTO_DIRECTORY_NAME = "photos";
const photoDirectory = new Directory(Paths.document, PHOTO_DIRECTORY_NAME);

export const initializePhotoStorage = async (): Promise<void> => {
  if (!photoDirectory.exists) {
    photoDirectory.create({ intermediates: true, idempotent: true });
  }
};

export const savePhoto = async (
  temporaryUri: string
): Promise<Photo> => {
  await initializePhotoStorage();

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const destination = new File(photoDirectory, `photo-${id}.jpg`);
  await new File(temporaryUri).copy(destination);

  return {
    id,
    uri: destination.uri,
    date: new Date().toISOString(),
  };
};

export const listPhotos = async (): Promise<Photo[]> => {
  await initializePhotoStorage();

  return photoDirectory
    .list()
    .filter((entry): entry is File => entry instanceof File)
    .filter((file) => /\.jpe?g$/i.test(file.name))
    .map((file) => ({
      id: file.name.replace(/\.jpe?g$/i, ""),
      uri: file.uri,
      date: new Date(file.modificationTime ?? Date.now()).toISOString(),
    }))
    .sort((first, second) => second.date.localeCompare(first.date));
};

export const deletePhoto = async (photo: Photo): Promise<void> => {
  new File(photo.uri).delete();
};
