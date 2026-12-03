import Foundation
import Capacitor
import KakaoSDKCommon
import KakaoSDKAuth
import KakaoSDKUser

// 카카오 네이티브 로그인 (2026-12-03)
// 앱 웹뷰에는 카카오 로그인 쿠키가 없어서 kauth.kakao.com 아이디/비밀번호 화면이 뜬다 →
// 카카오 SDK 로 카카오톡 간편로그인(설치돼 있으면), 아니면 카카오계정 로그인(ASWebAuthenticationSession, 사파리 쿠키 공유).
// 받은 access token 은 웹(screens/l26_kakao.js)이 서버 l26_kakao_native 로 보내고, 서버가 우리 앱 토큰인지 확인한다.
//
// TODO 네이티브 앱 키(공개값, 아직 모름): Info.plist KAKAO_NATIVE_APP_KEY ← 빌드 설정 KAKAO_NATIVE_APP_KEY (project.pbxproj).
// 비어 있으면 SDK 를 켜지 않고 isAvailable=false → 웹은 지금 방식(웹뷰 카카오 화면) 그대로 쓴다.
enum KakaoNative {
    private(set) static var ready = false

    static func setup() {
        let key = (Bundle.main.object(forInfoDictionaryKey: "KAKAO_NATIVE_APP_KEY") as? String)?
            .trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
        guard !key.isEmpty, !key.hasPrefix("$("), key.allSatisfy({ $0.isLetter || $0.isNumber }) else { return }
        KakaoSDK.initSDK(appKey: key)
        ready = true
    }

    // 카카오톡에서 돌아오는 kakao{앱키}://oauth URL 처리. 카카오 URL 이면 true.
    @discardableResult
    static func handle(_ url: URL) -> Bool {
        guard ready, AuthApi.isKakaoTalkLoginUrl(url) else { return false }
        return AuthController.handleOpenUrl(url: url)
    }
}

// 웹에서 window.Capacitor.Plugins.KakaoLogin — isAvailable(), login() → { accessToken }
@objc(KakaoLoginPlugin)
public class KakaoLoginPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "KakaoLoginPlugin"
    public let jsName = "KakaoLogin"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "login", returnType: CAPPluginReturnPromise)
    ]

    @objc func isAvailable(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            call.resolve([
                "available": KakaoNative.ready,
                "talk": KakaoNative.ready && UserApi.isKakaoTalkLoginAvailable()
            ])
        }
    }

    @objc func login(_ call: CAPPluginCall) {
        guard KakaoNative.ready else {
            call.reject("Kakao native login is not configured", "UNAVAILABLE")
            return
        }
        DispatchQueue.main.async {
            let done: (OAuthToken?, Error?) -> Void = { token, error in
                if let error = error {
                    call.reject("Kakao login failed", KakaoLoginPlugin.cancelled(error) ? "CANCELLED" : "FAILED")
                    return
                }
                guard let accessToken = token?.accessToken, !accessToken.isEmpty else {
                    call.reject("Kakao login failed", "FAILED")
                    return
                }
                // 토큰은 웹 → 서버 확인에만 쓴다(서버는 저장하지 않음)
                call.resolve(["accessToken": accessToken])
            }
            if UserApi.isKakaoTalkLoginAvailable() {
                UserApi.shared.loginWithKakaoTalk(completion: done)
            } else {
                UserApi.shared.loginWithKakaoAccount(prompts: nil, loginHint: nil, nonce: nil, completion: done)
            }
        }
    }

    private static func cancelled(_ error: Error) -> Bool {
        guard let sdk = error as? SdkError else { return false }
        switch sdk {
        case .ClientFailed(let reason, _):
            return reason == .Cancelled
        case .AuthFailed(let reason, _):
            return reason == .AccessDenied
        default:
            return false
        }
    }
}
