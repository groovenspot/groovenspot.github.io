/* 소셜 로그인 공통 (2026-12-03): Apple(앱 iOS 만) · 카카오 · 네이버.
   제공자에서는 '본인 계정 연결'만 하고, 처음이면 여기서 전화번호·생년월일(19세)·약관을 받아 잠금 상태로 가입한다.
   결과 화면은 core.js 의 손님 화면 목록에 이미 있는 '#/kakao-result' 를 같이 쓴다(네이버: ?provider=naver). */
(function () {
  const L = window.Lounge;
  const naverStorage = 'gl_naver_browser';
  const copy = {
    apple: ['Apple로 계속하기', 'Continue with Apple', 'Appleで続ける', '通过 Apple 继续'],
    naver: ['네이버로 계속하기', 'Continue with NAVER', 'NAVERで続ける', '通过 NAVER 继续'],
    signup: ['처음 오셨네요 — 가입 정보 입력', 'Welcome — complete your sign-up', 'はじめまして — 登録情報の入力', '欢迎 — 填写注册信息'],
    door: ['가입 후 매장에서 직원 QR 또는 입구 인증을 하면 모든 기능이 열려요.', 'After signing up, verify with staff QR or at the door to unlock all features.', '登録後、店内でスタッフQRまたは入口認証をするとすべての機能が使えます。', '注册后，在店内通过员工二维码或入口认证即可解锁全部功能。'],
    nick: ['닉네임', 'Nickname', 'ニックネーム', '昵称'],
    pw: ['비밀번호 (8자 이상)', 'Password (at least 8 characters)', 'パスワード（8文字以上）', '密码（至少 8 个字符）'],
    phone: ['휴대폰 번호', 'Mobile number', '携帯電話番号', '手机号码'],
    birth: ['생년월일', 'Date of birth', '生年月日', '出生日期'],
    age19: ['만 19세 이상입니다.', 'I am 19 or older.', '19歳以上です。', '我已年满19岁。'],
    terms: ['이용약관에 동의합니다.', 'I agree to the Terms of Service.', '利用規約に同意します。', '我同意使用条款。'],
    privacy: ['개인정보처리방침에 동의합니다.', 'I agree to the Privacy Policy.', 'プライバシーポリシーに同意します。', '我同意隐私政策。'],
    join: ['가입하기', 'Sign up', '登録する', '注册'],
    attachTitle: ['이미 가입한 번호예요', 'This number is already registered', 'この番号は登録済みです', '该号码已注册'],
    attachHelp: ['그 계정의 비밀번호를 입력하면 이 로그인 방법을 연결해요.', 'Enter that account’s password to connect this sign-in method.', 'そのアカウントのパスワードを入力すると、このログイン方法を連携します。', '输入该账号的密码即可关联此登录方式。'],
    attach: ['연결하고 로그인', 'Connect and sign in', '連携してログイン', '关联并登录'],
    unlink: ['연결 해제', 'Disconnect', '連携を解除', '断开连接'],
    name_naver: ['네이버', 'NAVER', 'NAVER', 'NAVER'],
    name_apple: ['Apple', 'Apple', 'Apple', 'Apple'],
    linked: ['연결됨', 'connected', '連携済み', '已连接'],
    unlinkHelp: ['연결을 해제하면 모든 기기에서 로그아웃돼요. 전화번호·비밀번호로 다시 로그인할 수 있어요.', 'Disconnecting signs you out on all devices. You can sign in again with your phone number and password.', '解除すると全端末でログアウトします。電話番号とパスワードで再ログインできます。', '断开后所有设备都会退出登录。可使用手机号和密码重新登录。'],
    currentPw: ['현재 비밀번호', 'Current password', '現在のパスワード', '当前密码'],
    age: ['만 19세 이상만 가입할 수 있어요. 생년월일을 확인해 주세요.', 'Only guests 19 or older can join. Check your date of birth.', '19歳以上のみ登録できます。生年月日をご確認ください。', '仅限19岁及以上注册。请检查出生日期。'],
    phoneBad: ['010으로 시작하는 휴대폰 번호 11자리를 입력해 주세요.', 'Enter an 11-digit mobile number starting with 010.', '010から始まる11桁の番号を入力してください。', '请输入以 010 开头的 11 位手机号码。'],
    social_last: ['비밀번호 없이 가입한 계정이라 마지막 로그인 방법은 끊을 수 없어요. 탈퇴는 MY 설정에서 할 수 있어요.', 'This is your only way to sign in, so it can’t be disconnected. You can delete your account in MY settings.', '唯一のログイン方法のため解除できません。退会はMY設定からできます。', '这是唯一的登录方式，无法断开。可在“我的”设置中注销账号。'],
    social_linked: ['이미 다른 계정에 연결된 로그인이에요. 그 계정으로 로그인해 주세요.', 'This sign-in is already connected to another account.', 'このログインは別のアカウントに連携済みです。', '此登录方式已关联到其他账号。'],
    social_expired: ['시간이 지났어요. 로그인 화면에서 다시 시도해 주세요.', 'This took too long. Try again from the login screen.', '時間切れです。ログイン画面からやり直してください。', '已超时，请从登录页面重试。'],
    naver_denied: ['네이버 동의가 취소됐어요.', 'NAVER consent was cancelled.', 'NAVERでの同意が取り消されました。', 'NAVER 授权已取消。'],
    unavailable: ['지금은 이 방법으로 새로 가입할 수 없어요.', 'New sign-ups with this method are currently closed.', '現在この方法では新規登録できません。', '当前无法通过此方式注册。'],
    error: ['로그인을 완료하지 못했어요. 다시 시도해 주세요.', 'Sign-in could not be completed. Please try again.', 'ログインを完了できませんでした。もう一度お試しください。', '无法完成登录，请重试。']
  };
  const index = () => ({ ko: 0, en: 1, ja: 2, zh: 3 })[L.lang] ?? 0;
  const text = key => L.esc(copy[key][index()]);
  const isIos = () => window.Capacitor?.isNativePlatform?.() && window.Capacitor.getPlatform?.() === 'ios';
  const appleSvg = '<svg viewBox="0 0 17 20" width="15" height="18" aria-hidden="true"><path fill="currentColor" d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1 7.3c-1.9 3.3-.5 8.2 1.4 10.9.9 1.3 2 2.8 3.4 2.7 1.4-.1 1.9-.9 3.5-.9s2.1.9 3.5.9c1.5 0 2.4-1.3 3.3-2.7 1-1.5 1.5-3 1.5-3.1-.1 0-2.9-1.1-3-4.5zM11.5 2.9c.7-.9 1.3-2.1 1.1-3.3-1.1 0-2.4.7-3.1 1.6-.7.8-1.3 2-1.1 3.2 1.2.1 2.4-.6 3.1-1.5z"/></svg>';
  const naverSvg = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="#fff" d="M10.8 8.6 5 0H0v16h5.2V7.4L11 16h5V0h-5.2z"/></svg>';

  function errorText(result) {
    const code = result?.error || '';
    if (code === 'age') return text('age');
    if (code === 'phone') return text('phoneBad');
    if (copy[code]) return text(code);
    if (/_unavailable$/.test(code)) return text('unavailable');
    if (/^(naver|apple|kakao)_/.test(code)) return text('error');
    return L.esc(L.errorText(result));
  }
  function showError(node, result) { node.innerHTML = errorText(result); node.hidden = false; }
  const alert = '<p class="shell-error" role="alert" hidden></p>';
  const field = (key, input) => '<label class="shell-field">' + text(key) + input + '</label>';
  const policyLink = key => '<a href="/lounge/policy.html#' + ['ko', 'en', 'ja', 'zh'][index()] + '-' + key +
    '" target="_blank" rel="noopener noreferrer">' + text(key) + '</a>';

  function signedIn(result) {
    L.setToken(result.token);
    L.me = result.me;
    if (result.me.lang) L.setLang(result.me.lang);
    L.go(result.me.access?.locked ? 'l26_access' : result.next || (L.open('l26_shell') ? 'l26_home' : 'me'), { replace: true });
  }

  function bind(form, handler) {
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
        if (form.isConnected) showError(message, { error: 'social_error' });
      } finally {
        button.disabled = false;
      }
    };
  }

  // 처음 가입 화면 (카카오·네이버·애플 공통)
  L.socialSignupForm = function (root, pending) {
    const today = new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10);
    root.innerHTML = '<section class="shell-auth l26-kakao-result l26-social-signup"><h1>' + text('signup') + '</h1><p>' + text('door') + '</p>' +
      '<form class="shell-form" data-social-signup>' +
      field('nick', '<input name="nick" type="text" autocomplete="username" minlength="2" maxlength="12" required>') +
      field('phone', '<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="01012345678" maxlength="13" required>') +
      field('birth', '<input name="birth_date" type="date" min="1900-01-01" max="' + today + '" required>') +
      '<fieldset class="shell-consent">' +
      '<label class="shell-choice"><input type="checkbox" name="age19" required>' + text('age19') + '</label>' +
      ['terms', 'privacy'].map(key => '<label class="shell-choice"><input type="checkbox" name="' + key + '" required>' + policyLink(key) + '</label>').join('') +
      '</fieldset>' + alert + '<button class="btn btn-hot" type="submit">' + text('join') + '</button></form>' +
      '<a class="shell-link" href="#/login">' + L.esc(L.t('auth.login')) + '</a></section>';
    const form = root.querySelector('form');
    void L.friendNote?.(root);
    if (/^[가-힣A-Za-z0-9._]{2,12}$/.test(pending.nickname || '')) form.elements.nick.value = pending.nickname;
    bind(form, async data => {
      const phone = String(data.get('phone') || '').replace(/\D/g, '');
      const result = await L.api('l26_social_signup', {
        ticket: pending.ticket, terms_version: pending.terms_version, nick: data.get('nick'),
        phone, birth_date: data.get('birth_date'), age19: data.has('age19'), terms: data.has('terms'),
        privacy: data.has('privacy'), lang: L.lang, friend: L.friendInvite?.()
      });
      if (!form.isConnected) return;
      if (result.token && result.me) { L.friendInviteDone?.(); return signedIn(result); }
      if (result.error === 'phone_taken') return attachForm(root, pending, phone);
      return result;
    });
  };

  function attachForm(root, pending, phone) {
    root.innerHTML = '<section class="shell-auth l26-kakao-result"><h1>' + text('attachTitle') + '</h1><p>' + text('attachHelp') + '</p>' +
      '<form class="shell-form" data-social-attach>' +
      field('phone', '<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="13" required>') +
      field('currentPw', '<input name="pw" type="password" autocomplete="current-password" maxlength="256" required>') +
      alert + '<button class="btn btn-hot" type="submit">' + text('attach') + '</button></form>' +
      '<a class="shell-link" href="#/login">' + L.esc(L.t('auth.login')) + '</a></section>';
    const form = root.querySelector('form');
    form.elements.phone.value = phone;
    bind(form, async data => {
      const result = await L.api('l26_social_attach', { ticket: pending.ticket, phone: String(data.get('phone') || '').replace(/\D/g, ''), pw: data.get('pw') });
      if (result.token && result.me && form.isConnected) return signedIn(result);
      return result;
    });
  }

  function failScreen(root, result) {
    root.innerHTML = '<section class="shell-auth l26-kakao-result"><p role="alert">' + errorText(result) + '</p>' +
      '<a class="shell-link" href="#/login">' + L.esc(L.t('auth.login')) + '</a></section>';
  }

  // 제공자 결과 공통 처리: 로그인 / 가입 화면 / 오류
  L.socialOutcome = function (root, result) {
    if (!root.isConnected) return;
    if (result.token && result.me) return signedIn(result);
    if (result.signup && result.ticket) return L.socialSignupForm(root, result);
    return failScreen(root, result);
  };

  // ── Apple (iOS 앱만) — 네이티브 플러그인 @capacitor-community/apple-sign-in (Plugins.SignInWithApple) ──
  async function appleStart(message, next) {
    const plugin = window.Capacitor?.Plugins?.SignInWithApple;
    if (!plugin) return showError(message, { error: 'apple_error' });
    const issued = await L.api('l26_apple_nonce');
    if (!issued.nonce) return showError(message, issued);
    let response;
    try {
      response = await plugin.authorize({ clientId: 'com.groovenspot.lounge', redirectURI: 'https://xn--2i0bl1s25d.site/lounge/', scopes: '', nonce: issued.nonce });
    } catch {
      return;   // 손님이 취소
    }
    const token = response?.response?.identityToken;
    const code = response?.response?.authorizationCode;   // 탈퇴 때 애플 연결 철회용(서버가 refresh_token 으로 바꿔 암호화 보관)
    const result = await L.api('l26_apple_login', { identity_token: token, nonce: issued.nonce, lang: L.lang, next,
      ...(typeof code === 'string' && code && { authorization_code: code }) });
    if (result.token && result.me) return signedIn(result);
    if (result.signup) {
      pendingOnce = result;
      return L.go('kakao-result', { replace: true });
    }
    showError(message, result);
  }

  // ── 네이버 (서버 OAuth) — 카카오와 같은 방식: 탭 증명 → POST /naver/start → 네이버 → 콜백 → #/kakao-result?provider=naver ──
  const encoded = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function naverStart(message, next) {
    const browser = encoded(crypto.getRandomValues(new Uint8Array(32)));
    const challenge = encoded(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(browser)));
    const result = await L.api('l26_naver_prepare', { browser: challenge, next, lang: L.lang });
    if (!result.ok) return showError(message, result);
    sessionStorage.setItem(naverStorage, browser);
    const form = document.createElement('form');
    form.hidden = true;
    form.method = 'POST';
    form.action = new URL('/naver/start', L.apiBase()).href;
    const state = document.createElement('input');
    state.type = 'hidden';
    state.name = 'state';
    state.value = result.state;
    form.append(state);
    document.body.append(form);
    form.submit();
  }

  L.naverResult = async function (root, receipt) {
    let browser;
    try { browser = sessionStorage.getItem(naverStorage); sessionStorage.removeItem(naverStorage); } catch {}
    if (!receipt || !browser) return failScreen(root, { error: 'social_expired' });
    root.innerHTML = '<section class="shell-auth"><p role="status">' + L.esc(L.t('core.loading')) + '</p></section>';
    L.socialOutcome(root, await L.api('l26_naver_finish', { receipt, browser }));
  };

  let pendingOnce = null;
  L.takeSocialPending = () => { const value = pendingOnce; pendingOnce = null; return value; };
  // 앱(iOS) 네이티브 카카오 로그인의 처음 가입표도 같은 길로 (screens/l26_kakao.js)
  L.setSocialPending = value => { pendingOnce = value; };

  // 로그인 화면: Apple(위, iOS 앱만) → 카카오(기존) → 네이버
  const kakaoLogin = L.kakaoLogin;
  L.kakaoLogin = async function (container, params) {
    const [status] = await Promise.all([L.api('l26_social_status'), kakaoLogin?.(container, params)]);
    if (!container.isConnected || L.me || !status?.ok) return;
    const next = (params?.next || '').replace(/^#\//, '');
    const message = document.createElement('p');
    message.className = 'shell-error';
    message.setAttribute('role', 'alert');
    message.hidden = true;
    const button = (cls, label, icon, run) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'l26-social-button ' + cls;
      node.innerHTML = icon + '<span>' + text(label) + '</span>';
      node.onclick = async () => {
        node.disabled = true;
        message.hidden = true;
        try { await run(message, next); } catch { showError(message, { error: 'social_error' }); } finally { node.disabled = false; }
      };
      return node;
    };
    if (isIos()) container.prepend(button('l26-apple-button', 'apple', appleSvg, appleStart));
    if (status.naver?.login) {
      const kakao = container.querySelector('.l26-kakao-button');
      const naver = button('l26-naver-button', 'naver', naverSvg, naverStart);
      if (kakao) kakao.after(naver); else container.prepend(naver);
    }
    container.append(message);
  };

  // MY 설정: 네이버·애플 연결 해제
  const kakaoSettings = L.kakaoSettings;
  L.kakaoSettings = async function (container) {
    await kakaoSettings?.(container);
    const status = await L.api('l26_social_status');
    if (!container.isConnected || !status?.ok || L.isPreview?.()) return;
    for (const provider of ['naver', 'apple']) {
      if (!status[provider]?.linked) continue;
      const card = document.createElement('section');
      card.className = 'shell-card';
      card.innerHTML = '<h2>' + text('name_' + provider) + ' · ' + text('linked') + '</h2><p class="muted">' + text('unlinkHelp') + '</p>' +
        '<form class="shell-form">' + (L.me?.pw_set === false ? '' : field('currentPw', '<input type="password" name="pw" autocomplete="current-password" maxlength="256" required>')) +
        alert + '<button class="btn" type="submit">' + text('unlink') + '</button></form>';
      container.after(card);
      bind(card.querySelector('form'), async data => {
        const result = await L.api('l26_social_unlink', { provider, ...(data.has('pw') && { pw: data.get('pw') }) });
        if (result.ok && result.disconnected) {
          L.setToken('');
          L.me = null;
          L.go('login');
        }
        return result;
      });
    }
  };
})();
