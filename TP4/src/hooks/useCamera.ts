import { useCallback, useEffect, useRef, useState } from "react";

import {
  CameraView,
  useCameraPermissions,
  type CameraType,
  type FlashMode,
} from "expo-camera";
import { Alert } from "react-native";

import { savePhoto } from "../services/photoStorage";
import type { Photo } from "../types/index";

interface UseCameraOptions {
  facing: CameraType;
  onFacingChange: (facing: CameraType) => Promise<void>;
  quality: number;
  flash: FlashMode;
}

export const useCamera = ({
  facing,
  onFacingChange,
  quality,
  flash,
}: UseCameraOptions) => {
  const cameraRef = useRef<CameraView | null>(null);
  const captureLock = useRef(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReadyState] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [torchEnabled, setTorchEnabled] = useState(false);

  const disableTorch = useCallback(() => setTorchEnabled(false), []);

  const setCameraReady = useCallback((ready: boolean) => {
    setCameraReadyState(ready);
    if (!ready) disableTorch();
  }, [disableTorch]);

  const toggleTorch = useCallback(() => {
    if (!cameraReady || !permission?.granted) return;
    setTorchEnabled((enabled) => !enabled);
  }, [cameraReady, permission?.granted]);

  useEffect(() => {
    if (!permission?.granted) {
      setCameraReady(false);
      disableTorch();
    }
  }, [disableTorch, permission?.granted, setCameraReady]);

  const toggleFacing = useCallback(() => {
    setCameraReady(false);
    void onFacingChange(facing === "back" ? "front" : "back");
  }, [facing, onFacingChange, setCameraReady]);

  const takePhoto = useCallback(async (): Promise<Photo | null> => {
    if (!cameraRef.current || !cameraReady || captureLock.current) return null;

    captureLock.current = true;
    setCapturing(true);
    try {
      const picture = await cameraRef.current.takePictureAsync({ quality });
      return await savePhoto(picture.uri);
    } catch (error) {
      console.error("Erreur de prise ou de sauvegarde de la photo :", error);
      const message =
        error instanceof Error ? error.message : "Une erreur inconnue est survenue.";
      Alert.alert("Photo impossible", `La photo n’a pas pu être enregistrée. ${message}`);
      return null;
    } finally {
      captureLock.current = false;
      setCapturing(false);
    }
  }, [cameraReady, quality]);

  return {
    cameraRef,
    permission,
    requestPermission,
    facing,
    flash,
    cameraReady,
    setCameraReady,
    torchEnabled,
    toggleTorch,
    disableTorch,
    capturing,
    toggleFacing,
    takePhoto,
  };
};