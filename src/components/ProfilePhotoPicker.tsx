import React, { useMemo } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
  CameraOptions,
  ImageLibraryOptions,
} from 'react-native-image-picker';
import { FONT_SIZES, RADIUS, SPACING, ThemeColors } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';
import {
  requestCameraPermission,
  requestGalleryPermission,
} from '../utils/permissions';

interface ProfilePhotoPickerProps {
  photoUri: string | null;
  initials: string;
  loading: boolean;
  onPhotoSelected: (photoDataUrl: string) => void;
  onPhotoRemoved: () => void;
}

const PICKER_OPTIONS: CameraOptions & ImageLibraryOptions = {
  mediaType: 'photo',
  maxWidth: 320,
  maxHeight: 320,
  quality: 0.6,
  includeBase64: true,
};

export default function ProfilePhotoPicker({
  photoUri,
  initials,
  loading,
  onPhotoSelected,
  onPhotoRemoved,
}: ProfilePhotoPickerProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const handlePickerResponse = (response: ImagePickerResponse) => {
    if (response.didCancel) {
      return;
    }
    if (response.errorCode) {
      Alert.alert(
        'Fotoğraf Alınamadı',
        response.errorMessage ?? 'Kamera veya galeri açılırken bir hata oluştu.',
      );
      return;
    }

    const asset = response.assets?.[0];
    if (!asset) {
      return;
    }

    if (asset.base64) {
      const mimeType = asset.type ?? 'image/jpeg';
      onPhotoSelected(`data:${mimeType};base64,${asset.base64}`);
      return;
    }

    if (asset.uri) {
      onPhotoSelected(asset.uri);
    }
  };

  const handleOpenCamera = async () => {
    const granted = await requestCameraPermission();
    if (!granted) {
      return;
    }
    const response = await launchCamera(PICKER_OPTIONS);
    handlePickerResponse(response);
  };

  const handleOpenGallery = async () => {
    const granted = await requestGalleryPermission();
    if (!granted) {
      return;
    }
    const response = await launchImageLibrary(PICKER_OPTIONS);
    handlePickerResponse(response);
  };

  const handlePressPhoto = () => {
    const buttons = [
      { text: 'Kamera ile Çek', onPress: handleOpenCamera },
      { text: 'Galeriden Seç', onPress: handleOpenGallery },
      ...(photoUri
        ? [
            {
              text: 'Fotoğrafı Kaldır',
              style: 'destructive' as const,
              onPress: onPhotoRemoved,
            },
          ]
        : []),
      { text: 'İptal', style: 'cancel' as const },
    ];

    Alert.alert('Profil Fotoğrafı', 'Fotoğraf kaynağını seçin:', buttons);
  };

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={styles.avatarContainer}
        onPress={handlePressPhoto}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.avatarImage} />
        ) : (
          <Text style={styles.initialsText}>{initials}</Text>
        )}
      </Pressable>

      <Pressable
        style={styles.actionButton}
        onPress={handlePressPhoto}
        disabled={loading}
      >
        <Text style={styles.actionText}>
          {photoUri ? 'Fotoğrafı Değiştir' : 'Profil Fotoğrafı Ekle'}
        </Text>
      </Pressable>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrapper: {
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    avatarContainer: {
      width: 104,
      height: 104,
      borderRadius: 52,
      backgroundColor: colors.primarySoft,
      borderWidth: 2,
      borderColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    avatarImage: {
      width: '100%',
      height: '100%',
    },
    initialsText: {
      fontSize: FONT_SIZES.title,
      fontWeight: '800',
      color: colors.primary,
    },
    actionButton: {
      marginTop: SPACING.sm,
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: RADIUS.pill,
      backgroundColor: colors.primarySoft,
    },
    actionText: {
      color: colors.primary,
      fontSize: FONT_SIZES.xs,
      fontWeight: '700',
    },
  });
}
