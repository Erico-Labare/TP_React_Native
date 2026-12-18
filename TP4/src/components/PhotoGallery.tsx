import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import type { Photo } from "../types/index";

interface PhotoGalleryProps {
  photos: Photo[];
  onDeletePhoto: (photo: Photo) => void;
}

const PhotoGallery = ({ photos, onDeletePhoto }: PhotoGalleryProps) => (
  <View style={styles.section}>
    <View style={styles.heading}>
      <Text style={styles.title}>Dernières photos</Text>
      <Text style={styles.count}>{photos.length.toString().padStart(2, "0")}</Text>
    </View>
    {photos.length === 0 ? (
      <View style={styles.empty}>
        <Text style={styles.emptyIcon}>▧</Text>
        <Text style={styles.emptyText}>Vos photos apparaîtront ici</Text>
      </View>
    ) : (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.gallery}>
        {photos.map((photo) => (
          <Pressable
            key={photo.id}
            accessibilityRole="button"
            accessibilityLabel="Maintenir appuyé pour supprimer cette photo"
            onLongPress={() => onDeletePhoto(photo)}
            delayLongPress={450}
            style={({ pressed }) => [styles.photoFrame, pressed && styles.pressed]}
          >
            <Image source={{ uri: photo.uri }} style={styles.photo} />
          </Pressable>
        ))}
      </ScrollView>
    )}
    {photos.length > 0 && <Text style={styles.hint}>Maintenez une miniature pour la supprimer</Text>}
  </View>
);

const styles = StyleSheet.create({
  section: { paddingTop: 10, paddingBottom: 18 },
  heading: {
    marginHorizontal: 20,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  title: { color: "#F5F5F6", fontSize: 16, fontWeight: "700" },
  count: { color: "#777983", fontSize: 12 },
  gallery: { paddingHorizontal: 18, gap: 10 },
  photoFrame: { width: 92, height: 92, borderRadius: 14, overflow: "hidden", backgroundColor: "#28292E" },
  photo: { width: "100%", height: "100%" },
  empty: {
    height: 82,
    marginHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2D2E34",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyIcon: { color: "#777983", fontSize: 23, marginBottom: 4 },
  emptyText: { color: "#92939C", fontSize: 12 },
  hint: { marginHorizontal: 20, marginTop: 8, color: "#777983", fontSize: 10 },
  pressed: { opacity: 0.7 },
});

export default PhotoGallery;