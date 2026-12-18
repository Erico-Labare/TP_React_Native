import { useCallback, useEffect, useState } from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CameraType } from "expo-camera";
import { Alert } from "react-native";

import type { AppSettings } from "../types/index";

const CAMERA_SETTING_KEY = "camera";

const DEFAULT_SETTINGS: AppSettings = {
  facing: "back",
};

const isCameraType = (value: string | null): value is CameraType =>
  value === "front" || value === "back";

export const useSettings = () => {
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const loadSettings = async () => {
      try {
        const savedFacing = await AsyncStorage.getItem(CAMERA_SETTING_KEY);
        if (active && isCameraType(savedFacing)) {
          setSettings({ facing: savedFacing });
        }
      } catch (error) {
        console.error("Erreur de chargement des réglages caméra :", error);
        Alert.alert("Réglages", "Le choix de la caméra n’a pas pu être chargé.");
      } finally {
        if (active) setLoaded(true);
      }
    };

    void loadSettings();
    return () => {
      active = false;
    };
  }, []);

  const changeFacing = useCallback(async (facing: CameraType) => {
    setSettings({ facing });
    try {
      await AsyncStorage.setItem(CAMERA_SETTING_KEY, facing);
    } catch (error) {
      console.error("Erreur de sauvegarde des réglages caméra :", error);
      Alert.alert("Réglages", "Le choix de la caméra n’a pas pu être enregistré.");
    }
  }, []);

  return {
    settings,
    loaded,
    changeFacing,
  };
};