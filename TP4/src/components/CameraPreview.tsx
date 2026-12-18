import type { RefObject } from "react";

import {
  CameraView,
  type CameraType,
  type FlashMode,
} from "expo-camera";

interface CameraPreviewProps {
  cameraRef: RefObject<CameraView | null>;
  facing: CameraType;
  flash: FlashMode;
  torchEnabled: boolean;
  onCameraReady: () => void;
  onMountError: (message: string) => void;
}

const CameraPreview = ({
  cameraRef,
  facing,
  flash,
  torchEnabled,
  onCameraReady,
  onMountError,
}: CameraPreviewProps) => (
  <CameraView
    ref={cameraRef}
    style={{ flex: 1 }}
    facing={facing}
    flash={flash}
    enableTorch={torchEnabled}
    onCameraReady={onCameraReady}
    onMountError={({ message }) => onMountError(message)}
  />
);

export default CameraPreview;