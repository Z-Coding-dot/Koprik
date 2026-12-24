import { isRunningInExpoGo } from 'expo';
import { File, Paths } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import type { ImagePickerAsset } from 'expo-image-picker';
import { Platform } from 'react-native';
import type { Crop } from '../components/PhotoCrop';

// The picker and encoders return cache files. Published items must survive cache eviction.
async function keep(uri: string, fallback: string) {
  if (Platform.OS === 'web') return uri;
  const source = new File(uri);
  const target = new File(
    Paths.document,
    'silm-' +
      Date.now() +
      '-' +
      Math.random().toString(36).slice(2) +
      (source.extension || fallback),
  );
  await source.copy(target);
  return target.uri;
}

export async function preparePhoto(asset: ImagePickerAsset, crop?: Crop) {
  const context = ImageManipulator.manipulate(asset.uri);
  try {
    if (crop) context.crop(crop);
    const image = await context.renderAsync();
    try {
      const result = await image.saveAsync({
        format: SaveFormat.WEBP,
        compress: 0.94,
        base64: Platform.OS === 'web',
      });
      if (Platform.OS === 'web' && result.base64) {
        URL.revokeObjectURL(result.uri);
        return 'data:image/webp;base64,' + result.base64;
      }
      const full = !crop || (crop.width === asset.width && crop.height === asset.height);
      if (
        Platform.OS !== 'web' &&
        full &&
        asset.fileSize &&
        new File(result.uri).size >= asset.fileSize
      ) {
        return keep(asset.uri, '.jpg');
      }
      return keep(result.uri, '.webp');
    } finally {
      image.release();
    }
  } finally {
    context.release();
  }
}

export async function prepareReel(asset: ImagePickerAsset) {
  let uri = asset.uri;
  if (Platform.OS !== 'web' && !isRunningInExpoGo()) {
    try {
      const bytes = asset.fileSize || new File(uri).size;
      if (bytes > 4 * 1024 * 1024 && asset.duration && asset.width && asset.height) {
        const { Video } = await import('react-native-compressor');
        const output = await Video.compress(uri, {
          compressionMethod: 'manual',
          maxSize: Math.max(asset.width, asset.height),
          bitrate: Math.round(((bytes * 8000) / asset.duration) * 0.8),
          preserveMetadata: false,
        });
        const file = new File(output);
        if (file.exists && file.size > 0 && file.size < bytes) uri = output;
      }
    } catch {
      // Unsupported codecs and devices can still publish the original recording.
      console.warn('Video optimization unavailable. Keeping the original recording.');
    }
  }
  return keep(uri, '.mp4');
}
