import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';
import { IMAGE_QUALITY } from '@/config/constants';

interface PickedImage {
  uri: string;
  base64: string;
  mimeType: string;
}

export function useImagePicker() {
  const [image, setImage] = useState<PickedImage | null>(null);

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow access to your photo library.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: IMAGE_QUALITY,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImage({
        uri: asset.uri,
        base64: asset.base64 ?? '',
        mimeType: asset.mimeType ?? 'image/jpeg',
      });
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Please allow access to your camera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: IMAGE_QUALITY,
      base64: true,
    });

    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImage({
        uri: asset.uri,
        base64: asset.base64 ?? '',
        mimeType: asset.mimeType ?? 'image/jpeg',
      });
    }
  };

  const clearImage = () => setImage(null);

  return { image, pickFromGallery, takePhoto, clearImage };
}
