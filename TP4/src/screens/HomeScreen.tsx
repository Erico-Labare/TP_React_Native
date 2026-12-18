import { useCallback, useEffect, useState } from "react";

import { SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import BatteryIndicator from "../components/BatteryIndicator";
import CameraControls from "../components/CameraControls";
import CameraPreview from "../components/CameraPreview";
import PermissionScreen from "../components/PermissionScreen";
import PhotoGallery from "../components/PhotoGallery";
import { useBattery } from "../hooks/useBattery";
import { useCamera } from "../hooks/useCamera";
import { useSettings } from "../hooks/useSettings";
import { deletePhoto, listPhotos } from "../services/photoStorage";
import type { Photo } from "../types/index";

const HomeScreen = () => {
  const { settings, loaded: settingsLoaded, changeFacing } = useSettings();
  const battery = useBattery();
  const camera = useCamera({
    facing: settings.facing,
    onFacingChange: changeFacing,
    quality: battery.photoQuality,
    flash: battery.flashMode,
  });
  const modeEco = battery.modeEco;
  const prete = camera.cameraReady;
  const torchDisabled = modeEco || !prete;
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [galleryLoaded, setGalleryLoaded] = useState(false);

  useEffect(() => {
    if (modeEco) camera.disableTorch();
  }, [camera.disableTorch, modeEco]);

  useEffect(() => {
    let active = true;
    const loadGallery = async () => {
      try {
        const storedPhotos = await listPhotos();
        if (active) setPhotos(storedPhotos);
      } catch (error) {
        console.error("Erreur de lecture de la galerie :", error);
        Alert.alert("Galerie", "Les photos enregistrées n’ont pas pu être chargées.");
      } finally {
        if (active) setGalleryLoaded(true);
      }
    };

    void loadGallery();
    return () => {
      active = false;
    };
  }, []);

  const handleTakePhoto = useCallback(async () => {
    const photo = await camera.takePhoto();
    if (photo) setPhotos((currentPhotos) => [photo, ...currentPhotos]);
  }, [camera.takePhoto]);

  const handleDeletePhoto = useCallback((photo: Photo) => {
    Alert.alert("Supprimer cette photo ?", "Cette action est définitive.", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: () => {
          void (async () => {
            try {
              await deletePhoto(photo);
              setPhotos((currentPhotos) => currentPhotos.filter((item) => item.id !== photo.id));
            } catch (error) {
              console.error("Erreur de suppression de la photo :", error);
              Alert.alert("Suppression impossible", "La photo n’a pas pu être supprimée.");
            }
          })();
        },
      },
    ]);
  }, []);

  const handleOpenSettings = useCallback(() => {
    void Linking.openSettings().catch((error: unknown) => {
      console.error("Impossible d’ouvrir les réglages :", error);
      Alert.alert("Réglages indisponibles", "Ouvrez les réglages du téléphone manuellement.");
    });
  }, []);

  if (!settingsLoaded || !galleryLoaded || camera.permission === null) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator color="#7EE0B3" size="large" />
        <Text style={styles.loadingText}>Préparation de PhotoLab…</Text>
      </SafeAreaView>
    );
  }

  if (!camera.permission.granted) {
    return (
      <SafeAreaView style={styles.root}>
        <PermissionScreen
          canAskAgain={camera.permission.canAskAgain}
          onRequestPermission={() => void camera.requestPermission()}
          onOpenSettings={handleOpenSettings}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>STUDIO MOBILE</Text>
          <Text style={styles.title}>PhotoLab<Text style={styles.titleDot}>.</Text></Text>
        </View>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LOCAL</Text>
        </View>
      </View>

      <BatteryIndicator
        percentage={battery.batteryLevel === null ? null : Math.round(battery.batteryLevel * 100)}
        charging={battery.chargingStatusKnown ? battery.enCharge : null}
        ecoMode={battery.modeEco}
      />

      <View style={styles.cameraFrame}>
        <CameraPreview
          cameraRef={camera.cameraRef}
          facing={camera.facing}
          flash={camera.flash}
          torchEnabled={camera.torchEnabled && !torchDisabled}
          onCameraReady={() => camera.setCameraReady(true)}
          onMountError={(message) => {
            camera.setCameraReady(false);
            Alert.alert("Caméra indisponible", message);
          }}
        />
        {!camera.cameraReady && (
          <View pointerEvents="none" style={styles.cameraLoading}>
            <ActivityIndicator color="#F8F8F9" />
            <Text style={styles.cameraLoadingText}>Connexion à la caméra…</Text>
          </View>
        )}
        {battery.modeEco && (
          <View pointerEvents="none" style={styles.ecoBadge}>
            <Text style={styles.ecoBadgeText}>ÉCONOMIE D’ÉNERGIE</Text>
          </View>
        )}
      </View>

      <CameraControls
        facing={camera.facing}
        ready={camera.cameraReady}
        capturing={camera.capturing}
        torchEnabled={camera.torchEnabled && !torchDisabled}
        onToggleTorch={() => {
          if (!torchDisabled && camera.permission?.granted) camera.toggleTorch();
        }}
        disabled={torchDisabled || !camera.permission?.granted}
        onToggleCamera={camera.toggleFacing}
        onTakePhoto={() => void handleTakePhoto()}
      />

      <ScrollView style={styles.galleryScroll} contentContainerStyle={styles.galleryContent}>
        <PhotoGallery photos={photos} onDeletePhoto={handleDeletePhoto} />
      </ScrollView>
      <Text style={styles.footer}>Vos images restent sur cet appareil.</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#101114" },
  loading: { flex: 1, backgroundColor: "#101114", alignItems: "center", justifyContent: "center", gap: 14 },
  loadingText: { color: "#A5A6AE", fontSize: 13 },
  header: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 2, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  eyebrow: { color: "#8E9099", fontSize: 9, letterSpacing: 3, fontWeight: "700" },
  title: { color: "#F8F8F9", fontSize: 26, fontWeight: "800", letterSpacing: -1 },
  titleDot: { color: "#7EE0B3" },
  liveBadge: { flexDirection: "row", alignItems: "center", gap: 7, borderRadius: 20, paddingHorizontal: 11, paddingVertical: 7, backgroundColor: "#1B1C21" },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#7EE0B3" },
  liveText: { color: "#C2C3C9", fontSize: 9, letterSpacing: 1.5, fontWeight: "700" },
  cameraFrame: { flex: 1, minHeight: 230, marginHorizontal: 12, borderRadius: 22, overflow: "hidden", backgroundColor: "#202126" },
  cameraLoading: { ...StyleSheet.absoluteFill, alignItems: "center", justifyContent: "center", gap: 12, backgroundColor: "#202126" },
  cameraLoadingText: { color: "#B6B7BE", fontSize: 12 },
  ecoBadge: { position: "absolute", top: 14, left: 14, borderRadius: 10, paddingHorizontal: 10, paddingVertical: 7, backgroundColor: "rgba(16,17,20,0.78)" },
  ecoBadgeText: { color: "#F5C96B", fontSize: 9, letterSpacing: 1, fontWeight: "800" },
  galleryScroll: { flexGrow: 0, maxHeight: 175 },
  galleryContent: { flexGrow: 1 },
  footer: { color: "#777983", fontSize: 10, textAlign: "center", paddingBottom: 8 },
});

export default HomeScreen;