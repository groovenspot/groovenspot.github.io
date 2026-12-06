(function (L) {
  const copy = {
    perksVIP: ["VIP 혜택", "VIP benefits", "VIP特典", "VIP 权益"],
    perksVVIP: ["VVIP 혜택", "VVIP benefits", "VVIP特典", "VVIP 权益"],
    perksHelp: ["혜택은 매장 직원이 확인한 뒤 제공돼요. 궁금한 점은 담당 직원에게 물어보세요.", "Benefits are provided after staff confirm them. Ask your host for details.", "特典はスタッフの確認後に提供されます。詳しくは担当スタッフへ。", "权益经店内员工确认后提供，详情请咨询负责员工。"],
    vip1: ["실버 카드 발급", "Silver member card", "シルバーカード発行", "银卡发放"],
    vip2: ["바 프리 · 입구 프리패스", "Bar free · door free pass", "バーフリー・入口フリーパス", "吧台免费 · 门口免排队"],
    vip3: ["나만의 전용 영상 제작", "Your own custom video", "専用映像の制作", "专属视频制作"],
    vip4: ["VIP 파티 당일 방문 시 웰컴 서비스", "Welcome service on VIP party nights", "VIPパーティー当日のウェルカムサービス", "VIP 派对当天到店欢迎服务"],
    vip5: ["굿즈 자택 발송", "Merch delivered to your home", "グッズのご自宅配送", "周边寄送到家"],
    vip6: ["입장 시 경호팀 안내", "Security escort at entry", "入場時セキュリティ案内", "入场时安保引导"],
    vvip1: ["블랙 카드 발급", "Black member card", "ブラックカード発行", "黑卡发放"],
    vvip2: ["전용 영상 · 피켓 제작", "Custom video and sign", "専用映像・ピケット制作", "专属视频 · 应援牌制作"],
    vvip3: ["월 1회 호텔 식사권", "Hotel dining voucher once a month", "月1回ホテル食事券", "每月 1 次酒店餐券"],
    vvip4: ["월 1회 개인 가드 무료", "Free personal guard once a month", "月1回パーソナルガード無料", "每月 1 次免费私人保镖"],
    vvip5: ["입장 시 전광판 입장 문구", "Your welcome message on the LED screen", "入場時に電光掲示板でお迎え", "入场时大屏显示欢迎语"],
    vvip6: ["테이블 우선 지정권", "Priority table choice", "テーブル優先指定", "优先指定桌位"],
    vvip7: ["테이블 전용 미니 피켓", "Mini sign for your table", "テーブル用ミニピケット", "桌面专属迷你应援牌"],
    vvip8: ["입장 시 경호팀 안내", "Security escort at entry", "入場時セキュリティ案内", "入场时安保引导"],
    entry: ['입장 QR', 'Entry QR', '入場QR', '入场二维码'],
    coat: ['짐 보관', 'Coat check', '荷物預かり', '行李寄存'],
    coatTag: ['보관 번호', 'Tag number', '預かり番号', '寄存号码'],
    coatHeld: ['찾을 때 직원에게 입장 QR을 보여 주세요.', 'Show your Entry QR to staff to collect it.', '受け取るときはスタッフに入場QRを見せてください。', '取回时请向员工出示入场二维码。'],
    coatNone: ['짐을 맡길 때 직원에게 입장 QR을 보여 주세요. 무료예요.', 'Show your Entry QR to staff to check your items. It’s free.', '荷物を預けるときはスタッフに入場QRを見せてください。無料です。', '寄存行李时请向员工出示入场二维码。免费。'],
    friend: ['친구 데려오기', 'Bring a friend', '友だちを連れてくる', '带朋友来'],
    friendHelp: ['친구가 내 링크로 가입하고 처음 입장하면, 나도 친구도 {points}P를 받아요.', 'When a friend joins with your link and checks in for the first time, you both get {points}P.', '友だちがあなたのリンクで登録して初めて入場すると、2人とも{points}Pもらえます。', '朋友通过你的链接注册并首次入场后，你和朋友各得 {points}P。'],
    friendSend: ['친구에게 링크 보내기', 'Send link to a friend', '友だちにリンクを送る', '把链接发给朋友'],
    friendQr: ['QR로 보여 주기', 'Show as QR', 'QRで見せる', '用二维码展示'],
    friendQrHide: ['QR 닫기', 'Hide QR', 'QRを閉じる', '收起二维码'],
    friendCopied: ['링크를 복사했어요. 친구에게 붙여 넣어 보내세요.', 'Link copied. Paste it to your friend.', 'リンクをコピーしました。友だちに貼り付けて送ってください。', '链接已复制，粘贴发给朋友吧。'],
    friendJoined: ['가입한 친구', 'Joined', '登録した友だち', '已注册'],
    friendEntered: ['입장한 친구', 'Checked in', '入場した友だち', '已入场'],
    friendPoints: ['받은 포인트', 'Points earned', '獲得ポイント', '获得积分'],
    friendMonth: ['이번 달 {used}/{max}명 · 가입 후 {days}일 안에 입장해야 해요.', 'This month {used}/{max} · friends must check in within {days} days of joining.', '今月 {used}/{max}人 · 登録後{days}日以内の入場が対象です。', '本月 {used}/{max} 人 · 朋友需在注册后 {days} 天内入场。'],
    friendShareText: ['그루브 라운지에 같이 가자! 이 링크로 가입하고 첫 입장하면 둘 다 {points}P 받아.', 'Come to Groove with me! Join with this link and we both get {points}P on your first visit.', 'Grooveに一緒に行こう！このリンクで登録して初入場すると2人とも{points}Pもらえるよ。', '一起去 Groove 吧！用这个链接注册并首次入场，我们各得 {points}P。'],
    friendInvitedBy: ['{nick}님 초대로 가입했어요. {date}까지 첫 입장하면 둘 다 {points}P!', 'You joined on {nick}’s invite. Check in by {date} and you both get {points}P!', '{nick}さんの招待で登録しました。{date}までに初入場すると2人とも{points}P！', '你通过 {nick} 的邀请注册。{date} 前首次入场，双方各得 {points}P！'],
    coatQr: ['입장 QR 열기', 'Open Entry QR', '入場QRを開く', '打开入场二维码'],
    entryHelp: ['입구 직원에게 QR을 보여 주세요.', 'Show the QR to staff at the entrance.', '入口でスタッフにQRを提示してください。', '请在入口向员工出示二维码。'],
    vip_only: ['VIP·VVIP 전용', 'VIP & VVIP only', 'VIP・VVIP限定', 'VIP・VVIP 专享'],
    vipOnlyHelp: ['방문 혜택(입장 우선·자리 업그레이드·굿즈·신청곡권)은 VIP·VVIP 회원만 받을 수 있어요.', 'Visit benefits (priority entry, seat upgrade, merch, song request) are for VIP and VVIP members only.', '来店特典（優先入場・席アップグレード・グッズ・リクエスト曲）はVIP・VVIP会員限定です。', '到访权益（优先入场、座位升级、周边、点歌）仅限 VIP・VVIP 会员。'],
    vipOnlyCard: ['VIP·VVIP 회원만 받을 수 있는 혜택이에요.', 'Only VIP and VVIP members can get this benefit.', 'VIP・VVIP会員だけが受けられる特典です。', '仅 VIP・VVIP 会员可享受此权益。'],
    visits: ['인증 방문', 'Verified visits', '認証済み来店', '已验证到访'],
    history: ['방문 기록', 'Visit history', '来店履歴', '到访记录'],
    empty: ['아직 인증된 방문이 없어요.', 'You have no verified visits yet.', '認証済みの来店はまだありません。', '暂无已验证的到访。'],
    selfCheckins: ['과거 셀프 체크인', 'Past self check-ins', '過去のセルフチェックイン', '以往自助签到'],
    selfCheckinHelp: ['방문 혜택은 인증 방문으로 쌓여요.', 'Verified visits count toward visit benefits.', '認証済み来店で特典を獲得できます。', '已验证到访计入到访权益。'],
    noSelfCheckins: ['과거 셀프 체크인 기록이 없어요.', 'You have no past self check-ins.', '過去のセルフチェックインはありません。', '暂无以往自助签到记录。'],
    points: ['포인트', 'Points', 'ポイント', '积分'],
    badges: ['방문 배지', 'Visit badges', '来店バッジ', '到访徽章'],
    noBadges: ['첫 인증 방문에 획득', 'Earned on your first verified visit', '初回の認証済み来店で獲得', '首次验证到访后获得'],
    next: ['다음 혜택', 'Next benefit', '次の特典', '下一项权益'],
    progress: ['인증 방문 {current}/{target}회', 'Verified visits {current}/{target}', '認証済み来店 {current}/{target}回', '已验证到访 {current}/{target} 次'],
    ready: ['지금 요청할 수 있어요.', 'Available to request.', '今すぐ申請できます。', '现在可以申请。'],
    moreVisits: ['인증 방문 {n}회 더', '{n} more verified visit(s)', '認証済み来店あと{n}回', '还需 {n} 次验证到访'],
    allRequested: ['모든 방문 혜택을 요청했어요.', 'You’ve requested all visit benefits.', 'すべての来店特典を申請しました。', '你已申请所有到访权益。'],
    first_visit: ['첫 방문', 'First visit', '初来店', '首次到访'],
    returning: ['다시 방문', 'Returning guest', '再来店', '再次到访'],
    regular: ['단골', 'Regular', '常連', '常客'],
    benefits: ['내 방문 혜택', 'My visit benefits', '来店特典', '我的到访权益'],
    legacy: ['내 프로필', 'My profile', 'プロフィール', '我的资料'],
    posts: ['게시물', 'Posts', '投稿', '帖子'],
    followers: ['팔로워', 'Followers', 'フォロワー', '粉丝'],
    following: ['팔로잉', 'Following', 'フォロー中', '关注'],
    usePoints: ['포인트 쓰기', 'Use points', 'ポイントを使う', '使用积分'],
    pointShop: ['포인트 교환소', 'Points shop', 'ポイント交換所', '积分兑换'],
    legacyRewards: ['기존 보상', 'Rewards', '既存の特典', '奖励'],
    djs: ['DJ 팔로우', 'Follow DJs', 'DJをフォロー', '关注 DJ'],
    settings: ['설정 · 탈퇴', 'Settings · Delete account', '設定・退会', '设置・注销'],
    priority: ['입장 우선', 'Priority entry', '優先入場', '优先入场'],
    upgrade: ['자리 업그레이드', 'Seat upgrade', '座席アップグレード', '座位升级'],
    merch: ['굿즈', 'Merchandise', 'グッズ', '周边'],
    song: ['신청곡권', 'Song request', 'リクエスト曲券', '点歌券'],
    entrance: ['입장 전 입구에서 사용', 'Available at the door before entry', '入場前に入口で利用可能', '入场前可在入口使用'],
    available_seat: ['영업 중 빈자리가 있을 때 적용', 'Subject to seat availability during opening hours', '営業時間中に空席がある場合のみ利用可能', '营业期间有空位时可用'],
    venue_pickup: ['영업 중 재고가 있을 때 매장에서 수령', 'In-person pickup during opening hours, while supplies last', '営業時間中、在庫がある場合に店頭で受け取り可能', '营业期间有库存时可到店领取'],
    dj_acceptance: ['영업 중 DJ가 수락할 때 이용 가능', 'Subject to DJ approval during opening hours', '営業時間中にDJが承認した場合に利用可能', '营业期间经 DJ 同意后可用'],
    validity: ['요청한 영업일부터 {days}일간 유효', 'Valid for {days} business dates from the request date', '申請営業日から{days}日間有効', '自申请营业日起 {days} 天内有效'],
    expires: ['유효기간 {date} 08:00 KST까지', 'Expires {date} at 08:00 KST', '{date} 08:00 KSTまで有効', '有效期至 {date} 08:00 KST'],
    request: ['혜택 요청', 'Request benefit', '特典を申請', '申请权益'],
    available: ['사용 가능', 'Available', '利用可能', '可使用'],
    locked: ['미달성', 'Not yet earned', '未達成', '未达成'],
    requested: ['직원 확인 대기', 'Awaiting staff confirmation', 'スタッフ確認待ち', '等待员工确认'],
    confirmed: ['확인한 직원에게 이 코드를 보여 주세요.', 'Show this code to the staff member who confirmed it.', '確認したスタッフにこのコードを提示してください。', '请向已确认的员工出示此代码。'],
    used: ['사용 완료', 'Used', '使用済み', '已使用'],
    expired: ['만료', 'Expired', '期限切れ', '已过期'],
    showCode: ['직원에게 이 코드를 보여 주세요.', 'Show this code to staff.', 'このコードをスタッフに提示してください。', '请向员工出示此代码。'],
    qualify: ['인증 방문 {target}회를 채워 주세요.', 'Complete {target} verified visits.', '認証済み来店を{target}回達成してください。', '请完成 {target} 次已验证到访。'],
    checkWithStaff: ['매장에서 직원에게 확인해 주세요.', 'Ask staff at the venue.', '店頭でスタッフにご確認ください。', '请在店内向员工确认。'],
    viewProgress: ['방문 진행률 보기', 'View visit progress', '来店の進捗を見る', '查看到访进度'],
    viewNext: ['다음 혜택 보기', 'View next benefit', '次の特典を見る', '查看下一项权益'],
    noBenefits: ['요청한 방문 혜택이 없어요.', 'You have no requested visit benefits.', '申請した来店特典はありません。', '暂无已申请的到访权益。'],
    more: ['이전 방문 더 보기', 'Show earlier visits', '以前の来店を表示', '查看更多到访'],
    refresh: ['새로고침', 'Refresh', '更新', '刷新'],
    retry: ['다시 시도', 'Try again', '再試行', '重试'],
    loading: ['불러오는 중…', 'Loading…', '読み込み中…', '正在加载…']
  };
  L.i18n(Object.fromEntries(['ko', 'en', 'ja', 'zh'].map((lang, i) => [
    lang, Object.fromEntries(Object.entries(copy).map(([key, values]) => ['l26my.' + key, values[i]]))
  ])));

  const text = (key, vars) => L.esc(L.t('l26my.' + key, vars));
  // VIP·VVIP 기존 혜택 (대표 공유 2026-11-29). 본인 등급 혜택만 MY 에 보여 준다.
  const tierPerks = tier => {
    const keys = tier === 'VIP' ? ['vip1', 'vip2', 'vip3', 'vip4', 'vip5', 'vip6']
      : tier === 'VVIP' ? ['vvip1', 'vvip2', 'vvip3', 'vvip4', 'vvip5', 'vvip6', 'vvip7', 'vvip8'] : null;
    if (!keys) return '';
    return '<section class="l26-my-card l26-my-perks" data-tier-perks="' + tier + '"><h2>' + text('perks' + tier) + '</h2><ul>' +
      keys.map(key => '<li>' + text(key) + '</li>').join('') + '</ul><p class="muted">' + text('perksHelp') + '</p></section>';
  };
  const link = (path, key) => '<a class="btn" href="#/' + path + '">' + text(key) + '</a>';
  const button = (key, attr, hot = false) => '<button type="button" class="btn' + (hot ? ' btn-hot' : '') +
    '" ' + attr + '>' + text(key) + '</button>';
  const formatPoints = value => L.esc(new Intl.NumberFormat(L.lang).format(value));

  function stylesheet() {
    if (document.getElementById('l26-my-css')) return;
    const css = document.createElement('link');
    css.id = 'l26-my-css';
    css.rel = 'stylesheet';
    css.href = '/lounge/css/l26-my.css';
    document.head.append(css);
  }

  async function openMembershipEntryQr(control) {
    // The existing dialog issues l26_entry_issue. Switch this adapter to the shared ENTRY component.
    control.disabled = true;
    try {
      await L.loadEntryQr();
      if (control.isConnected) L.showEntryQr();
    } catch {
      if (control.isConnected) L.toast(L.t('core.unavailable'));
    } finally {
      control.disabled = false;
    }
  }

  async function legacy(root) {
    history.replaceState(history.state, '', '#/me');
    await L.route();
    if (!L.me || root.isConnected || location.hash !== '#/me') return;
    const member = L.me.id;
    const data = await L.api('l26_benefits');
    if (location.hash === '#/me' && L.me?.id === member && data.ok && data.benefits.length) {
      const panel = document.querySelector('#view > div');
      panel?.insertAdjacentHTML('afterbegin', '<div class="l26-my-legacy">' + link('l26_benefits', 'benefits') + '</div>');
    }
  }

  function frame(root, title) {
    stylesheet();
    root.className = 'l26-screen l26-my';
    root.innerHTML = '<h1>' + title + '</h1><div data-my-content aria-busy="true">' +
      L.l26Skeleton(text('loading')) + '</div><p data-my-status role="status" hidden></p>';
    return root.querySelector('[data-my-content]');
  }

  function membershipProfile(content, followers) {
    const member = L.me;
    const title = L.titleChip?.(member.representative_title);
    content.insertAdjacentHTML('beforebegin', '<section class="l26-my-card l26-my-intro"' + (followers ? ' data-my-profile' : '') + '>' +
      '<a class="l26-my-identity" href="#/me" aria-label="' + text('legacy') + ' · ' + L.esc(member.nick) + '">' +
      L.avatar(member, 112) + '<strong>' + L.esc(member.nick) +
      (title ? ' ' + title : '') + '</strong></a>' +
      (followers ? '<div class="l26-my-profile-stats" aria-busy="true">' +
        L.l26Skeleton(text('loading'), true) + '</div>' : '') +
      (L.open('l26_entry') ? button('entry', 'data-my-qr aria-description="' + text('entryHelp') + '"', true) : '') + '</section>');
    const intro = content.previousElementSibling;
    const qr = intro.querySelector('[data-my-qr]');
    if (qr) qr.onclick = () => openMembershipEntryQr(qr);
    return intro;
  }

  function showError(root, data) {
    const status = root.querySelector('[data-my-status]');
    status.hidden = false;
    status.textContent = data?.error ? L.errorText(data) : L.t('core.unavailable');
  }

  async function load(root, call) {
    const member = L.me.id;
    const result = await call();
    return root.isConnected && L.me?.id === member ? result : null;
  }

  function visitItems(days) {
    return days.map(day => '<li><time datetime="' + L.esc(day) + '">' + L.esc(day) + '</time></li>').join('');
  }

  function visitHistory(kind, title, dates, empty, next) {
    return '<div class="l26-my-visit-group" data-my-history="' + kind + '"><h3>' + text(title) + '</h3>' +
      (dates.length ? '<ul class="l26-my-history">' + visitItems(dates) + '</ul>' : L.l26Empty(text(empty), 'pin', true)) +
      (next ? button('more', 'data-my-more aria-label="' + text('more') + ' · ' + text(title) + '"') : '') + '</div>';
  }

  function bindHistory(root, content, kind, before, cursor, dates, next) {
    const group = content.querySelector('[data-my-history="' + kind + '"]');
    const more = group.querySelector('[data-my-more]');
    if (!more) return;
    more.onclick = async () => {
      more.disabled = true;
      const page = await load(root, () => L.api('l26_return', { [cursor]: before }));
      if (!page) return;
      more.disabled = false;
      if (!page.ok) return showError(root, page);
      group.querySelector('.l26-my-history').insertAdjacentHTML('beforeend', visitItems(page[dates]));
      before = page[next];
      more.hidden = !before;
    };
  }

  function benefitProgress(next, visits, vipOnly) {
    if (vipOnly) return '<h3>' + text('vip_only') + '</h3><p>' + text('vipOnlyHelp') + '</p>';
    if (!next) return '<p>' + text('allRequested') + '</p>';
    const current = Math.min(visits, next.visits);
    const label = text('progress', { current: formatPoints(current), target: formatPoints(next.visits) });
    return '<h3>' + text(next.key) + '</h3><div class="l26-my-progress"><span id="l26-my-progress-label">' + label + '</span>' +
      '<progress aria-labelledby="l26-my-progress-label" value="' + L.esc(current) + '" max="' +
      L.esc(next.visits) + '"></progress></div><p>' +
      (next.status === 'available' ? text('ready') : text('moreVisits', { n: formatPoints(next.visits - visits) })) + '</p>';
  }

  async function showProfile(root, panel) {
    const result = await load(root, () => L.api('l26_my_profile'));
    if (!result) return;
    const { profile } = result;
    if (!profile) {
      if (result.error === 'closed') {
        panel.parentElement.removeAttribute('data-my-profile');
        return panel.remove();
      }
      panel.removeAttribute('aria-busy');
      panel.innerHTML = '<p role="status">' + L.esc(L.errorText(result)) + '</p>' + button('retry', 'data-profile-retry');
      panel.querySelector('button').onclick = () => {
        panel.setAttribute('aria-busy', 'true');
        panel.querySelector('button').disabled = true;
        void showProfile(root, panel);
      };
      return;
    }
    const identity = panel.parentElement.querySelector('.l26-my-identity');
    const title = L.titleChip?.(profile.representative_title);
    identity.innerHTML = L.avatar({ ...L.me, ...profile }, 112) + '<strong>' + L.esc(profile.nick) + (title ? ' ' + title : '') + '</strong>';
    const stat = (key, href) => {
      const body = '<strong>' + formatPoints(profile[key]) + '</strong><span>' + text(key) + '</span>';
      return href ? '<a href="#/' + href + '">' + body + '</a>' : '<span>' + body + '</span>';
    };
    const nick = encodeURIComponent(profile.nick);
    panel.removeAttribute('aria-busy');
    panel.innerHTML = '<div class="l26-follow-stats">' +
      stat('posts', L.open('profile2') ? 'me' : '') + stat('followers', 'followers/' + nick) +
      stat('following', 'following/' + nick) + '</div>';
  }

  function renderAccess(root) {
    const member = L.me;
    const label = (ko, en, ja = en, zh = en) => ({ ko, en, ja, zh }[L.lang] || en);
    root.className = 'l26-access';
    if (!member.access?.locked) {
      if (!member.access?.entry_verified) {
        root.innerHTML = '<h1>' + L.esc(L.t('nav.l26_my')) + '</h1><section class="shell-card"><p>' +
          L.t('l26Access.active') + '</p><a class="btn" href="#/' + (L.open('l26_shell') ? 'l26_my' : 'me') + '">' +
          L.esc(L.t('nav.me')) + '</a></section>';
        return;
      }
      root.innerHTML = '<h1>' + label('입장 인증 완료', 'Entry verified', '入場認証完了', '入场验证完成') + '</h1>' +
        '<section class="shell-card"><p>' + label('계정 잠금이 풀렸어요. 투표와 세트 리뷰는 각 영업일과 세트의 참여 조건이 적용돼요.',
          'Your account is unlocked. Voting and set reviews follow their own eligibility rules.', 'アカウントの制限が解除されました。投票とセット評価にはそれぞれ参加条件があります。', '账号已解锁。投票和演出评价仍需符合各自的参与条件。') +
        '</p><a class="btn btn-hot" href="#/' + (L.open('l26_shell') ? 'l26_my' : 'me') + '">' +
        label('내 라운지 열기', 'Open my Lounge', 'マイラウンジを開く', '打开我的休息室') + '</a></section>';
      return;
    }
    root.innerHTML = '<h1>' + label('입장 인증이 필요해요', 'Verify your entry', '入場認証が必要です', '需要入场验证') + '</h1>' +
      '<section class="shell-card"><p class="muted">' +
      (member.access.signup_method === 'kakao'
        ? label('카카오로 가입 · 입구에서 신분증 확인', 'Joined with Kakao · ID check at the door', 'Kakaoで登録済み · 入口で身分証確認', '已通过 Kakao 注册 · 入口查验证件')
        : member.access.phone_verified === false
          ? label('가입 완료 · 성인 여부는 매장에서 확인', 'Signed up · Age confirmation at the club', '登録済み · 年齢は店内で確認します', '已注册 · 年龄在店内核验')
          : label('휴대폰 인증 완료 · 성인 여부는 입구에서 확인', 'Phone verified · Age confirmation at the door', '携帯電話認証済み · 年齢は入口で確認します', '手机已验证 · 年龄由入口安保核验')) + '</p><p><strong>' +
      L.esc(L.t('core.lockedHint')) + '</strong></p><p>' +
      label('직원이나 경호팀에 실제 신분증과 입장 QR을 보여 주세요. 인증 후 글쓰기, HYPE, 메시지, 포인트와 혜택을 이용할 수 있어요. 인증 전에도 오늘 밤·피드·DJ·프로필은 둘러볼 수 있어요.',
        'Show your ID and Entry QR to staff or a door guard. After verification you can post, send HYPE, message, earn points, and use benefits. Until then you can still browse Tonight, the feed, DJs and profiles.', 'スタッフまたは入口の警備担当者に身分証と入場QRを提示してください。認証後は投稿、HYPE、メッセージ、ポイント、特典を利用できます。認証前でも今夜・フィード・DJ・プロフィールは閲覧できます。', '请向工作人员或入口安保出示实体证件和入场二维码。验证后可发帖、HYPE、发消息、获取积分和使用权益。验证前也可浏览今晚、动态、DJ 和个人主页。') +
      '</p><div class="l26-access-actions">' +
      (L.open('l26_entry') ? button('entry', 'data-my-qr', true) :
        '<span class="muted">' + label('입장 QR을 지금 발급할 수 없어요.', 'Entry QR is currently unavailable.', '現在、入場QRを発行できません。', '目前无法生成入场二维码。') + '</span>') +
      '<button class="btn" type="button" data-refresh>' + label('인증 상태 확인', 'Check verification', '認証状況を確認', '查看验证状态') + '</button></div>' +
      '<p data-access-status role="status" hidden></p></section><section class="shell-card"><p>' +
      label('인증 전에는 DJ나 공식 계정을 팔로우하고 월드컵을 보상 없이 즐길 수 있어요.',
        'While you wait, follow DJs or the official account and play the bracket for practice.', '認証前はDJや公式アカウントをフォローし、報酬なしでトーナメントを練習できます。', '验证前可关注DJ或官方账号，并参加无奖励的锦标赛练习。') +
      '</p><div class="l26-access-actions"><a class="btn" href="#/djs">' + label('DJ 찾기', 'Find DJs', 'DJを探す', '查找DJ') +
      '</a><a class="btn" href="#/cup">' + label('월드컵 연습', 'Practice bracket', 'トーナメントの練習', '练习锦标赛') +
      '</a><button class="btn" type="button" data-official hidden></button></div></section>' +
      '<div class="l26-access-actions"><a class="shell-link" href="#/me/settings">' + label('계정 설정', 'Account settings', 'アカウント設定', '账号设置') +
      '</a><button class="shell-link" type="button" data-logout>' + label('로그아웃', 'Log out', 'ログアウト', '退出登录') + '</button></div>';
    const qr = root.querySelector('[data-my-qr]');
    if (qr) qr.onclick = () => openMembershipEntryQr(qr);
    const refresh = root.querySelector('[data-refresh]');
    const statusNode = root.querySelector('[data-access-status]');
    const official = root.querySelector('[data-official]');
    const live = () => root.isConnected && L.me?.id === member.id;
    function displayOfficial(following) {
      official.hidden = false;
      official.textContent = following ? label('공식 계정 팔로우 취소', 'Unfollow official account', '公式アカウントのフォローを解除', '取消关注官方账号') :
        label('공식 계정 팔로우', 'Follow official account', '公式アカウントをフォロー', '关注官方账号');
      official.onclick = async () => {
        official.disabled = true;
        const data = await L.api(following ? 'l26_official_unfollow' : 'l26_official_follow');
        if (!live()) return;
        official.disabled = false;
        if (data.ok) displayOfficial(data.following);
        else L.toast(L.errorText(data));
      };
    }
    // 친구 초대로 가입한 손님: 언제까지 입장하면 포인트를 받는지 알려 준다
    if (L.open('l26_friend_invite')) L.api('l26_friend_my').then(data => {
      const title = root.querySelector('h1');
      if (!live() || !data?.invited_by || !title) return;
      const note = document.createElement('p');
      note.className = 'l26-friend-note';
      note.textContent = L.t('l26my.friendInvitedBy', { nick: data.invited_by.nick, date: shortDate(data.invited_by.until), points: data.reward });
      title.after(note);
    });
    if (L.open('l26_follow_counts')) L.api('l26_official_status').then(data => {
      if (live() && data.ok) displayOfficial(data.following);
    });
    root.querySelector('[data-logout]').onclick = async () => {
      try { if (L.logoutPush) await L.logoutPush(); } catch (e) {}   // 공용 폰: 이 기기 푸시 끊기(me.js exit 와 같게)
      L.setToken('');
      L.me = null;
      L.go('login', { replace: true });
    };
    refresh.onclick = async () => {
      refresh.disabled = true;
      const data = await L.api('l26_access_status');
      if (!live()) return;
      refresh.disabled = false;
      if (data.ok && !data.access.locked) {
        L.me = { ...L.me, access: data.access };
        return L.route(null, true);
      }
      statusNode.hidden = false;
      statusNode.textContent = data.ok ? label('아직 입장 인증을 받지 않았어요.', 'Entry is still unverified.', '入場はまだ認証されていません。', '入场尚未验证。') : L.errorText(data);
    };
  }

  // 🧥 짐 보관: 맡긴 짐이 있으면 번호를 크게 보여 주고, 없으면 맡기는 방법을 알려 준다.
  async function coatCard(intro) {
    const card = document.createElement('section');
    card.className = 'l26-my-card l26-my-coat';
    card.hidden = true;
    intro.after(card);
    const result = await L.api('l26_coat_my');
    if (!card.isConnected || !result?.ok) return card.remove();
    const tags = (result.items || []).map(item => String(item.tag));
    card.innerHTML = '<h2>' + text('coat') + '</h2>' +
      (tags.length ? '<p class="l26-my-coat-tags"><span>' + text('coatTag') + '</span>' +
        tags.map(tag => '<strong>' + L.esc(tag) + '</strong>').join('') + '</p>' : '') +
      '<p class="muted">' + text(tags.length ? 'coatHeld' : 'coatNone') + '</p>' +
      '<button type="button" class="btn" data-coat-qr>' + text('coatQr') + '</button>';
    card.querySelector('[data-coat-qr]').onclick = event => openMembershipEntryQr(event.currentTarget);
    card.hidden = false;
  }

  // 🤝 친구 데려오기: 내 링크를 보내거나 QR로 보여 준다. 친구가 첫 입장 인증을 하면 둘 다 포인트.
  const friendLink = code => 'https://xn--2i0bl1s25d.site/lounge/#/signup?f=' + code;
  const shortDate = at => new Intl.DateTimeFormat(L.lang, { month: 'short', day: 'numeric', timeZone: 'Asia/Seoul' }).format(new Date(at));
  async function friendCard(intro) {
    const card = document.createElement('section');
    card.className = 'l26-my-card l26-my-friend';
    card.hidden = true;
    intro.after(card);
    const data = await L.api('l26_friend_my');
    if (!card.isConnected || !data?.ok || !data.code) return card.remove();
    const stat = (key, value) => '<li><strong>' + L.esc(String(value)) + '</strong><span>' + text(key) + '</span></li>';
    card.innerHTML = '<h2>' + text('friend') + '</h2><p>' + text('friendHelp', { points: data.reward }) + '</p>' +
      '<button type="button" class="btn btn-hot" data-friend-send>' + text('friendSend') + '</button>' +
      '<button type="button" class="btn" data-friend-qr aria-expanded="false">' + text('friendQr') + '</button>' +
      '<p class="l26-my-friend-msg" role="status" hidden></p><div class="l26-my-friend-qr" hidden></div>' +
      '<ul class="l26-my-friend-stats">' + stat('friendJoined', data.joined) + stat('friendEntered', data.entered) +
      stat('friendPoints', formatPoints(data.points) + 'P') + '</ul>' +
      '<p class="muted">' + text('friendMonth', { used: data.month_used, max: data.monthly, days: data.days }) + '</p>';
    const url = friendLink(data.code), message = card.querySelector('.l26-my-friend-msg');
    card.querySelector('[data-friend-send]').onclick = async () => {
      const words = L.t('l26my.friendShareText', { points: data.reward });
      try {
        if (L.canShare()) return await L.share({ title: 'GROOVE', text: words, url });
        await navigator.clipboard.writeText(words + ' ' + url);
        message.textContent = L.t('l26my.friendCopied');
        message.hidden = false;
      } catch (error) {
        if (error?.name === 'AbortError') return;
        message.textContent = url;   // 복사도 안 되면 주소를 그대로 보여 준다
        message.hidden = false;
      }
    };
    const toggle = card.querySelector('[data-friend-qr]'), box = card.querySelector('.l26-my-friend-qr');
    toggle.onclick = async () => {
      const show = box.hidden;
      if (show && !box.firstChild) {
        try {
          if (typeof window.qrcode !== 'function') await new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = '/assets/vendor/qrcode-generator-1.4.4.js';
            script.onload = resolve; script.onerror = reject;
            document.head.append(script);
          });
          const qr = window.qrcode(0, 'M');
          qr.addData(url); qr.make();
          box.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 4, scalable: true });
        } catch { return; }
      }
      box.hidden = !show;
      toggle.setAttribute('aria-expanded', String(show));
      toggle.textContent = L.t('l26my.' + (show ? 'friendQrHide' : 'friendQr'));
    };
    card.hidden = false;
  }

  async function renderMy(root) {
    if (L.me.access?.locked) return L.go('l26_access');
    const followers = L.open('l26_follow_counts');
    const membership = L.open('l26_return');
    const titles = L.open('l26_titles') && !L.previewMode();
    if (!membership && !followers && !titles) return legacy(root);
    const content = frame(root, L.esc(L.t('nav.l26_my')));
    const intro = membershipProfile(content, followers);
    if (titles) {
      content.insertAdjacentHTML('beforebegin', '<div data-my-titles></div>');
      void L.mountTitleCollection(root.querySelector('[data-my-titles]'));
    }
    if (L.open('l26_keep_view')) {
      intro.insertAdjacentHTML('afterend', '<div data-l26-keep-card></div>');
      void L.mountKeepCard?.(intro.nextElementSibling);
    }
    if (L.open('l26_friend_invite')) void friendCard(intro);
    if (L.open('l26_coat')) void coatCard(intro);
    if (followers) void showProfile(root, intro.querySelector('.l26-my-profile-stats'));
    const result = membership && await load(root, () => L.api('l26_return'));
    if (membership && !result) return;
    if (result?.error === 'closed' && !followers && !titles) return legacy(root);
    if (!membership || result.error === 'closed') {
      content.removeAttribute('aria-busy');
      content.innerHTML = '<div class="l26-my-links">' + link('djs', 'djs') +
        link('me/settings', 'settings') + '</div>';
      const data = await load(root, () => L.api('l26_benefits'));
      if (data?.ok && data.benefits.length) {
        content.querySelector('.l26-my-links').insertAdjacentHTML('afterbegin', link('l26_benefits', 'benefits'));
      }
      return;
    }
    content.removeAttribute('aria-busy');
    if (!result.ok) {
      showError(root, result);
      content.innerHTML = button('retry', 'data-my-retry');
      content.querySelector('button').onclick = () => renderMy(root);
      return;
    }

    const tier = L.membershipTier(result.membership_tier);
    const pointsHref = L.open('rewards') ? 'rewards' : L.open('shop') ? 'shop' : '';
    const badges = result.badges.map(key => '<li>' + text(key) + '</li>').join('');
    content.innerHTML =
      '<section class="l26-my-pass"' + (tier ? ' data-membership-tier="' + tier + '"' : '') + '><h2>GROOVE<br> MEMBERSHIP</h2>' +
      (tier ? '<span class="l26-my-tier">' + tier + '</span>' : '') +
      '<section class="l26-my-card l26-my-membership"><div class="l26-my-visit-count"><h2>' + text('visits') +
      '</h2><strong data-my-visits>' + formatPoints(result.visits) + '</strong></div>' +
      (result.vip_only ? '' : '<div class="l26-my-next"><h2>' + text('next') + '</h2>' +   // 방문 혜택은 VIP·VVIP 만 — 일반 회원에게는 안 보임 (2026-11-28)
      benefitProgress(result.next_benefit, result.visits) + link('l26_benefits', 'benefits') + '</div>') + '</section>' +
      // 포인트 칸을 누르면 바로 쓰는 곳(보상, 없으면 교환소)으로 간다
      (pointsHref ? '<a class="l26-my-card l26-my-points" href="#/' + pointsHref + '">' : '<section class="l26-my-card l26-my-points">') +
      '<h2>' + text('points') + '</h2><strong>' + formatPoints(result.points) + '</strong>' +
      (pointsHref ? '<span class="l26-my-points-go">' + text('usePoints') + L.icon('chevron', { size: 14 }) + '</span></a>' : '</section>') +
      '<div class="l26-my-awards"><h3>' + text('badges') + '</h3>' +
      (badges ? '<ul class="l26-my-badges">' + badges + '</ul>' : '<p>' + text('noBadges') + '</p>') + '</div></section>' +
      tierPerks(tier) +
      '<section class="l26-my-card"><h2>' + text('history') + '</h2><p class="muted">' + text('selfCheckinHelp') + '</p>' +
      visitHistory('verified', 'visits', result.entries, 'empty', result.next_before) +
      (Array.isArray(result.legacy_checkins)
        ? visitHistory('self', 'selfCheckins', result.legacy_checkins, 'noSelfCheckins', result.next_legacy_before) : '') + '</section>' +
      '<div class="l26-my-links">' + link('me', 'legacy') + '' +
      (L.open('rewards') && L.open('shop') ? link('shop', 'pointShop') : '') +
      link('djs', 'djs') + link('me/settings', 'settings') +
      (L.open('l26_dj_feedback') ? '<a class="btn" href="#/alerts/settings">' + L.esc(L.djReviewLabel('reminder')) + '</a>' : '') + '</div>';

    bindHistory(root, content, 'verified', result.next_before, 'before', 'entries', 'next_before');
    if (result.next_legacy_before) {
      bindHistory(root, content, 'self', result.next_legacy_before, 'legacy_before', 'legacy_checkins', 'next_legacy_before');
    }
  }

  function benefitAction(item, enabled, available, code) {
    switch (item.status) {
      case 'available':
        return available ? button('request', 'data-my-redeem="' + L.esc(item.key) + '"', true) : '';
      case 'vip_only':
        return '<p>' + text('vipOnlyCard') + '</p>';
      case 'locked':
        return '<p>' + text('qualify', { target: formatPoints(item.visits) }) + '</p>';
      case 'requested':
      case 'confirmed':
        return code ? '<p>' + text(item.status === 'confirmed' ? 'confirmed' : 'showCode') +
          ' <strong class="l26-my-code">' + L.esc(code) + '</strong></p>' : '<p>' + text('checkWithStaff') + '</p>';
      case 'used':
        return enabled ? link('l26_my', 'viewProgress') : link('me', 'legacy');
      case 'expired':
        return enabled ? link('l26_my', 'viewNext') : link('me', 'legacy');
      default:
        return '';
    }
  }

  function benefitCard(item, enabled) {
    const available = item.status === 'available' && enabled;
    const code = item.code && ['requested', 'confirmed'].includes(item.status);
    const deadline = item.expires_at
      ? text('expires', { date: new Date(item.expires_at + 9 * 3_600_000).toISOString().slice(0, 10) })
      : text('validity', { days: item.validity_days });
    const state = item.status === 'confirmed' ? 'available' : item.status;
    return '<article class="l26-my-card" data-benefit="' + L.esc(item.key) + '"><div class="l26-my-benefit-heading"><h2>' +
      text(item.key) + '</h2><p data-benefit-status="' + L.esc(state) + '">' + text(state) + '</p></div><p>' +
      text(item.condition) + '</p><p class="muted">' + deadline + '</p><div class="l26-my-benefit-action">' +
      benefitAction(item, enabled, available, code && item.code) + '</div></article>';
  }

  async function renderBenefits(root) {
    const content = frame(root, text('benefits'));
    const data = await load(root, () => L.api('l26_benefits'));
    if (!data) return;
    content.removeAttribute('aria-busy');
    if (!data.ok) {
      showError(root, data);
      content.innerHTML = button('retry', 'data-my-retry');
      content.querySelector('button').onclick = () => renderBenefits(root);
      return;
    }
    content.innerHTML = '<div class="l26-my-links">' +
      link(L.open('l26_shell') && L.open('l26_return') ? 'l26_my' : 'me', 'legacy') +
      button('refresh', 'data-my-refresh') + '</div>' +
      (data.benefits.map(item => benefitCard(item, data.enabled)).join('') || '<p>' + text('noBenefits') + '</p>');
    content.querySelector('[data-my-refresh]').onclick = () => renderBenefits(root);
    content.querySelectorAll('[data-my-redeem]').forEach(control => {
      control.onclick = async () => {
        control.disabled = true;
        const result = await load(root, () => L.api('l26_redeem', { benefit: control.dataset.myRedeem }));
        if (!result) return;
        if (result.preview === true) {
          control.disabled = false;
          return L.toast(L.t('core.previewBenefit'));
        }
        if (result.ok) return renderBenefits(root);
        control.disabled = false;
        showError(root, result);
      };
    });
  }

  L.i18n({
    ko: { 'l26Access.active': '내 계정을 이용할 수 있어요.' },
    en: { 'l26Access.active': 'Your account is active.' },
    ja: { 'l26Access.active': 'アカウントをご利用いただけます。' },
    zh: { 'l26Access.active': '账号已启用。' }
  });
  L.screen('l26_access', { title: 'nav.l26_my', nav: 'me', auth: true, render: renderAccess });
  L.screen('l26_my', { title: 'nav.l26_my', auth: true, keepScroll: true, render: renderMy });
  L.screen('l26_benefits', { title: 'l26my.benefits', nav: 'me', auth: true, render: renderBenefits });
})(window.Lounge);
