(function () {
  const L = window.Lounge;
  const storage = 'gl_kakao_browser';
  const resultRoute = '#/kakao-result';
  const copy = {
    social_last: ['비밀번호 없이 가입한 계정이라 마지막 로그인 방법은 끊을 수 없어요. 탈퇴는 MY 설정에서 할 수 있어요.', 'This is your only way to sign in, so it can’t be disconnected. You can delete your account in MY settings.', '唯一のログイン方法のため解除できません。退会はMY設定からできます。', '这是唯一的登录方式，无法断开。可在“我的”设置中注销账号。'],
    login: ['카카오 로그인', 'Login with Kakao', 'Kakaoでログイン', '使用 Kakao 登录'],
    recover: ['카카오 가입 계정 복구 로그인', 'Recovery login for Kakao sign-ups', 'Kakao登録アカウントの復旧ログイン', 'Kakao 注册账号的恢复登录'],
    signup: ['카카오로 가입', 'Join with Kakao', 'Kakaoで登録', '使用 Kakao 注册'],
    door: ['입구에서 실물 신분증과 입장 QR을 확인한 뒤 라운지 기능을 이용할 수 있어요.', 'A door guard will check your physical ID and Entry QR before you can use Lounge features.', '入口で身分証の原本と入場QRを確認すると、ラウンジ機能が使えます。', '入口安保查验实体证件和入场二维码后，即可使用 Lounge 功能。'],
    recoveryHelp: ['카카오 연결이 끊겨도 이 닉네임과 비밀번호로 로그인할 수 있어요.', 'Use this nickname and password to sign in if your Kakao connection becomes unavailable.', 'Kakao連携が使えない場合も、このニックネームとパスワードでログインできます。', 'Kakao 连接不可用时，可使用此昵称和密码登录。'],
    nick: ['닉네임', 'Nickname', 'ニックネーム', '昵称'],
    recoveryPw: ['복구 비밀번호 (8자 이상)', 'Recovery password (at least 8 characters)', '復旧用パスワード（8文字以上）', '恢复密码（至少 8 个字符）'],
    currentPw: ['현재 비밀번호', 'Current password', '現在のパスワード', '当前密码'],
    link: ['카카오 연결', 'Connect Kakao', 'Kakaoを連携', '连接 Kakao'],
    linked: ['카카오 연결됨', 'Kakao is connected', 'Kakao連携済み', '已连接 Kakao'],
    unlink: ['카카오 연결 해제', 'Disconnect Kakao', 'Kakao連携を解除', '断开 Kakao 连接'],
    unlinkHelp: ['연결을 해제하면 모든 기기에서 로그아웃돼요. 비밀번호로 다시 로그인할 수 있어요.', 'Disconnecting signs you out on all devices. You can sign in again with your password.', '連携を解除すると全端末でログアウトします。パスワードで再ログインできます。', '断开后所有设备都会退出登录。你可以使用密码重新登录。'],
    unlinked: ['카카오 연결을 해제했어요.', 'Kakao was disconnected.', 'Kakao連携を解除しました。', '已断开 Kakao 连接。'],
    continue: ['계속', 'Continue', '続ける', '继续'],
    terms: ['이용약관에 동의합니다.', 'I agree to the Terms of Service.', '利用規約に同意します。', '我同意使用条款。'],
    privacy: ['개인정보처리방침에 동의합니다.', 'I agree to the Privacy Policy.', 'プライバシーポリシーに同意します。', '我同意隐私政策。'],
    ageTitle: ['가입 연령에 해당하지 않아요', 'Age requirement', '登録年齢の条件', '注册年龄要求'],
    birthTitle: ['출생연도를 확인할 수 없어요', 'Birth year unavailable', '出生年を確認できません', '无法确认出生年份'],
    deniedTitle: ['카카오 동의가 취소됐어요', 'Kakao consent was cancelled', 'Kakaoでの同意が取り消されました', 'Kakao 授权已取消'],
    errorTitle: ['카카오 요청을 완료하지 못했어요', 'Kakao request could not be completed', 'Kakaoの手続きを完了できませんでした', '无法完成 Kakao 请求'],
    kakao_age: ['19세 이상(올해 19세가 되는 분 포함)만 가입할 수 있어요. 입장할 때 신분증을 확인해요.', 'Only guests aged 19 or older (including those turning 19 this year) can join. ID is checked at the door.', '19歳以上（今年19歳になる方を含む）のみ登録できます。入場時に身分証を確認します。', '仅限19岁及以上（含今年满19岁者）注册。入场时将核验身份证件。'],
    kakao_birthyear: ['카카오에서 출생연도가 제공되면 가입할 수 있어요. 직원 QR 가입도 이용할 수 있어요.', 'You can sign up when Kakao supplies your birth year. Staff QR sign-up is also available.', 'Kakaoから出生年が提供されると登録できます。スタッフのQR登録も利用できます。', 'Kakao 提供出生年份后即可注册。你也可以通过员工二维码注册。'],
    kakao_denied: ['카카오에 다시 로그인하고 요청된 항목을 확인해 주세요.', 'Sign in with Kakao again and review the requested permissions.', '再度Kakaoでログインし、同意項目をご確認ください。', '请重新通过 Kakao 登录并查看所请求的权限。'],
    kakao_linked: ['이미 카카오 연결이 있어요. MY 설정에서 연결을 확인해 주세요.', 'There is already a Kakao connection. Check your account settings.', 'Kakaoは連携済みです。アカウント設定をご確認ください。', '已有 Kakao 连接。请查看账号设置。'],
    kakao_unavailable: ['지금은 새 카카오 가입이나 연결을 할 수 없어요.', 'New Kakao sign-ups and connections are currently closed.', '現在、新規Kakao登録や連携はできません。', '当前暂停新的 Kakao 注册和账号连接。'],
    bad: ['닉네임 또는 비밀번호를 확인해 주세요.', 'Check your nickname or password.', 'ニックネームまたはパスワードを確認してください。', '请检查昵称或密码。'],
    // 아이폰 앱: 카카오·네이버 화면은 사파리에서 연다(앱 화면에는 뒤로가기가 없어서) — 2026-12-06
    waitHelp: ['{n} 로그인은 사파리에서 열려요. 로그인한 뒤 ‘앱으로 돌아가기’를 누르면 여기로 돌아와요.', '{n} sign-in opens in Safari. After signing in, tap “Back to the app” to return here.', '{n}ログインはSafariで開きます。ログイン後「アプリに戻る」を押すとここに戻ります。', '{n} 登录将在 Safari 中打开。登录后点击“返回应用”即可回到这里。'],
    waitOpen: ['사파리에서 {n} 로그인 열기', 'Open {n} sign-in in Safari', 'Safariで{n}ログインを開く', '在 Safari 中打开 {n} 登录'],
    waitGoing: ['사파리에서 로그인을 마치고 ‘앱으로 돌아가기’를 눌러 주세요.', 'Finish signing in with Safari, then tap “Back to the app”.', 'Safariでログインを終えたら「アプリに戻る」を押してください。', '请在 Safari 中完成登录，然后点击“返回应用”。'],
    waitCancel: ['취소', 'Cancel', 'キャンセル', '取消'],
    waitHere: ['이 화면에서 로그인 (돌아오려면 앱을 다시 켜야 해요)', 'Sign in on this screen (you’ll need to reopen the app to come back)', 'この画面でログイン（戻るにはアプリの再起動が必要です）', '在此页面登录（返回需重新打开应用）'],
    appOnly: ['앱에서 시작한 로그인이에요. GROOVE LOUNGE 앱으로 돌아가 다시 시도해 주세요.', 'This sign-in was started in the app. Go back to the GROOVE LOUNGE app and try again.', 'アプリで開始したログインです。GROOVE LOUNGE アプリに戻ってやり直してください。', '此登录是在应用中发起的。请返回 GROOVE LOUNGE 应用重试。'],
    kakao_error: ['로그인 화면이나 MY 설정에서 다시 시도해 주세요.', 'Try again from the login screen or your account settings.', 'ログイン画面またはアカウント設定からやり直してください。', '请从登录页面或账号设置重试。']
  };
  const index = () => ({ ko: 0, en: 1, ja: 2, zh: 3 })[L.lang] ?? 0;
  const text = key => L.esc(copy[key][index()]);
  const error = result => copy[result.error] ? text(result.error) :
    result.error?.startsWith('kakao_') ? text('kakao_error') : L.esc(L.errorText(result));
  const back = (path, label) => '<a class="shell-link" href="#/' + path + '">' + label + '</a>';
  const password = (fresh = false) => '<label class="shell-field">' + text(fresh ? 'recoveryPw' : 'currentPw') +
    '<input type="password" name="pw" autocomplete="' + (fresh ? 'new-password' : 'current-password') + '"' +
    (fresh ? ' minlength="8"' : '') + ' maxlength="256" required></label>';
  const nickInput = () => '<label class="shell-field">' + text('nick') +
    '<input name="nick" type="text" autocomplete="username" minlength="2" maxlength="12" required></label>';
  const alert = '<p class="shell-error" role="alert" hidden></p>';
  const submit = key => '<button class="btn btn-hot" type="submit">' + text(key) + '</button>';
  const policyLink = key => '<a href="/lounge/policy.html#' + ['ko', 'en', 'ja', 'zh'][index()] + '-' + key +
    '" target="_blank" rel="noopener noreferrer">' + text(key) + '</a>';

  function encoded(bytes) {
    return btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  async function start(mode, { pw, next }, container) {
    const browser = encoded(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = encoded(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(browser)));
    const result = await L.api('l26_kakao_prepare', { mode, browser: challenge, pw, next, lang: L.lang });
    if (!container.isConnected || !result.ok) return result;
    L.socialLeave(container, { path: '/kakao/start', state: result.state, storage, proof: browser, name: 'Kakao', nameKo: '카카오' });
    return result;
  }

  // ── 카카오·네이버 화면으로 떠나기 (네이버: screens/l26_social.js) ──
  // 웹·안드로이드: 지금처럼 같은 창에서 폼 POST. 아이폰 앱: 앱 화면에는 주소창·뒤로가기가 없어 돌아올 길이 없으므로
  // 사파리로 연다(GET /…/start?state=). 사파리에서 끝나면 서버 안내 화면의 '앱으로 돌아가기'(앱 링크 #/app-return)로 이어받는다.
  const appSafari = () => Boolean(L.isApp?.() && L.appPlatform?.() === 'ios');
  function postStart(path, value) {
    const form = document.createElement('form');
    form.hidden = true;
    form.method = 'POST';
    form.action = new URL(path, L.apiBase()).href;
    const state = document.createElement('input');
    state.type = 'hidden';
    state.name = 'state';
    state.value = value;
    form.append(state);
    document.body.append(form);
    form.submit();
  }
  // 증명값: 평소에는 이 탭(sessionStorage)에만. 앱은 사파리에 다녀오는 동안 화면이 다시 떠도 이어지게 10분짜리 사본도 둔다.
  L.socialProof = function (key) {
    let value = null;
    try { value = sessionStorage.getItem(key); sessionStorage.removeItem(key); } catch {}
    try {
      const saved = JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.removeItem(key);
      if (!value && saved && typeof saved.v === 'string' && Date.now() - saved.at < 600_000) value = saved.v;
    } catch {}
    return value;
  };
  L.socialLeave = function (container, { path, state, storage: key, proof, name, nameKo }) {
    sessionStorage.setItem(key, proof);
    if (!appSafari()) return postStart(path, state);
    try { localStorage.setItem(key, JSON.stringify({ v: proof, at: Date.now() })); } catch {}
    const label = id => L.esc(copy[id][index()].replace('{n}', index() === 0 ? nameKo : name));
    const link = new URL(path, L.apiBase());
    link.searchParams.set('state', state);
    container.querySelector('.l26-app-wait')?.remove();
    const panel = document.createElement('div');
    panel.className = 'l26-app-wait';
    panel.innerHTML = '<p role="status">' + label('waitHelp') + '</p>' +
      '<a class="btn btn-hot" data-app-open target="_blank" rel="noopener" href="' + L.esc(link.href) + '">' + label('waitOpen') + '</a>' +
      '<button type="button" class="btn" data-app-cancel>' + label('waitCancel') + '</button>' +
      '<button type="button" class="shell-link" data-app-here>' + label('waitHere') + '</button>';
    container.append(panel);
    const open = panel.querySelector('[data-app-open]'), here = panel.querySelector('[data-app-here]');
    // state 는 한 번만 쓸 수 있다: 사파리로 연 뒤에는 여는 버튼을 치운다(다시 하려면 취소 → 로그인 버튼)
    open.addEventListener('click', () => setTimeout(() => {
      open.remove();
      here.remove();
      panel.querySelector('p').textContent = copy.waitGoing[index()];
    }, 0));
    here.onclick = () => postStart(path, state);
    panel.querySelector('[data-app-cancel]').onclick = () => {
      try { sessionStorage.removeItem(key); localStorage.removeItem(key); } catch {}
      panel.remove();
    };
    panel.scrollIntoView?.({ block: 'nearest' });
  };

  // ── 앱(iOS) 안: 카카오 SDK 로 카카오톡 간편로그인(없으면 카카오계정) — 웹뷰에는 카카오 로그인 쿠키가 없어서 (2026-12-03) ──
  // 네이티브 플러그인 KakaoLogin(native/lounge/ios/App/App/KakaoLogin.swift) 이 access token 을 주면 서버(l26_kakao_native)가
  // 우리 앱 토큰인지 확인하고 웹 콜백과 같은 로그인/가입표를 돌려준다. 플러그인·앱 키가 없으면 지금 방식(폼 → 카카오 화면) 그대로.
  function nativePlugin() {
    const cap = window.Capacitor;
    if (!cap?.isNativePlatform?.() || cap.getPlatform?.() !== 'ios' || !cap.isPluginAvailable?.('KakaoLogin')) return null;
    return cap.Plugins?.KakaoLogin || null;
  }

  async function nativeStart(next, container) {
    const plugin = nativePlugin();
    const ready = plugin && await plugin.isAvailable().catch(() => null);
    if (!ready?.available) return null;
    let login;
    try {
      login = await plugin.login();
    } catch (failure) {
      // 손님이 취소하면 조용히 멈춘다
      return failure?.code === 'CANCELLED' ? { ok: true } : { error: 'kakao_error' };
    }
    if (typeof login?.accessToken !== 'string' || !login.accessToken) return { error: 'kakao_error' };
    const result = await L.api('l26_kakao_native', { access_token: login.accessToken, lang: L.lang, next });
    if (!container.isConnected) return { ok: true };
    if (result.token && result.me) {
      signedIn(result);
      return { ok: true };
    }
    if (result.signup && L.setSocialPending) {
      // 처음 가입: 애플과 같이 결과 화면에서 공통 가입 화면(전화번호·생년월일·약관)으로
      L.setSocialPending(result);
      L.go('kakao-result', { replace: true });
      return { ok: true };
    }
    return result.error ? result : { error: 'kakao_error' };
  }

  function showError(node, result) {
    node.innerHTML = error(result);
    node.hidden = false;
  }

  function formHandler(form, handler) {
    const button = form.querySelector('[type="submit"]');
    const message = form.querySelector('[role="alert"]');
    form.onsubmit = async event => {
      event.preventDefault();
      button.disabled = true;
      message.hidden = true;
      try {
        const result = await handler(new FormData(form));
        if (result?.error && form.isConnected) showError(message, result);
      } catch {
        if (form.isConnected) showError(message, { error: 'kakao_error' });
      } finally {
        button.disabled = false;
      }
    };
  }

  function signedIn(result) {
    L.setToken(result.token);
    L.me = result.me;
    if (result.me.lang) L.setLang(result.me.lang);
    L.go(result.me.access?.locked ? 'l26_access' : result.next || (L.open('l26_shell') ? 'l26_home' : 'me'), { replace: true });
  }

  L.kakaoLogin = async function (container, params) {
    const status = await L.api('l26_kakao_status');
    if (!container.isConnected || L.me) return;
    const recovery = back('kakao-recover', text('recover'));
    if (!status.login) {
      container.innerHTML = recovery;
      return;
    }
    container.innerHTML = '<button type="button" class="l26-kakao-button" data-kakao-login>' +
      // 한국어는 카카오 공식 이미지, 다른 언어는 같은 규격(노란 바탕·말풍선·검은 글자)으로 글자만 바꿔 그린다.
      (L.lang === 'ko' || !L.lang ? '<img src="/lounge/assets/kakao-login-ko.png" alt="' + text('login') + '">' :
        '<span class="l26-kakao-label"><svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path fill="#000" d="M9 1.5C4.58 1.5 1 4.3 1 7.75c0 2.23 1.5 4.19 3.75 5.3l-.95 3.47c-.08.3.27.55.53.37l4.17-2.75c.17.01.33.02.5.02 4.42 0 8-2.8 8-6.25S13.42 1.5 9 1.5z"/></svg>' +
        text('login') + '</span>') +
      '</button>' + alert + recovery;
    const button = container.querySelector('button');
    button.onclick = async () => {
      button.disabled = true;
      const message = container.querySelector('[role="alert"]');
      message.hidden = true;
      try {
        const next = (params.next || '').replace(/^#\//, '');
        const result = (status.native && await nativeStart(next, container)) || await start('login', { next }, container);
        if (!result.ok && container.isConnected) showError(message, result);
      } catch {
        if (container.isConnected) showError(message, { error: 'kakao_error' });
      } finally {
        button.disabled = false;
      }
    };
  };

  L.kakaoRecoveryHelp = () => text('recoveryHelp');

  L.kakaoSettings = async function (container) {
    const status = await L.api('l26_kakao_status');
    if (!container.isConnected || !status.ok || L.isPreview() || (!status.linked && !status.enroll)) return;
    const action = status.linked ? 'unlink' : 'link';
    container.className = 'shell-card';
    container.innerHTML = '<h2>' + text(status.linked ? 'linked' : 'link') + '</h2>' +
      (status.linked ? '<p class="muted">' + text('unlinkHelp') + '</p>' : '') +
      '<form class="shell-form" data-kakao-' + action + '>' + (L.me?.pw_set === false ? '' : password()) + alert + submit(action) + '</form>';
    formHandler(container.querySelector('form'), async data => {
      const pw = data.has('pw') ? { pw: data.get('pw') } : {};
      if (action === 'link') return start('link', pw, container);
      const result = await L.api('l26_kakao_unlink', pw);
      if (result.ok && result.disconnected) {
        L.setToken('');
        L.me = null;
        L.go('login');
        L.toast(copy.unlinked[index()]);
      }
      return result;
    });
  };

  function errorScreen(root, result) {
    const titles = { kakao_age: 'ageTitle', kakao_birthyear: 'birthTitle', kakao_denied: 'deniedTitle' };
    root.innerHTML = '<section class="shell-auth l26-kakao-result"><h1>' + text(titles[result.error] || 'errorTitle') +
      '</h1><p role="alert">' + error(result) + '</p>' +
      back(L.me ? 'me/settings' : 'login', L.me ? L.esc(L.t('me.settings')) : text('login')) +
      (L.me ? '' : back('kakao-recover', text('recover'))) + '</section>';
  }

  async function handleResult(root) {
    const receipt = receiptOnce;
    receiptOnce = '';
    // 2026-12-03 소셜 공통: 애플 가입표(메모리) · 네이버 결과(?provider=naver)도 이 화면에서 처리 (screens/l26_social.js)
    const social = L.takeSocialPending?.();
    if (social) return L.socialOutcome(root, social);
    // 뒤로가기로 다시 온 결과 화면(영수증 이미 사용): 로그인돼 있으면 오류 대신 내 화면으로
    if (!receipt && L.me) return L.go(L.me.access?.locked ? 'l26_access' : 'me', { replace: true });
    if (providerOnce === 'naver' && L.naverResult) {
      providerOnce = '';
      return L.naverResult(root, receipt);
    }
    const browser = L.socialProof(storage);
    if (!receipt || !browser) return errorScreen(root, { error: 'kakao_expired' });
    root.innerHTML = '<section class="shell-auth"><p role="status">' + L.esc(L.t('core.loading')) + '</p></section>';
    const result = await L.api('l26_kakao_finish', { receipt, browser });
    if (!root.isConnected) return;
    if (result.token && result.me) return signedIn(result);
    if (result.linked) return L.go('me/settings', { replace: true });
    if (!result.signup) return errorScreen(root, result);
    // 처음 가입: 공통 가입 화면(전화번호·생년월일·약관) — 카카오는 회원번호만 받는다
    L.socialSignupForm(root, result);
  }

  function renderRecovery(root) {
    root.innerHTML = '<section class="shell-auth"><h1>' + text('recover') + '</h1><p>' + text('recoveryHelp') +
      '</p><form class="shell-form">' + nickInput() + password() + alert + submit('continue') +
      '</form>' + back('login', text('login')) + '</section>';
    const form = root.querySelector('form');
    formHandler(form, async data => {
      const result = await L.api('l26_kakao_recover', { nick: data.get('nick'), pw: data.get('pw') });
      if (result.token && result.me && form.isConnected) return signedIn(result);
      return result;
    });
  }

  // Keep the short-lived callback handle out of the visible URL and browser history.
  let receiptOnce = '', providerOnce = '';
  if (location.hash.startsWith(resultRoute + '?')) {
    const query = new URLSearchParams(location.hash.slice(resultRoute.length + 1));
    receiptOnce = query.get('receipt') || '';
    providerOnce = query.get('provider') || '';
    history.replaceState(history.state, '', resultRoute);
  }
  L.screen('kakao-result', { title: 'auth.login', render: handleResult });
  // 아이폰 앱: 사파리의 '앱으로 돌아가기'(앱 링크)가 여는 화면 — 영수증을 주소에서 지우고 결과 화면과 같은 길로
  L.screen('app-return', { title: 'auth.login', render(root, params) {
    history.replaceState(history.state, '', resultRoute);
    if (!L.isApp?.()) {
      root.innerHTML = '<section class="shell-auth l26-kakao-result"><p role="alert">' + text('appOnly') + '</p>' +
        back('login', L.esc(L.t('auth.login'))) + '</section>';
      return;
    }
    receiptOnce = typeof params.receipt === 'string' ? params.receipt : '';
    providerOnce = params.provider === 'naver' ? 'naver' : '';
    return handleResult(root);
  } });
  L.screen('kakao-recover', { title: 'auth.login', render: renderRecovery });
})();
