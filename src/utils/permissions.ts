import { Alert, Linking, PermissionsAndroid, Platform } from 'react-native';

function showPermissionDeniedAlert(
  title: string,
  message: string,
  openSettingsOption: boolean,
) {
  if (openSettingsOption) {
    Alert.alert(title, message, [
      { text: 'İptal', style: 'cancel' },
      { text: 'Ayarları Aç', onPress: () => Linking.openSettings() },
    ]);
    return;
  }
  Alert.alert(title, message);
}

export async function requestCameraPermission(): Promise<boolean> {
  if (Platform.OS !== 'android') {
    return true;
  }

  const result = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    {
      title: 'Kamera İzni',
      message: 'Profil fotoğrafı çekebilmek için kamera iznine ihtiyaç vardır.',
      buttonPositive: 'İzin Ver',
      buttonNegative: 'Reddet',
    },
  );

  if (result === PermissionsAndroid.RESULTS.GRANTED) {
    return true;
  }

  if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
    showPermissionDeniedAlert(
      'Kamera İzni Kapalı',
      'Kamera izni kalıcı olarak reddedildi. Fotoğraf çekmek için uygulama ayarlarından izin verebilirsiniz.',
      true,
    );
    return false;
  }

  showPermissionDeniedAlert(
    'Kamera İzni Reddedildi',
    'Kamera izni verilmediği için fotoğraf çekilemedi.',
    false,
  );
  return false;
}

export async function requestGalleryPermission(): Promise<boolean> {
  if (Platform.OS !== 'android') {
    return true;
  }

  const permission =
    Number(Platform.Version) >= 33
      ? PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
      : PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE;

  const result = await PermissionsAndroid.request(permission, {
    title: 'Galeri İzni',
    message: 'Galeriden profil fotoğrafı seçebilmek için depolama iznine ihtiyaç vardır.',
    buttonPositive: 'İzin Ver',
    buttonNegative: 'Reddet',
  });

  if (result === PermissionsAndroid.RESULTS.GRANTED) {
    return true;
  }

  if (result === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
    showPermissionDeniedAlert(
      'Galeri İzni Kapalı',
      'Galeri izni kalıcı olarak reddedildi. Fotoğraf seçmek için uygulama ayarlarından izin verebilirsiniz.',
      true,
    );
    return false;
  }

  showPermissionDeniedAlert(
    'Galeri İzni Reddedildi',
    'Galeri izni verilmediği için fotoğraf seçilemedi.',
    false,
  );
  return false;
}
