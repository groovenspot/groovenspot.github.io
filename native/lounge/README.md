# GROOVE LOUNGE 앱 (Capacitor)

라운지 웹(`https://그루브.site/lounge/`)을 그대로 띄우는 네이티브 껍데기. 화면 수정은 웹 배포만 하면 앱에도 바로 반영됨 — 앱 재심사는 네이티브 설정·플러그인이 바뀔 때만.

- 앱 ID: `com.groovenspot.lounge` (iOS 번들 = Android 패키지), 팀 `3R87772AM7`
- Capacitor 9 / iOS 16+ (CocoaPods — ML Kit 바코드가 SPM 미지원) / Android minSdk 26, target·compile 37
- 플러그인(웹에서 `window.Capacitor.Plugins.<이름>`): PushNotifications, Share, Haptics, App, SplashScreen, BarcodeScanner
- User-Agent 끝 ` GrooveLoungeApp/1.0`, 연결 실패 시 `www/index.html`(다시 시도)
- 버전: 1.0.0 (빌드 1) — 올릴 때마다 빌드 번호 +1 (iOS: Xcode General > Build, Android: `app/build.gradle` versionCode)

## 준비 (맥미니, 처음 한 번)
```
brew install node cocoapods     # Node 24 이상 필요
cd native/lounge && npm ci
npx cap sync ios                # pod install 포함
```

## iOS → App Store Connect
1. `npx cap open ios` (= `ios/App/App.xcworkspace` 열기 — .xcodeproj 말고 workspace)
2. App 타깃 > Signing & Capabilities: Team `3R87772AM7`, Automatically manage signing 체크. Push Notifications · Associated Domains(`applinks:xn--2i0bl1s25d.site`) 이미 들어 있음.
3. 상단 기기 선택을 **Any iOS Device (arm64)** → Product > **Archive**
4. Organizer > Distribute App > **App Store Connect** > Upload
5. App Store Connect에서 빌드 선택 → 심사 정보(데모 계정·영어 노트) → 심사 제출(수동 출시)

카카오 네이티브 로그인(iOS, 2026-12-03): 앱 안 '카카오 로그인'이 카카오톡 간편로그인(없으면 카카오계정)으로 — `ios/App/App/KakaoLogin.swift`(웹에서 `Plugins.KakaoLogin`), Pod `KakaoSDKAuth`·`KakaoSDKUser`.
- **TODO 네이티브 앱 키**: `project.pbxproj` 빌드 설정 `KAKAO_NATIVE_APP_KEY`(Debug·Release 둘 다)에 카카오 개발자 콘솔 [앱 키 > 네이티브 앱 키] 입력. 비어 있으면 SDK 가 꺼지고 지금처럼 웹뷰 카카오 화면으로 로그인. URL scheme `kakao{키}` 는 Info.plist 가 같은 값으로 만든다.
- 카카오 개발자 콘솔 [플랫폼 > iOS]: 번들 ID `com.groovenspot.lounge` 등록(+ 카카오톡 간편로그인 허용). 서버는 `KAKAO_APP_ID`(lounge/wrangler.jsonc)로 토큰의 앱을 확인.

푸시: Apple Developer > Keys 에서 APNs 키(.p8) 발급 → 서버 비밀값 APNS_KEY_P8 / APNS_KEY_ID / APNS_TEAM_ID / APNS_TOPIC=com.groovenspot.lounge.

## Android
```
npm run android:debug           # app/build/outputs/apk/debug/app-debug.apk
```
출시용(AAB):
1. 업로드 키 만들기(한 번, 저장소 밖에 보관):
   `keytool -genkeypair -v -keystore groove-upload.jks -alias groove -keyalg RSA -keysize 2048 -validity 10000`
2. `android/keystore.properties` (커밋 금지):
   ```
   storeFile=/절대경로/groove-upload.jks
   storePassword=...
   keyAlias=groove
   keyPassword=...
   ```
3. `npm run android:release` → `android/app/build/outputs/bundle/release/app-release.aab` 를 Play Console 에 업로드
4. Play Console > 앱 무결성 > **앱 서명 키 SHA-256** 을 `/.well-known/assetlinks.json` 에 넣어 배포(App Links 확인용)

푸시(FCM): Firebase 에 Android 앱(`com.groovenspot.lounge`) 추가 → `google-services.json` 을 `android/app/` 에 두면 자동 활성. 파일이 없으면 Android 에서 PushNotifications 플러그인이 빠진 채 빌드됨(앱이 죽지 않게).

## 아이콘·스플래시
원본은 `assets/`(icon-only 1024 검은 배경, icon-foreground/background, splash). 바꾼 뒤 `npm run assets`.
