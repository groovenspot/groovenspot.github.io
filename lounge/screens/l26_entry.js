// 입장 QR 창은 l26-entry-qr.js 의 L.showEntryQr 로 합쳤다 (자동 새 QR·다시 시도·4개 언어).
// 이 파일은 예전 화면 파일이 저장돼 있는 기기가 계속 불러와도 되게 남긴 연결용이다.
(function (L) {
  if (L.mountEntryQr) return;
  L.showEntryQr = function () {
    return L.loadEntryQr().then(function () { return L.showEntryQr(); })
      .catch(function () { L.toast(L.t('core.unavailable')); });
  };
})(window.Lounge);
