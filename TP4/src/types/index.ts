import type { CameraType } from "expo-camera";

export interface Photo {
  id: string;
  uri: string;
  date: string;
}

export interface AppSettings {
  facing: CameraType;
}
