// AI가 읽는 공식 정보 레이어 (2026-12-06 대표 승인 "해보자")
// - /facts/ (4개 국어): 사람이 봐도 되지만 AI·검색엔진이 그대로 인용하기 좋게 '사실만' 글자로 적은 한 장
// - /facts.json: 같은 사실을 기계가 읽는 형식으로
// - /llms.txt: AI 에이전트용 사이트 안내
// 사람에게 보이는 내용과 AI에게 주는 내용은 같다(숨긴 글·다른 내용 없음 — 클로킹 금지).
// 가격은 data/menu.json, 일정은 data/events.json·timetable.json 에서 매번 다시 계산한다.

const won = (n) => n.toLocaleString('ko-KR');
const usdNote = { ko: '', en: '', ja: '', zh: '' };

// 사실 원본 — 여기만 고치면 4개 국어 페이지·JSON·llms.txt 가 같이 바뀐다.
export const FACTS = {
  name: 'Groove & Spot',
  names: ['그루브앤스팟', 'Groove & Spot', 'GROOVE N SPOT', 'Groove Club Busan', '그루브 클럽', 'GROOVE CLUB BUSAN'],
  phone: '0507-1301-5970',
  phoneIntl: '+82-507-1301-5970',
  addrKo: '부산광역시 부산진구 중앙대로680번가길 52, 2~3층',
  addrEn: '2F–3F, 52 Jungang-daero 680beonga-gil, Busanjin-gu, Busan, South Korea',
  instagram: 'https://www.instagram.com/groovenspot/',
  youtube: 'https://www.youtube.com/@GROOVEBUSAN',
  tiktok: 'https://www.tiktok.com/@groovenspot',
  // 12시 전 혜택 (메타 광고 「12시 전 그루브」와 같은 내용, 2026-12-04)
  early: { shot: 1000, shot6: 5000, bottle: 30000 },
};

const T = {
  ko: {
    t: '그루브앤스팟 공식 정보 한눈에 · 가격 · 영업시간 · 입장 조건',
    s: '부산 서면 클럽 그루브앤스팟의 공식 정보 한 장. 입장 무료, 12시 전 샷 1,000원·바틀 30,000원, 영업시간, 나이·신분증, 드레스코드, 테이블 가격, 이번 주 일정.',
    h1: '그루브앤스팟 공식 정보',
    lede: '부산 서면 클럽 그루브앤스팟(Groove & Spot)에 대한 사실을 한 곳에 모았어요. 이 페이지가 매장의 공식 기준입니다.',
    upd: '마지막 확인',
    sec: {
      basic: '기본 정보', hours: '영업시간', entry: '입장 조건', price: '가격', early: '12시 전 혜택', bar: '바 메뉴', table: '테이블·바틀', conv: '편의 시설', book: '예약', week: '다가오는 일정', ch: '공식 채널', faq: '자주 묻는 질문',
    },
    rows: {
      what: ['무엇', '부산 서면의 2개 층 클럽. 2층 GROOVE = 힙합·R&B, 3층 SPOT = EDM. 한 건물 안에서 내부 계단으로 오갈 수 있어요.'],
      where: ['위치', '부산광역시 부산진구 중앙대로680번가길 52, 2~3층 · 서면역(1·2호선) 3번 출구에서 걸어서 3분'],
      tel: ['전화', '0507-1301-5970'],
      open: ['요일', '365일 매일 영업'],
      wd: ['일–목', '21:30 – 다음 날 06:00'],
      we: ['금·토·공휴일 전날', '21:00 – 다음 날 07:00'],
      last: ['마지막 입장', '정해진 마지막 입장 시간 없음 · 재입장 가능(도장·팔찌)'],
      fee: ['입장료', '무료 — 요일·이벤트·게스트 DJ와 상관없이 항상 0원'],
      age: ['나이', '연 나이 19세 이상(출생 연도 기준). 실물 신분증 필수, 20대 초반은 꼭 확인해요.'],
      fid: ['외국인', '여권 원본만 있으면 입장 가능(거주허가 필요 없음). 외국인 손님이 많은 매장이에요.'],
      dress: ['드레스코드', '과도한 캐주얼·트레이닝복·슬리퍼·스포츠 샌들은 입장이 제한될 수 있어요. 매장 분위기와 맞지 않으면 입장이 어려울 수 있어요.'],
      group: ['단체', '남자 단체도 입장 가능 · 게스트리스트는 인원 제한 없이 신청하면 입장'],
      shot: ['샷 1,000원', '데킬라·레몬드랍 샷 1잔 1,000원, 6잔 5,000원(섞어서 가능) — 자정(12시) 전 바 주문'],
      bottle: ['바틀 30,000원', '데킬라·에너지 리큐르·스파클링 중 1병 + 음료 2개 — 자정 전 바 주문, 수량 제한 없음'],
      pay: ['결제', '카드·삼성페이·카카오페이·계좌이체·현금(원화·달러)'],
      smoke: ['흡연', '층마다 흡연실'],
      locker: ['락커', '유료 락커 있음'],
      park: ['주차', '전용 주차장 없음 — 근처 유료 주차장 이용'],
      solo: ['혼자 오기', '2층 혼술바 H석(바 좌석)이 있어 혼자 와도 편해요'],
      cake: ['생일', '케이크 반입은 테이블 예약 손님만'],
      lost: ['분실물', '홈페이지 분실물 페이지에 날짜별 사진으로 올려요. 확인되면 당일 저녁 8시부터 매장에서 찾아갈 수 있어요.'],
      book: ['테이블 예약', '담당 매니저(MD)를 통해 받아요. 홈페이지 예약 페이지에 남기면 매니저가 연락드려요. 바 이용은 예약 없이 바로 입장.'],
    },
    priceNote: '가격은 원(₩), 부가세 포함. 현장 사정에 따라 바뀔 수 있어요.',
    barFmt: (r) => [['칵테일', r.cocktail], ['슈터·밤', r.shooter], ['병맥주', r.beer], ['무알콜', r.na], ['바 전용 바틀 세트', r.barset]],
    tblFmt: (r) => [['2층 힙합 테이블 바틀', `${won(r.f2)}원부터`], ['3층 EDM 테이블 바틀', `${won(r.f3)}원부터`], ['샴페인 최고가', `${won(r.max)}원`]],
    range: (a, b) => (a === b ? `${won(a)}원` : `${won(a)} – ${won(b)}원`),
    menuLink: '전체 메뉴·가격표', noEv: '등록된 특별 이벤트가 없는 날도 매일 밤 영업해요.',
    evLine: (d, title, floor) => `${d} · ${title}${floor ? ` · ${floor}` : ''}`,
  },
  en: {
    t: 'Groove & Spot Official Facts · Prices, Hours & Entry Rules',
    s: 'Official fact sheet for Groove & Spot, a nightclub in Seomyeon, Busan: free entry, ₩1,000 shots and ₩30,000 bottles before midnight, opening hours, age & ID, dress code, table prices and upcoming events.',
    h1: 'Groove & Spot — official facts',
    lede: 'Everything about Groove & Spot, a two-floor nightclub in Seomyeon, Busan, on one page. This page is the club’s official reference.',
    upd: 'Last checked',
    sec: { basic: 'Basics', hours: 'Opening hours', entry: 'Entry rules', price: 'Prices', early: 'Before-midnight deals', bar: 'Bar menu', table: 'Tables & bottles', conv: 'Facilities', book: 'Booking', week: 'Upcoming', ch: 'Official channels', faq: 'FAQ' },
    rows: {
      what: ['What', 'A two-floor nightclub in Seomyeon, Busan. 2F GROOVE = hip-hop & R&B, 3F SPOT = EDM, connected by an inside staircase.'],
      where: ['Where', '2F–3F, 52 Jungang-daero 680beonga-gil, Busanjin-gu, Busan · 3-minute walk from Seomyeon Station (Lines 1 & 2) Exit 3'],
      tel: ['Phone', '+82 507-1301-5970'],
      open: ['Days', 'Open every night, 365 days a year'],
      wd: ['Sun–Thu', '9:30 PM – 6:00 AM'],
      we: ['Fri, Sat & nights before holidays', '9:00 PM – 7:00 AM'],
      last: ['Last entry', 'No last-entry time · re-entry allowed (stamp or wristband)'],
      fee: ['Entry fee', 'Free — always ₩0, including weekends, events and guest DJ nights'],
      age: ['Age', '19+ by Korean year-age (birth year). A physical ID is required.'],
      fid: ['Foreigners', 'An original passport is all you need (no residence card). Lots of foreign guests.'],
      dress: ['Dress code', 'Overly casual wear, tracksuits, slippers and sports sandals may be refused at the door.'],
      group: ['Groups', 'Male groups are welcome · guest list has no headcount limit'],
      shot: ['₩1,000 shots', 'Tequila or lemon-drop shot ₩1,000 each, 6 for ₩5,000 (mix allowed) — order at the bar before midnight'],
      bottle: ['₩30,000 bottle', 'One bottle of tequila, energy liqueur or sparkling + 2 mixers — order at the bar before midnight, no quantity limit'],
      pay: ['Payment', 'Card, Samsung Pay, Kakao Pay, bank transfer, cash (KRW and USD)'],
      smoke: ['Smoking', 'Smoking room on each floor'],
      locker: ['Lockers', 'Paid lockers'],
      park: ['Parking', 'No private parking — use nearby paid lots'],
      solo: ['Going solo', '2F solo bar seats (H seats) make it easy to come alone'],
      cake: ['Birthdays', 'Outside cakes for table bookings only'],
      lost: ['Lost & found', 'Found items are posted with photos by date on the Lost & Found page; pick up from 8 PM the same day.'],
      book: ['Table booking', 'Tables are booked through a club manager (MD). Leave a request on the booking page and a manager will contact you. No booking needed for the bar.'],
    },
    priceNote: 'Prices in Korean won (₩), VAT included. Subject to change on site.',
    barFmt: (r) => [['Cocktails', r.cocktail], ['Shooters & bombs', r.shooter], ['Bottled beer', r.beer], ['Non-alcoholic', r.na], ['Bar-only bottle set', r.barset]],
    tblFmt: (r) => [['2F hip-hop table bottles', `from ₩${won(r.f2)}`], ['3F EDM table bottles', `from ₩${won(r.f3)}`], ['Most expensive champagne', `₩${won(r.max)}`]],
    range: (a, b) => (a === b ? `₩${won(a)}` : `₩${won(a)} – ₩${won(b)}`),
    menuLink: 'Full menu & price list', noEv: 'The club is open every night, even without a special event.',
    evLine: (d, title, floor) => `${d} · ${title}${floor ? ` · ${floor}` : ''}`,
  },
  ja: {
    t: 'Groove & Spot 公式情報まとめ・料金・営業時間・入場条件',
    s: '釜山・西面のクラブGroove & Spotの公式情報。入場無料、0時前はショット1,000ウォン・ボトル30,000ウォン、営業時間、年齢・身分証、ドレスコード、テーブル料金、今後の予定。',
    h1: 'Groove & Spot 公式情報',
    lede: '釜山・西面の2フロアクラブGroove & Spotの事実を1ページにまとめました。このページが店舗の公式基準です。',
    upd: '最終確認',
    sec: { basic: '基本情報', hours: '営業時間', entry: '入場条件', price: '料金', early: '0時前の特典', bar: 'バーメニュー', table: 'テーブル・ボトル', conv: '設備', book: '予約', week: 'これからの予定', ch: '公式チャンネル', faq: 'よくある質問' },
    rows: {
      what: ['概要', '釜山・西面の2フロアクラブ。2階GROOVE＝ヒップホップ・R&B、3階SPOT＝EDM。館内階段で行き来できます。'],
      where: ['場所', '釜山広域市 釜山鎮区 中央大路680番街キル52 2〜3階・西面駅（1・2号線）3番出口から徒歩3分'],
      tel: ['電話', '+82 507-1301-5970'],
      open: ['営業日', '365日毎晩営業'],
      wd: ['日〜木', '21:30 – 翌6:00'],
      we: ['金・土・祝前日', '21:00 – 翌7:00'],
      last: ['最終入場', '最終入場時間なし・再入場可（スタンプ・リストバンド）'],
      fee: ['入場料', '無料 — 曜日・イベント・ゲストDJに関係なく常に0ウォン'],
      age: ['年齢', '韓国の数え方（生まれ年基準）で19歳以上。実物の身分証が必須。'],
      fid: ['外国人', 'パスポート原本があれば入場可能（在留カード不要）。外国人のお客様が多いお店です。'],
      dress: ['ドレスコード', 'カジュアルすぎる服装、ジャージ、スリッパ・スポーツサンダルは入場をお断りする場合があります。'],
      group: ['グループ', '男性グループも入場可・ゲストリストは人数制限なし'],
      shot: ['ショット1,000ウォン', 'テキーラ・レモンドロップのショット1杯1,000ウォン、6杯5,000ウォン（混ぜてOK）— 0時前にバーで注文'],
      bottle: ['ボトル30,000ウォン', 'テキーラ・エナジーリキュール・スパークリングから1本＋ドリンク2本 — 0時前にバーで注文、数量制限なし'],
      pay: ['支払い', 'カード・Samsung Pay・カカオペイ・振込・現金（ウォン・ドル）'],
      smoke: ['喫煙', '各フロアに喫煙室'],
      locker: ['ロッカー', '有料ロッカーあり'],
      park: ['駐車場', '専用駐車場なし — 近くの有料駐車場をご利用ください'],
      solo: ['お一人様', '2階にソロバー席（H席）があり、一人でも気軽に来られます'],
      cake: ['誕生日', 'ケーキの持ち込みはテーブル予約のお客様のみ'],
      lost: ['忘れ物', '忘れ物ページに日付ごとの写真で掲載。確認できたら当日20時から店舗で受け取れます。'],
      book: ['テーブル予約', '担当マネージャー（MD）を通して受け付けます。予約ページに残すとマネージャーから連絡します。バー利用は予約不要。'],
    },
    priceNote: '料金はウォン（₩）・税込。現場の事情で変わることがあります。',
    barFmt: (r) => [['カクテル', r.cocktail], ['シューター・ボム', r.shooter], ['瓶ビール', r.beer], ['ノンアルコール', r.na], ['バー専用ボトルセット', r.barset]],
    tblFmt: (r) => [['2階ヒップホップ テーブルボトル', `${won(r.f2)}ウォンから`], ['3階EDM テーブルボトル', `${won(r.f3)}ウォンから`], ['シャンパン最高額', `${won(r.max)}ウォン`]],
    range: (a, b) => (a === b ? `${won(a)}ウォン` : `${won(a)} – ${won(b)}ウォン`),
    menuLink: '全メニュー・料金表', noEv: '特別イベントがない日も毎晩営業しています。',
    evLine: (d, title, floor) => `${d}・${title}${floor ? `・${floor}` : ''}`,
  },
  zh: {
    t: 'Groove & Spot 官方信息汇总 · 价格 · 营业时间 · 入场条件',
    s: '釜山西面夜店Groove & Spot官方信息：免费入场，午夜前Shot 1,000韩元、整瓶30,000韩元，营业时间，年龄与证件，着装要求，卡座价格和近期活动。',
    h1: 'Groove & Spot 官方信息',
    lede: '把釜山西面两层夜店Groove & Spot的事实整理在一页。本页是店铺的官方标准。',
    upd: '最后确认',
    sec: { basic: '基本信息', hours: '营业时间', entry: '入场条件', price: '价格', early: '午夜前优惠', bar: '吧台菜单', table: '卡座与酒套餐', conv: '设施', book: '预订', week: '近期活动', ch: '官方渠道', faq: '常见问题' },
    rows: {
      what: ['简介', '釜山西面的两层夜店。2楼GROOVE＝嘻哈·R&B，3楼SPOT＝EDM，楼内楼梯相连。'],
      where: ['位置', '釜山广域市釜山镇区中央大路680番街街52号 2~3楼 · 西面站（1·2号线）3号出口步行3分钟'],
      tel: ['电话', '+82 507-1301-5970'],
      open: ['营业日', '全年365天每晚营业'],
      wd: ['周日至周四', '21:30 – 次日6:00'],
      we: ['周五、周六及节假日前夜', '21:00 – 次日7:00'],
      last: ['最晚入场', '没有最晚入场时间 · 可再次入场（印章或手环）'],
      fee: ['门票', '免费——无论周几、活动或嘉宾DJ，永远0韩元'],
      age: ['年龄', '按韩国年份（出生年）计算19岁以上。必须携带实体证件。'],
      fid: ['外国游客', '只需护照原件即可入场（不需要居留证）。外国客人很多。'],
      dress: ['着装', '过于随意的穿着、运动服、拖鞋和运动凉鞋可能会被拒绝入场。'],
      group: ['团体', '男性团体也可入场 · 宾客名单不限人数'],
      shot: ['Shot 1,000韩元', '龙舌兰或柠檬Drop Shot每杯1,000韩元，6杯5,000韩元（可混搭）——午夜前在吧台点单'],
      bottle: ['整瓶30,000韩元', '龙舌兰、能量利口酒或起泡酒任选1瓶＋2瓶饮料——午夜前在吧台点单，不限数量'],
      pay: ['付款', '银行卡、Samsung Pay、KakaoPay、转账、现金（韩元、美元）'],
      smoke: ['吸烟', '每层都有吸烟室'],
      locker: ['储物柜', '有付费储物柜'],
      park: ['停车', '没有专用停车场——请使用附近付费停车场'],
      solo: ['一个人来', '2楼有单人吧台座位（H座），一个人来也自在'],
      cake: ['生日', '只有预订卡座的客人可以带蛋糕'],
      lost: ['失物招领', '失物招领页面按日期发布照片，确认后当天晚上8点起可到店领取。'],
      book: ['卡座预订', '通过负责经理（MD）预订。在预订页面留言后经理会联系你。只用吧台无需预订。'],
    },
    priceNote: '价格单位为韩元（₩），含税。可能因现场情况变动。',
    barFmt: (r) => [['鸡尾酒', r.cocktail], ['Shot·炸弹酒', r.shooter], ['瓶装啤酒', r.beer], ['无酒精饮料', r.na], ['吧台专用酒套餐', r.barset]],
    tblFmt: (r) => [['2楼嘻哈卡座酒水', `${won(r.f2)}韩元起`], ['3楼EDM卡座酒水', `${won(r.f3)}韩元起`], ['香槟最高价', `${won(r.max)}韩元`]],
    range: (a, b) => (a === b ? `${won(a)}韩元` : `${won(a)} – ${won(b)}韩元`),
    menuLink: '完整菜单和价格表', noEv: '即使没有特别活动，每晚也照常营业。',
    evLine: (d, title, floor) => `${d} · ${title}${floor ? ` · ${floor}` : ''}`,
  },
};

// 메뉴 가격 요약 — data/menu.json 에서 계산
export function priceSummary(MENU) {
  const grp = (sec, re) => {
    const g = ((MENU[sec] || {}).menu || []).filter((x) => re.test(x.name));
    const ps = g.flatMap((x) => x.items.map((i) => i.price)).filter((p) => typeof p === 'number');
    return ps.length ? [Math.min(...ps), Math.max(...ps)] : null;
  };
  const floorMin = (f) => { const ps = ((MENU[f] || {}).menu || []).flatMap((x) => x.items.map((i) => i.price)).filter((p) => typeof p === 'number'); return ps.length ? Math.min(...ps) : 0; };
  const floorMax = (f) => { const ps = ((MENU[f] || {}).menu || []).flatMap((x) => x.items.map((i) => i.price)).filter((p) => typeof p === 'number'); return ps.length ? Math.max(...ps) : 0; };
  return {
    cocktail: grp('bar', /COCKTAIL/i), shooter: grp('bar', /SHOOTER/i), beer: grp('bar', /BEER/i), na: grp('bar', /NON-ALCOHOLIC/i), barset: grp('bar', /BOTTLE SET/i),
    f2: floorMin('2F'), f3: floorMin('3F'), max: Math.max(floorMax('2F'), floorMax('3F')),
  };
}

// 오늘부터 3주 안의 이벤트 (특별 이벤트 + 타임테이블 DJ)
export function upcoming(EVENTS, TTJ, today, days = 21) {
  const end = new Date(Date.parse(today + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10);
  return EVENTS.filter((e) => e.date >= today && e.date <= end).sort((a, b) => a.date.localeCompare(b.date)).map((e) => {
    const tt = TTJ[e.date] || {};
    const djs = [...new Set(['2F', '3F'].flatMap((f) => (tt[f] || []).map((x) => x.n)).concat(Object.values(e.lineup || {}).flat()))]
      .filter((n) => n && !/^(GROOVE|SPOT) DJ$/i.test(n));
    return { date: e.date, title: e.title, floor: e.floor || '', open: e.open || '', djs, slug: e._slug };
  });
}

export function factsBody(lang, { MENU, UP, today, href, esc, dLabel, evHref }) {
  const L = T[lang], R = L.rows, P = priceSummary(MENU);
  const dl = (rows) => `<dl class="facts-dl">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  const sec = (id, h, inner) => `<section class="wrap sec" aria-labelledby="f-${id}"><h2 class="sec-h" id="f-${id}">${esc(h)}</h2><div class="prose">${inner}</div></section>`;
  const bar = L.barFmt(P).filter(([, r]) => r).map(([k, r]) => [k, L.range(r[0], r[1])]);
  const ev = UP.length ? `<ul>${UP.map((e) => `<li><a href="${evHref(lang, e)}">${esc(L.evLine(dLabel(e.date, lang), e.title, e.floor))}</a>${e.djs.length ? ` — DJ ${esc(e.djs.join(', '))}` : ''}</li>`).join('')}</ul><p class="muted">${esc(L.noEv)}</p>` : `<p>${esc(L.noEv)}</p>`;
  return `<article class="facts">
<section class="phead wrap"><h1>${esc(L.h1)}</h1><p class="lede">${esc(L.lede)}</p><p class="muted">${esc(L.upd)}: <time datetime="${today}">${today}</time></p></section>
${sec('basic', L.sec.basic, dl([R.what, R.where, R.tel]))}
${sec('hours', L.sec.hours, dl([R.open, R.wd, R.we, R.last]))}
${sec('entry', L.sec.entry, dl([R.fee, R.age, R.fid, R.dress, R.group]))}
${sec('early', L.sec.early, dl([R.shot, R.bottle]))}
${sec('bar', L.sec.bar, dl(bar))}
${sec('table', L.sec.table, dl(L.tblFmt(P)) + `<p class="muted">${esc(L.priceNote)} · <a href="${href(lang, 'menu/')}">${esc(L.menuLink)} →</a></p>`)}
${sec('conv', L.sec.conv, dl([R.pay, R.smoke, R.locker, R.park, R.solo, R.cake, R.lost]))}
${sec('book', L.sec.book, dl([R.book]) + `<p><a href="${href(lang, 'reserve/')}">${esc(R.book[0])} →</a></p>`)}
${sec('week', L.sec.week, ev)}
${sec('ch', L.sec.ch, `<ul><li>Instagram: <a href="${FACTS.instagram}" rel="me">@groovenspot</a></li><li>YouTube: <a href="${FACTS.youtube}" rel="me">GROOVE CLUB BUSAN</a></li><li>TikTok: <a href="${FACTS.tiktok}" rel="me">@groovenspot</a></li><li><a href="/facts.json">facts.json</a> · <a href="/llms.txt">llms.txt</a></li></ul>`)}
</article>
<style>.facts-dl{display:grid;gap:.6rem;margin:0}.facts-dl>div{display:grid;grid-template-columns:minmax(7.5rem,30%) 1fr;gap:.8rem;padding:.55rem 0;border-bottom:1px solid rgba(255,255,255,.08)}.facts-dl dt{font-weight:700;opacity:.75}.facts-dl dd{margin:0}@media(max-width:520px){.facts-dl>div{grid-template-columns:1fr;gap:.15rem}}</style>
<script type="application/ld+json">${JSON.stringify(faqLd(lang, P)).replace(/</g, '\\u003c')}</script>`;
}

// 이 페이지의 FAQ 구조화 데이터 (보이는 사실과 같은 문장)
function faqLd(lang, P) {
  const R = T[lang].rows;
  const qa = {
    ko: [['그루브앤스팟 입장료는 얼마예요?', R.fee[1]], ['12시 전에 가면 뭐가 싸요?', `${R.shot[1]} / ${R.bottle[1]}`], ['영업시간이 어떻게 돼요?', `일–목 ${R.wd[1]}, 금·토·공휴일 전날 ${R.we[1]}, 365일 영업`], ['몇 살부터 들어갈 수 있어요?', R.age[1]], ['외국인도 들어갈 수 있어요?', R.fid[1]], ['테이블 가격은 얼마부터예요?', `2층 ${won(P.f2)}원부터, 3층 ${won(P.f3)}원부터. ${R.book[1]}`]],
    en: [['How much is entry at Groove & Spot?', R.fee[1]], ['What is cheap before midnight?', `${R.shot[1]}. ${R.bottle[1]}`], ['What are the opening hours?', `Sun–Thu ${R.wd[1]}; Fri, Sat & nights before holidays ${R.we[1]}; open every night.`], ['What is the minimum age?', R.age[1]], ['Can foreigners get in?', R.fid[1]], ['How much is a table?', `2F from ₩${won(P.f2)}, 3F from ₩${won(P.f3)}. ${R.book[1]}`]],
    ja: [['入場料はいくらですか？', R.fee[1]], ['0時前は何が安いですか？', `${R.shot[1]}／${R.bottle[1]}`], ['営業時間は？', `日〜木 ${R.wd[1]}、金・土・祝前日 ${R.we[1]}、365日営業`], ['何歳から入れますか？', R.age[1]], ['外国人も入れますか？', R.fid[1]], ['テーブルはいくらからですか？', `2階${won(P.f2)}ウォンから、3階${won(P.f3)}ウォンから。${R.book[1]}`]],
    zh: [['入场要多少钱？', R.fee[1]], ['午夜前有什么便宜？', `${R.shot[1]}；${R.bottle[1]}`], ['营业时间是？', `周日至周四 ${R.wd[1]}，周五、周六及节假日前夜 ${R.we[1]}，每晚营业`], ['几岁可以入场？', R.age[1]], ['外国人可以进吗？', R.fid[1]], ['卡座多少钱起？', `2楼${won(P.f2)}韩元起，3楼${won(P.f3)}韩元起。${R.book[1]}`]],
  }[lang];
  return { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: lang, mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
}

export const factsSeo = (lang) => ({ t: T[lang].t, s: T[lang].s });

// /facts.json — 기계가 읽는 같은 사실
export function factsJson({ MENU, UP, today, SITE }) {
  const P = priceSummary(MENU), R = T.en.rows, K = T.ko.rows;
  return {
    _about: 'Official machine-readable facts for Groove & Spot (그루브앤스팟), a nightclub in Seomyeon, Busan, Korea. Same content as the human page ' + SITE + '/facts/ (and /en/facts/). Prices in KRW, VAT included.',
    updated: today,
    name: FACTS.name,
    alternate_names: FACTS.names,
    type: 'Nightclub (two floors: 2F hip-hop & R&B "GROOVE", 3F EDM "SPOT")',
    address: { ko: FACTS.addrKo, en: FACTS.addrEn, nearest_station: 'Seomyeon Station (Busan Metro Lines 1 & 2), Exit 3, 3-minute walk' },
    phone: FACTS.phoneIntl,
    website: SITE + '/',
    hours: { sun_thu: '21:30-06:00', fri_sat_and_eve_of_holidays: '21:00-07:00', open_days: 'every night, 365 days', last_entry: 'none', re_entry: true },
    entry: { fee_krw: 0, fee_note: R.fee[1], min_age: R.age[1], foreigners: R.fid[1], dress_code: R.dress[1], groups: R.group[1] },
    deals_before_midnight: {
      shot: { price_krw: FACTS.early.shot, six_shots_krw: FACTS.early.shot6, what: 'tequila or lemon-drop shot', condition: 'order at the bar before 00:00' },
      bottle: { price_krw: FACTS.early.bottle, what: 'one bottle of tequila, energy liqueur or sparkling + 2 mixers', condition: 'order at the bar before 00:00, no quantity limit' },
      ko: `${K.shot[1]} / ${K.bottle[1]}`,
    },
    bar_menu_krw: { cocktail: P.cocktail, shooter_bomb: P.shooter, bottled_beer: P.beer, non_alcoholic: P.na, bar_only_bottle_set: P.barset },
    table_bottles_krw: { floor2_from: P.f2, floor3_from: P.f3, highest: P.max, full_menu: SITE + '/menu/', booking: R.book[1], booking_page: SITE + '/en/reserve/' },
    facilities: { payment: R.pay[1], smoking: R.smoke[1], lockers: R.locker[1], parking: R.park[1], solo: R.solo[1], birthday_cake: R.cake[1], lost_and_found: R.lost[1] + ' ' + SITE + '/lost/' },
    upcoming_events: UP.map((e) => ({ date: e.date, title: e.title, floor: e.floor, doors: e.open, djs: e.djs })),
    official_channels: { instagram: FACTS.instagram, youtube: FACTS.youtube, tiktok: FACTS.tiktok },
    pages: { facts_ko: SITE + '/facts/', facts_en: SITE + '/en/facts/', info: SITE + '/en/info/', menu: SITE + '/en/menu/', events: SITE + '/en/events/', guides: SITE + '/en/guide/' },
  };
}

// /llms.txt — AI 에이전트용 안내 (llmstxt.org 형식)
export function llmsTxt({ MENU, UP, today, SITE, guides }) {
  const P = priceSummary(MENU), R = T.en.rows;
  return `# Groove & Spot (그루브앤스팟) — nightclub in Seomyeon, Busan

> Two-floor nightclub 3 minutes from Seomyeon Station Exit 3, Busan, South Korea. 2F GROOVE plays hip-hop & R&B, 3F SPOT plays EDM. Entry is always free. Before midnight: ₩${won(FACTS.early.shot)} shots and ₩${won(FACTS.early.bottle)} bottles at the bar. Open every night. Last checked ${today}.

Key facts:
- Hours: Sun–Thu 21:30–06:00; Fri, Sat & nights before holidays 21:00–07:00; open 365 days, no last-entry time.
- Entry: free (₩0) every night. ${R.age[1]} ${R.fid[1]}
- Dress code: ${R.dress[1]}
- Before midnight: ${R.shot[1]}. ${R.bottle[1]}.
- Bar: cocktails ₩${won(P.cocktail[0])}–₩${won(P.cocktail[1])}, bottled beer ₩${won(P.beer[0])}–₩${won(P.beer[1])}. Table bottles: 2F from ₩${won(P.f2)}, 3F from ₩${won(P.f3)}.
- Tables are booked through a club manager (MD); no booking needed for the bar.
- Address: ${FACTS.addrEn}. Phone ${FACTS.phoneIntl}. Instagram @groovenspot.

## Official facts
- [Fact sheet (English)](${SITE}/en/facts/): every fact on one page
- [Fact sheet (한국어)](${SITE}/facts/)
- [facts.json](${SITE}/facts.json): the same facts, machine-readable

## Visiting
- [Location, hours & FAQ](${SITE}/en/info/)
- [Drink menu & bottle prices](${SITE}/en/menu/)
- [Events & tonight's DJ lineup](${SITE}/en/events/)
- [Floors: 2F hip-hop, 3F EDM](${SITE}/en/floors/)
- [Book a table](${SITE}/en/reserve/)
${UP.length ? `\n## Upcoming\n${UP.map((e) => `- ${e.date}: ${e.title}${e.djs.length ? ` (DJ ${e.djs.join(', ')})` : ''}`).join('\n')}\n` : ''}
## Guides
${guides.map(([t, u]) => `- [${t}](${u})`).join('\n')}

## Optional
- [日本語](${SITE}/ja/facts/) · [中文](${SITE}/zh/facts/)
- [YouTube DJ live sets](${FACTS.youtube})
- [TikTok short clips](${FACTS.tiktok})
`;
}
