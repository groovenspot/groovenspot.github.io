import SwiftUI
import Capacitor

// 왼쪽 가장자리 밀기로 뒤로가기(네이버·카카오 로그인 화면에서 빠져나올 수 있게)
final class LoungeBridgeViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        webView?.allowsBackForwardNavigationGestures = true
        // 카카오 네이티브 로그인 플러그인(웹: window.Capacitor.Plugins.KakaoLogin) — KakaoLogin.swift
        bridge?.registerPluginInstance(KakaoLoginPlugin())
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        LoungeBridgeViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}
