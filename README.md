# SporTakip – Antrenman Programı ve Egzersiz Takip Uygulaması

**Ders:** BGP 201 Mobil Programlama (Dönem Projesi)  
**Kategori:** Sağlık ve Spor  
**Teknoloji:** Bare React Native CLI + TypeScript + Firebase (Authentication & Firestore)  
**Depo:** `BGP201-250408410-250408027-SporTakip`

## Öğrenci Bilgileri

| Öğrenci No | Ad Soyad           | GitHub Hesabı |
| :--- |:-------------------| :--- |
| 250408410 | Aziz Arda Yurdagül | `@azizardayurdagull-71` |
| 250408027 | Arda Çetince       | `@ardacetince-277` |

## Uygulamanın Amacı

**SporTakip**, kullanıcıların kendi kişisel antrenman programlarını gün bazlı olarak oluşturabilmesini, düzenleyebilmesini ve takip edebilmesini sağlayan bir mobil uygulamadır. Kullanıcılar harici egzersiz rehberi API'si üzerinden kas grubu ve ekipman bilgisine göre hareket arayabilir, bu hareketleri set ve tekrar sayılarıyla doğrudan antrenman programlarına ekleyebilir ve tüm verilerini Firebase bulut veritabanında güvenle saklayabilir.

## Özellik Listesi

- **Kimlik Doğrulama (Firebase Authentication):** E-posta ve şifre ile kayıt olma, giriş yapma, oturum durumunu izleme ve güvenli çıkış.
- **Bulut Program Yönetimi (Cloud Firestore CRUD):** Kullanıcıya özel antrenman programı oluşturma, listeleme, düzenleme, mevcut programa hareket ekleme ve silme.
- **Harici Egzersiz Rehberi (REST API):** `wger.de` Workout Manager API üzerinden asenkron egzersiz verisi çekme, yükleniyor/hata/tekrar dene durumları ve aşağı çekerek yenileme (pull-to-refresh).
- **Dinamik Listeleme, Arama ve Filtreleme:** `FlatList` ile egzersiz ve program listeleme, metin tabanlı arama, kas grubu kategori filtreleme ve boş liste durumları.
- **Form Doğrulama ve Klavye Yönetimi:** Giriş, kayıt, program ve hareket formlarında doğrulama kuralları, hatalı girişte açıklayıcı uyarı mesajları ve alanlar arası odak geçişi.
- **Navigasyon ve State Yönetimi:** React Navigation (Stack + Bottom Tab) yapısı ve React Context API (`AuthContext`, `ProgramContext`) ile ekranlar arası veri paylaşımı.
- **Vücut Kitle İndeksi (VKİ) ve Karanlık Tema (Grup Ek Özellikleri):** Ana sayfadan erişilebilen VKİ hesaplayıcı (boy/kilo doğrulaması, VKİ puanı, kategori analizi, ideal kilo aralığı ve referans tablosu) ile sistem temasını destekleyen, ana sayfa ve profil ekranından tek dokunuşla değiştirilebilen açık/karanlık tema (`ThemeContext`).
- **Profil Fotoğrafı – Kamera & Galeri ve İzin Yönetimi (Hafta 13 Bonus):** `react-native-image-picker` ile kamera veya galeriden profil fotoğrafı ekleme/değiştirme/kaldırma, çalışma zamanı izin isteme ve izin reddi yönetimi, Firestore profil kaydı.
- **Ekranlar (8 Ekran):**
  1. `LoginScreen` – Giriş ekranı
  2. `RegisterScreen` – Kayıt ekranı
  3. `HomeScreen` – Özet bilgi, hızlı erişim menüsü ve VKİ paneli girişi
  4. `ProgramsScreen` – Kayıtlı antrenman programları listesi
  5. `CreateProgramScreen` – Program oluşturma / düzenleme formu
  6. `ExercisesScreen` – Harici API egzersiz rehberi, arama ve filtreleme
  7. `ProfileScreen` – Profil fotoğrafı, hesap bilgileri, istatistik ve çıkış
  8. `BmiScreen` – Vücut Kitle İndeksi (VKİ) hesaplama ve analiz ekranı

## Grup Görev Dağılımı

> Her grup üyesi zorunlu özelliklerden en az ikisinden sorumludur.

| Grup Üyesi | Sorumlu Olduğu Alanlar |
| :--- | :--- |
| **Aziz Arda Yurdagül (`250408410`)** | Proje kurulumu, Stack + Bottom Tab navigasyon (`AppNavigator`, `TabNavigator`, `navigation/types.ts`), Firebase Authentication ve Firestore program CRUD (`firebase.ts`, `AuthContext`, `ProgramContext`, `programService.ts`), harici REST API servisi (`api.ts`), **Vücut Kitle İndeksi (VKİ)** ekranı (`BmiScreen`, `BmiResultSection`, `bmi.ts`), `LoginScreen`, `RegisterScreen`, `HomeScreen`, `HomeSummaryCard`, `ProgramsScreen`, `README.md` dokümantasyonu ve Release APK derlemesi. |
| **Arda Çetince (`250408027`)** | Ortak tema ve **Karanlık Tema** (`theme.ts`, `ThemeContext`, `AppIcon`), form doğrulama (`validation.ts`) ve program oluşturma/düzenleme (`CreateProgramScreen`, `ExerciseAddForm`, `ProgramExerciseList`), dinamik `FlatList`, arama ve kategori filtreleme (`ExercisesScreen`, `ExerciseCard`, `AddToProgramModal`, `ExercisePickerModal`), profil fotoğrafı kamera/galeri ve izin yönetimi (`ProfileScreen`, `ProfilePhotoPicker`, `permissions.ts`, `profileService.ts`) ile ekran görüntüleri ve demo videosu. |

## Kullanılan Kütüphaneler ve API'ler

### Kütüphaneler
- **React Native** `0.88.1` & **React** `19.3.0`
- **TypeScript** `6.0.3`
- **@react-navigation/native** `^7.5.2`, **@react-navigation/native-stack** `^7.21.1`, **@react-navigation/bottom-tabs** `^7.22.0`
- **react-native-screens** `^4.30.1`, **react-native-safe-area-context** `^5.11.1`
- **firebase** `^13.4.0` (Firebase Auth & Cloud Firestore JS SDK)
- **react-native-config** `^1.7.2` (`.env` ortam değişkenleri)
- **react-native-image-picker** `^8.3.0` (Kamera ve galeri erişimi)

### Harici API
- **wger Workout Manager REST API:** `https://wger.de/api/v2/exerciseinfo/?limit=40` (egzersiz adı, kas grubu, ekipman ve açıklama bilgileri)

## Klasör Yapısı

```text
BGP201-250408410-250408027-SporTakip/
├── App.tsx
├── package.json
├── tsconfig.json
├── .env.example
├── .gitignore
├── README.md
├── android/
├── ios/
├── assets/
│   └── logo.png
├── docs/
│   ├── create-program.png
│   ├── demo.mp4
│   ├── exercises-dark.jpeg
│   ├── exercises.png
│   ├── home-dark.jpeg
│   ├── home.png
│   ├── login.png
│   ├── profile-dark.jpeg
│   ├── profile.png
│   ├── programs-dark.jpeg
│   ├── programs.png
│   ├── vki-dark.jpeg
│   └── vki.jpeg
└── src/
    ├── components/
    │   ├── AddToProgramModal.tsx
    │   ├── AppIcon.tsx
    │   ├── BmiResultSection.tsx
    │   ├── ExerciseAddForm.tsx
    │   ├── ExerciseCard.tsx
    │   ├── ExercisePickerModal.tsx
    │   ├── HomeSummaryCard.tsx
    │   ├── ProfilePhotoPicker.tsx
    │   └── ProgramExerciseList.tsx
    ├── constants/
    │   └── theme.ts
    ├── context/
    │   ├── AuthContext.tsx
    │   ├── ProgramContext.tsx
    │   └── ThemeContext.tsx
    ├── navigation/
    │   ├── AppNavigator.tsx
    │   ├── TabNavigator.tsx
    │   └── types.ts
    ├── screens/
    │   ├── BmiScreen.tsx
    │   ├── CreateProgramScreen.tsx
    │   ├── ExercisesScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── LoginScreen.tsx
    │   ├── ProfileScreen.tsx
    │   ├── ProgramsScreen.tsx
    │   └── RegisterScreen.tsx
    ├── services/
    │   ├── api.ts
    │   ├── firebase.ts
    │   ├── profileService.ts
    │   └── programService.ts
    ├── types/
    │   └── index.ts
    └── utils/
        ├── bmi.ts
        ├── permissions.ts
        └── validation.ts
```

## Kurulum ve Çalıştırma Adımları

### Gereksinimler
- Node.js `>= 22.11.0`
- JDK 17 ve Android Studio / Android SDK (Android emülatör veya fiziksel cihaz)

### Adımlar

1. **Depoyu klonlayın ve bağımlılıkları kurun:**
   ```bash
   git clone https://github.com/azizardayurdagull-71/BGP201-250408410-250408027-SporTakip.git
   cd BGP201-250408410-250408027-SporTakip
   npm install
   ```

2. **Ortam değişkenlerini ayarlayın:**  
   Proje kök dizininde `.env.example` dosyasını `.env` olarak kopyalayıp kendi Firebase proje bilgilerinizi girin (`.env` ve `android/app/google-services.json` güvenlik nedeniyle depoya eklenmemiştir):
   ```env
   FIREBASE_API_KEY=...
   FIREBASE_AUTH_DOMAIN=...
   FIREBASE_PROJECT_ID=...
   FIREBASE_STORAGE_BUCKET=...
   FIREBASE_MESSAGING_SENDER_ID=...
   FIREBASE_APP_ID=...
   ```
   Ayrıca Android derlemesi için Firebase Console'dan indirilen `google-services.json` dosyasını `android/app/google-services.json` konumuna yerleştirin.

3. **TypeScript ve Lint doğrulaması (isteğe bağlı):**
   ```bash
   npx tsc --noEmit
   npm run lint
   ```

4. **Uygulamayı Android üzerinde çalıştırın:**
   ```bash
   npx react-native run-android
   ```

## Ekran Görüntüleri

| Giriş Ekranı | Ana Sayfa | Programlar |
| :---: | :---: | :---: |
| ![Giriş Ekranı](docs/login.png) | ![Ana Sayfa](docs/home.png) | ![Programlar](docs/programs.png) |

| Program Oluştur | Hareket Rehberi (API) | Profil | VKİ |
| :---: | :---: | :---: | :---: |
| ![Program Oluştur](docs/create-program.png) | ![Hareket Rehberi](docs/exercises.png) | ![Profil](docs/profile.png) | ![VKİ](docs/vki.jpeg) |

## Karanlık Mod Ekran Görüntüleri

| Ana Sayfa | Programlar | Hareketler | Profil | VKİ |
| :---: | :---: | :---: | :---: | :---: |
| ![Ana Sayfa](docs/home-dark.jpeg) | ![Programlar](docs/programs-dark.jpeg) | ![Hareketler](docs/exercises-dark.jpeg) | ![Profil](docs/profile-dark.jpeg) | ![VKİ](docs/vki-dark.jpeg) |


## Demo Videosu

- Uygulama akışını gösteren demo videosu depoya eklendi: [Demo Videosu (`docs/demo.mp4`)](docs/demo.mp4)

## Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirme sürecinde hata ayıklama, arayüz düzenlemeleri ve dokümantasyon için yardımcı araç olarak **Antigravity** kullanılmıştır. Tüm kodlar grup üyeleri tarafından incelenip test edilmiştir.
