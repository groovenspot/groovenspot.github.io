import SwiftUI
import UIKit
import UserNotifications
import WebKit

@main
struct GrooveLoungeApp: App {
    var body: some Scene {
        WindowGroup { LoungeRootView() }
    }
}

struct LoungeRootView: View {
    @StateObject private var browser = LoungeBrowser()
    @State private var showReminder = false

    var body: some View {
        VStack(spacing: 0) {
            HStack {
                Text("GROOVE LOUNGE").font(.headline)
                    .accessibilityAddTraits(.isHeader)
                Spacer()
                Button {
                    browser.open("me")
                } label: {
                    Label("입장 QR", systemImage: "qrcode")
                }
                Button {
                    showReminder = true
                } label: {
                    Image(systemName: "bell.badge")
                        .accessibilityLabel("방문 알림")
                }
            }
            .font(.subheadline)
            .padding()
            .background(.bar)

            ZStack {
                LoungeWebView(browser: browser)
                if browser.loadFailed {
                    ContentUnavailableView {
                        Label("라운지를 열 수 없어요", systemImage: "wifi.slash")
                    } description: {
                        Text("인터넷 연결을 확인한 뒤 다시 시도해 주세요.")
                    } actions: {
                        Button("다시 시도") { browser.retry() }
                    }
                    .background(.background)
                }
            }
        }
        .tint(.orange)
        .preferredColorScheme(.dark)
        .sheet(isPresented: $showReminder) {
            VisitReminderView().presentationDragIndicator(.visible)
        }
    }
}

@MainActor
final class LoungeBrowser: NSObject, ObservableObject, WKNavigationDelegate, WKUIDelegate {
    private static let loungeHost = "xn--2i0bl1s25d.site"
    private static let apiHost = "groove-lounge-api.groovenspotbusan.workers.dev"
    private static let loginHosts: Set<String> = [
        "kauth.kakao.com", "accounts.kakao.com", "nid.naver.com"
    ]

    let webView = WKWebView()
    @Published private(set) var loadFailed = false
    private var lastLoungeRoute: URL?

    override init() {
        super.init()
        webView.navigationDelegate = self
        webView.uiDelegate = self
        webView.allowsBackForwardNavigationGestures = true
        open()
    }

    func open(_ route: String? = nil) {
        let fragment = route.map { "#/\($0)" } ?? ""
        guard let url = URL(string: "https://\(Self.loungeHost)/lounge/\(fragment)") else { return }
        lastLoungeRoute = url
        loadFailed = false
        webView.load(URLRequest(url: url))
    }

    func retry() {
        if let url = lastLoungeRoute {
            loadFailed = false
            webView.load(URLRequest(url: url))
        } else {
            open()
        }
    }

    private func staysInLounge(_ url: URL) -> Bool {
        guard url.scheme == "https", url.port == nil || url.port == 443,
              let host = url.host else { return false }
        if host == Self.loungeHost { return url.path.hasPrefix("/lounge/") }
        if host == Self.apiHost {
            return ["/kakao/start", "/kakao/callback", "/naver/start", "/naver/callback"].contains(url.path)
        }
        return Self.loginHosts.contains(host)
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard let url = navigationAction.request.url else {
            decisionHandler(.cancel)
            return
        }

        if navigationAction.targetFrame?.isMainFrame == false {
            decisionHandler(url.scheme == "https" || url.scheme == "about" ? .allow : .cancel)
            return
        }

        if staysInLounge(url) {
            decisionHandler(.allow)
        } else {
            if navigationAction.navigationType == .linkActivated,
               ["https", "tel", "mailto"].contains(url.scheme ?? "") {
                UIApplication.shared.open(url)
            }
            decisionHandler(.cancel)
        }
    }

    func webView(_ webView: WKWebView, createWebViewWith configuration: WKWebViewConfiguration,
                 for navigationAction: WKNavigationAction, windowFeatures: WKWindowFeatures) -> WKWebView? {
        guard navigationAction.targetFrame == nil, let url = navigationAction.request.url else { return nil }
        if staysInLounge(url) {
            webView.load(navigationAction.request)
        }
        return nil
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        if let url = webView.url, url.host == Self.loungeHost, url.path.hasPrefix("/lounge/") {
            lastLoungeRoute = url
        }
        loadFailed = false
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!,
                 withError error: Error) {
        let failure = error as NSError
        guard failure.domain == NSURLErrorDomain, failure.code != NSURLErrorCancelled else { return }
        loadFailed = true
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        loadFailed = true
    }
}

struct LoungeWebView: UIViewRepresentable {
    let browser: LoungeBrowser

    func makeUIView(context: Context) -> WKWebView { browser.webView }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

struct VisitReminderView: View {
    private let identifier = "groove-lounge-visit-reminder"
    @Environment(\.dismiss) private var dismiss
    @State private var visitTime = Date.now.addingTimeInterval(3600)
    @State private var savedTime: Date?
    @State private var status = ""
    @State private var busy = true

    var body: some View {
        NavigationStack {
            Form {
                Section {
                    DatePicker("알림 날짜와 시간", selection: $visitTime, in: Date.now...)
                    if let savedTime {
                        LabeledContent("예약된 알림") {
                            Text(savedTime, format: .dateTime.month().day().hour().minute())
                        }
                    }
                } footer: {
                    Text("방문할 시간을 정하면 이 아이폰에 라운지 방문 알림을 보내요.")
                }
                Section {
                    Button("방문 알림 저장") { Task { await save() } }
                    if savedTime != nil {
                        Button("예약된 알림 삭제", role: .destructive) {
                            UNUserNotificationCenter.current()
                                .removePendingNotificationRequests(withIdentifiers: [identifier])
                            savedTime = nil
                            status = "예약된 알림을 삭제했어요."
                        }
                    }
                }
                .disabled(busy)
                if !status.isEmpty { Text(status).foregroundStyle(.secondary) }
            }
            .navigationTitle("방문 알림")
            .toolbar {
                ToolbarItem(placement: .confirmationAction) { Button("닫기") { dismiss() } }
            }
            .task {
                let pending = await UNUserNotificationCenter.current().pendingNotificationRequests()
                savedTime = (pending.first { $0.identifier == identifier }?.trigger
                    as? UNCalendarNotificationTrigger)?.nextTriggerDate()
                if let savedTime { visitTime = savedTime }
                busy = false
            }
        }
    }

    private func save() async {
        busy = true
        defer { busy = false }
        let center = UNUserNotificationCenter.current()
        do {
            guard try await center.requestAuthorization(options: [.alert, .sound]) else {
                status = "아이폰 설정에서 그루브 라운지 알림을 허용해 주세요."
                return
            }
            let calendar = Calendar.current
            let date = calendar.dateComponents([.year, .month, .day, .hour, .minute], from: visitTime)
            let trigger = UNCalendarNotificationTrigger(dateMatching: date, repeats: false)
            guard let next = trigger.nextTriggerDate(), next > Date.now else {
                status = "현재보다 늦은 시간을 골라 주세요."
                return
            }

            let content = UNMutableNotificationContent()
            content.title = "그루브 라운지 방문 알림"
            content.body = "매장에 도착하면 라운지에서 입장 QR을 열어 주세요."
            content.sound = .default
            try await center.add(UNNotificationRequest(identifier: identifier, content: content, trigger: trigger))
            savedTime = next
            status = "방문 알림을 저장했어요."
        } catch {
            status = "알림을 저장하지 못했어요. 잠시 뒤 다시 시도해 주세요."
        }
    }
}
