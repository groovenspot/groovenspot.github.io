// 검색 유입용 안내 글 (guide/<slug>/) — 4개 언어
// 사실관계는 guide.mjs·i18n.mjs·menu.json·timetable.json 과 맞춘다. 확인 안 된 내용(다른 매장, 추정 혼잡 시간 등)은 쓰지 않는다.
// 링크는 %%events%% 같은 자리표시자로 쓰고, 빌드 때 언어별 주소로 바뀐다:
//   %%events%% %%info%% %%reserve%% %%guide%% %%floors%% %%menu%% %%request%% %%privacy%% %%a:<slug>%%
//   외부 채널(build.mjs 상수): %%youtube%% %%ytmusic%% %%soundcloud%%
import { readFileSync } from 'node:fs';
const BY = new Date(Date.now() + 9 * 3600e3).getUTCFullYear() - 19; // 연 나이 19세 기준 출생연도

// GROOVE SESSIONS 라이브셋 (data/videos.json) — 세션 번호로 유튜브 링크·길이·제목을 가져온다. 영상이 목록에서 빠지면 링크 없이 번호만.
const VIDEOS = (() => { try { const v = JSON.parse(readFileSync(new URL('../data/videos.json', import.meta.url), 'utf8')); return Array.isArray(v) ? v.filter((x) => x && x.youtube) : []; } catch { return []; } })();
const NV = VIDEOS.length;
const vs = (n) => VIDEOS.find((v) => v.session === n);
const ss = (n) => { const v = vs(n), no = `GROOVE SESSIONS ${String(n).padStart(3, '0')}`; return v ? `<a href="https://www.youtube.com/watch?v=${v.youtube}" rel="noopener"><b>${v.dj}</b> · ${no}</a>${v.duration ? ` (${v.duration})` : ''}` : no; };
const sk = (n) => { const v = vs(n); return ss(n) + (v && v.title ? ` — ${v.title}` : ''); }; // 한국어: 유튜브 제목 그대로

export const ART_UI = {
  more: { ko: '더 읽어보기', en: 'More guides', ja: 'もっと読む', zh: '更多攻略' },
  updated: { ko: '업데이트', en: 'Updated', ja: '更新', zh: '更新' },
  related: { ko: ['오늘 밤 라인업', '위치·영업시간·FAQ', '테이블 예약', '서면 클럽 가이드'], en: ["Tonight's lineup", 'Location, hours & FAQ', 'Book a table', 'Seomyeon club guide'], ja: ['今夜のラインナップ', 'アクセス・営業時間・FAQ', 'テーブル予約', '西面クラブガイド'], zh: ['今晚阵容', '位置、营业时间和常见问题', '预约订台', '西面夜店指南'] },
};

export const ARTICLES = [
  {
    slug: 'busan-nightlife-where-to-go-clubbing',
    date: '2026-11-29',
    ko: {
      t: '부산 클럽 어디로 갈까 — 서면·해운대·광안리 밤문화 지역 가이드',
      s: '부산에서 클럽을 간다면 어느 동네? 클럽이 가장 많이 모인 서면, 바·라운지 중심의 해운대, 바다 뷰 바가 많은 광안리의 차이와, 처음 가는 사람을 위한 서면 그루브앤스팟 이용법.',
      h1: '부산 클럽, 어느 동네로 갈까: 서면·해운대·광안리 비교',
      lede: '부산 밤문화는 동네마다 분위기가 확실히 달라요. 클럽에서 제대로 춤추고 싶은지, 바다를 보며 한잔하고 싶은지에 따라 갈 곳이 갈립니다. 서면 그루브앤스팟 팀이 정리했어요.',
      secs: [
        ['한눈에 보기', `<ul><li><b>서면</b>: 부산에서 클럽이 가장 많이 모인 곳. 힙합·EDM 클럽, 새벽까지 영업, 지하철 1·2호선 환승역</li><li><b>해운대</b>: 해변 호텔가. 라운지·바 위주, 여행객이 많음</li><li><b>광안리</b>: 광안대교가 보이는 바와 펍. 클럽보다는 한잔하기 좋은 곳</li></ul><p>춤추러 간다면 서면, 바다 분위기를 원하면 해운대·광안리에서 시작해 서면으로 넘어오는 동선이 무난해요.</p>`],
        ['처음이라면 서면에서 시작하세요', `<p>서면은 지하철 1·2호선이 만나는 서면역 주변에 클럽과 술집이 몰려 있어서, 걸어서 여러 곳을 둘러보기 좋아요. 해운대에서는 지하철 2호선으로 약 35분, 택시로 약 25분입니다. 자세한 길은 <a href="%%a:how-to-get-to-seomyeon-club%%">서면 클럽 가는 법</a>을 보세요.</p>`],
        ['그루브앤스팟은 이런 곳이에요', `<ul><li>한 건물 두 층: <b>2층 GROOVE</b> 힙합·R&B, <b>3층 SPOT</b> EDM</li><li>입장료 무료, 365일 매일 영업</li><li>서면역 3번 출구 도보 3분</li><li>혼자 와도 편한 2층 혼술바 H석</li><li>재입장 가능(도장·팔찌), 유료 락커</li><li>카드·카카오페이·현금, 미국 달러 현금도 결제 가능</li></ul><p>층 고르기는 <a href="%%a:busan-club-hiphop-vs-edm-floor%%">2층 힙합 vs 3층 EDM</a>을 참고하세요.</p>`],
        ['입구에서 꼭 챙길 것', `<ul><li>연 나이 19세 이상 — ${BY}년생까지</li><li>실물 신분증, 외국인은 여권 원본</li><li>트레이닝복·슬리퍼·과도한 캐주얼은 제한될 수 있어요</li></ul><p>자세히: <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a> · <a href="%%a:busan-club-foreigners-faq%%">외국인 FAQ</a></p>`],
        ['하룻밤 추천 동선', `<ul><li>21:00–23:00 서면에서 저녁·한잔</li><li>23:00 이후 그루브앤스팟 입장 — 3층 EDM DJ가 이 시간부터 시작</li><li>새벽 귀가는 택시(카카오T). 지하철은 자정 무렵 끊겨요</li></ul><p>오늘 밤 DJ는 매일 오후 <a href="%%events%%">이벤트 페이지</a>에 올라옵니다.</p>`],
      ],
    },
    en: {
      t: 'Best Nightclubs in Busan: Where to Go Clubbing (Seomyeon, Haeundae, Gwangalli)',
      s: 'Where are the best nightclubs in Busan? Seomyeon has the biggest cluster of clubs, Haeundae is beach lounges and bars, Gwangalli is bridge-view bars. A practical Busan nightlife guide for foreigners, from the team at Groove & Spot.',
      h1: 'Best nightclubs in Busan: where to go clubbing (Seomyeon vs Haeundae vs Gwangalli)',
      lede: 'Busan nightlife feels very different from one neighborhood to the next. If you want a real club night with a dance floor and DJs until sunrise, go to Seomyeon. If you want ocean views and cocktails, start at the beach. Here is a practical guide from the team at Groove & Spot, a nightclub in Seomyeon.',
      secs: [
        ['The short answer', `<ul><li><b>Seomyeon</b> — Busan's main clubbing district. The largest cluster of nightclubs in the city, hip-hop and EDM, open until 6–7 AM, at the crossing of metro lines 1 and 2.</li><li><b>Haeundae</b> — the beach and hotel district. Mostly lounges and bars, lots of travelers.</li><li><b>Gwangalli</b> — bars and pubs facing the Gwangan Bridge. Better for drinks than for dancing.</li></ul><p>For dancing, go to Seomyeon. For the sea view, start the night in Haeundae or Gwangalli and take a taxi to Seomyeon later.</p>`],
        ['Why most foreigners go clubbing in Seomyeon', `<p>Clubs and bars in Seomyeon are packed into a few walkable blocks around Seomyeon Station, so you can get there on the metro and hop between places on foot. From Haeundae it takes about 35 minutes on metro line 2 or about 25 minutes by taxi. Full directions: <a href="%%a:how-to-get-to-seomyeon-club%%">how to get to Seomyeon from Busan Station, Haeundae and Gimhae Airport</a>.</p>`],
        ['Groove & Spot: a foreigner-friendly club in Seomyeon', `<ul><li>One building, two floors: <b>2F GROOVE</b> hip-hop & R&B, <b>3F SPOT</b> EDM</li><li><b>Free entry</b>, open every night of the year</li><li>3-minute walk from Seomyeon Station Exit 3</li><li>Foreign guests welcome — bring your original passport</li><li>Solo bar on 2F for people who come alone</li><li>Re-entry with a stamp or wristband, paid lockers</li><li>Cards, Kakao Pay, cash — <b>US dollars in cash accepted</b></li></ul><p>Not sure which floor? Read <a href="%%a:busan-club-hiphop-vs-edm-floor%%">hip-hop (2F) vs EDM (3F)</a>.</p>`],
        ['What to bring to the door', `<ul><li>Age 19+ by Korean year-age — born in ${BY} or earlier</li><li>Your original passport (photos and copies are not accepted)</li><li>Normal going-out clothes — tracksuits, slippers and overly casual outfits may be refused</li></ul><p>More: <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID rules</a> · <a href="%%a:busan-club-foreigners-faq%%">clubbing in Busan as a foreigner: 12 questions answered</a></p>`],
        ['A simple plan for your night out', `<ul><li>9–11 PM: dinner and drinks around Seomyeon</li><li>After 11 PM: head to Groove & Spot — the 3F EDM DJs start at 11 PM</li><li>Going home: taxi (Kakao T app). The metro stops around midnight.</li></ul><p>Tonight's DJs go up every afternoon on our <a href="%%events%%">events page</a>. Want a table on a Friday or Saturday? <a href="%%reserve%%">Book here</a>.</p>`],
      ],
    },
    ja: {
      t: '釜山のクラブはどこへ行く？西面・海雲台・広安里 ナイトライフエリアガイド',
      s: '釜山でクラブに行くならどのエリア？クラブが最も集まる西面、ラウンジ・バー中心の海雲台、広安大橋が見えるバーが多い広安里の違いと、初めての方向けの西面Groove & Spotの楽しみ方。',
      h1: '釜山のクラブ、どこへ行く？西面・海雲台・広安里を比較',
      lede: '釜山のナイトライフはエリアごとに雰囲気がまったく違います。クラブで踊りたいのか、海を見ながら飲みたいのかで行き先が変わります。西面のGroove & Spotスタッフがまとめました。',
      secs: [
        ['ひと目でわかる比較', `<ul><li><b>西面（ソミョン）</b>：釜山で最もクラブが集まるエリア。ヒップホップ・EDM、明け方まで営業、地下鉄1・2号線の乗換駅</li><li><b>海雲台（ヘウンデ）</b>：ビーチとホテル街。ラウンジ・バー中心で旅行者が多い</li><li><b>広安里（クァンアンリ）</b>：広安大橋が見えるバーやパブ。踊るより飲むのに向いています</li></ul><p>踊りたいなら西面。海の雰囲気を楽しむなら海雲台・広安里で飲んでから西面へ移動するのがおすすめです。</p>`],
        ['初めてなら西面から', `<p>西面は西面駅の周りにクラブやバーが集まっていて、歩いてはしごできます。海雲台からは地下鉄2号線で約35分、タクシーで約25分。詳しい行き方は<a href="%%a:how-to-get-to-seomyeon-club%%">西面クラブへの行き方</a>へ。</p>`],
        ['Groove & Spotはこんなクラブ', `<ul><li>一つのビルに2フロア：<b>2階GROOVE</b>ヒップホップ・R&B、<b>3階SPOT</b>EDM</li><li>入場無料、365日毎日営業</li><li>西面駅3番出口から徒歩3分</li><li>外国人歓迎 — パスポート原本をお持ちください</li><li>一人でも気軽な2階ソロバー</li><li>再入場OK（スタンプ・リストバンド）、有料ロッカーあり</li><li>カード・カカオペイ・現金、<b>米ドル現金</b>も利用可</li></ul><p>フロア選びは<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2階ヒップホップ vs 3階EDM</a>を参考に。</p>`],
        ['入口で必要なもの', `<ul><li>韓国の数え方で19歳以上 — ${BY}年以前生まれ</li><li>パスポート原本（写真・コピー不可）</li><li>ジャージ・スリッパ・カジュアルすぎる服装はお断りの場合あり</li></ul><p>詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a>・<a href="%%a:busan-club-foreigners-faq%%">外国人向けよくある質問</a></p>`],
        ['おすすめの夜の過ごし方', `<ul><li>21〜23時：西面で食事・一杯</li><li>23時以降：Groove & Spotへ — 3階EDMのDJは23時スタート</li><li>帰りはタクシー（Kakao T）。地下鉄は深夜0時ごろ終わります</li></ul><p>今夜のDJは毎日午後に<a href="%%events%%">イベントページ</a>で公開します。</p>`],
      ],
    },
    zh: {
      t: '釜山夜店去哪里？西面·海云台·广安里夜生活区域指南',
      s: '在釜山去夜店该去哪个区？夜店最集中的西面、以酒廊和酒吧为主的海云台、能看广安大桥的广安里有什么不同，以及第一次去西面Groove & Spot的攻略。',
      h1: '釜山夜店去哪里：西面、海云台、广安里对比',
      lede: '釜山的夜生活每个区域氛围都不一样。想在夜店跳舞，还是想看着海喝一杯，去的地方完全不同。由西面Groove & Spot团队整理。',
      secs: [
        ['一眼看懂', `<ul><li><b>西面</b>：釜山夜店最集中的地方。嘻哈、EDM，营业到凌晨，地铁1、2号线换乘站</li><li><b>海云台</b>：海滩和酒店区。以酒廊、酒吧为主，游客多</li><li><b>广安里</b>：面朝广安大桥的酒吧和小酒馆。更适合喝酒而不是跳舞</li></ul><p>想跳舞就去西面；想看海可以先在海云台或广安里喝一杯，再打车去西面。</p>`],
        ['第一次就从西面开始', `<p>西面的夜店和酒吧集中在西面站周围，步行就能逛好几家。从海云台坐地铁2号线约35分钟，打车约25分钟。详细路线见<a href="%%a:how-to-get-to-seomyeon-club%%">如何去西面夜店</a>。</p>`],
        ['Groove & Spot是这样的夜店', `<ul><li>一栋楼两层：<b>2楼GROOVE</b>嘻哈·R&B，<b>3楼SPOT</b> EDM</li><li>免费入场，365天每天营业</li><li>西面站3号出口步行3分钟</li><li>欢迎外国游客 —— 请携带护照原件</li><li>2楼有一个人也自在的单人吧台</li><li>可以再次入场（盖章或手环），有收费储物柜</li><li>可刷卡、Kakao Pay、现金，<b>也收美元现金</b></li></ul><p>选楼层请看<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2楼嘻哈 vs 3楼EDM</a>。</p>`],
        ['入场要带什么', `<ul><li>按韩国年份计算19岁以上 —— ${BY}年及以前出生</li><li>护照原件（照片、复印件无效）</li><li>运动服、拖鞋和过于随意的穿着可能被拒绝入场</li></ul><p>详见<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a>·<a href="%%a:busan-club-foreigners-faq%%">外国游客常见问题</a></p>`],
        ['推荐一晚路线', `<ul><li>21–23点：在西面吃饭、喝一杯</li><li>23点以后：去Groove & Spot —— 3楼EDM DJ 23点开始</li><li>回去打车（Kakao T），地铁大约午夜停运</li></ul><p>今晚的DJ每天下午更新在<a href="%%events%%">活动页面</a>。</p>`],
      ],
    },
  },
  {
    slug: 'seomyeon-club-dress-code-id',
    date: '2026-11-09',
    ko: {
      t: '서면 클럽 드레스코드·신분증 총정리 (외국인 여권 포함)',
      s: '부산 서면 클럽 입구에서 막히지 않으려면? 연 나이 19세 기준, 실물 신분증·여권 원본, 드레스코드까지 그루브앤스팟 기준으로 정리했어요.',
      h1: '서면 클럽 드레스코드와 신분증, 입구에서 막히지 않는 법',
      lede: '입장료가 없는 클럽에서도 입구에서 돌아가는 경우는 대부분 두 가지예요. 신분증이 없거나, 옷차림이 드레스코드에 걸리거나. 부산 서면 그루브앤스팟 기준으로 정리했습니다.',
      secs: [
        ['한눈에 보기', `<ul><li>입장료: 무료</li><li>나이: 연 나이 19세 이상 — ${BY}년생까지 입장</li><li>신분증: 실물 신분증 필수, 사진·사본은 안 됨</li><li>외국인: 여권 원본</li><li>제한될 수 있는 옷차림: 과도한 캐주얼, 트레이닝복, 슬리퍼, 스포츠 샌들</li></ul>`],
        ['나이는 생일이 아니라 태어난 해로', `<p>클럽 입장 나이는 연 나이로 따집니다. 올해 기준 <b>${BY}년생</b>이면 생일이 아직 지나지 않았어도 입장할 수 있어요. 반대로 ${BY + 1}년생은 생일이 지났어도 올해는 입장할 수 없습니다.</p>`],
        ['신분증은 실물만', `<p>주민등록증, 운전면허증, 여권 같은 <b>실물 신분증</b>을 꼭 가져오세요. 휴대폰에 저장한 사진이나 복사본은 인정되지 않습니다. 외국인 손님은 <b>여권 원본</b>이 필요해요.</p>
<p>일행 중 한 명이라도 신분증이 없으면 그분은 입장할 수 없으니, 출발 전에 모두 챙겼는지 확인하세요.</p>`],
        ['드레스코드: 이런 옷은 피하세요', `<ul><li>트레이닝복(운동복 세트)</li><li>슬리퍼, 스포츠 샌들</li><li>지나치게 가벼운 차림(과도한 캐주얼)</li></ul>
<p>애매하다면 슬리퍼 대신 신발을, 트레이닝복 대신 평소 외출복을 고르면 됩니다. 2층(힙합)과 3층(EDM) 모두 같은 기준이에요.</p>`],
        ['입구에서 빨리 들어가는 법', `<ul><li>줄을 서기 전에 신분증을 미리 꺼내 두세요.</li><li>금·토요일은 21:00, 일–목요일은 21:30에 문을 엽니다.</li><li>금·토요일이나 게스트 DJ 날은 <a href="%%reserve%%">테이블·게스트리스트 예약</a>을 추천해요.</li><li>오늘 어떤 DJ가 나오는지는 <a href="%%events%%">이벤트 페이지</a>에서 매일 오후 확인할 수 있어요.</li></ul>`],
      ],
    },
    en: {
      t: 'Seomyeon Club Dress Code & ID Rules (Passport Guide)',
      s: 'How to get into a club in Busan without trouble: the 19+ year-age rule, physical ID and original passport, and the dress code at Groove & Spot, Seomyeon.',
      h1: 'Dress code and ID rules for clubs in Seomyeon, Busan',
      lede: 'Even at a club with free entry, people get turned away at the door for two reasons: no valid ID, or clothes that break the dress code. Here is how it works at Groove & Spot in Seomyeon.',
      secs: [
        ['Quick answers', `<ul><li>Cover charge: none — entry is free</li><li>Age: 19+ by Korean year-age — anyone born in ${BY} or earlier</li><li>ID: physical ID only, no photos or copies</li><li>Foreigners: bring your original passport</li><li>May be refused: overly casual wear, tracksuits, slippers, sports sandals</li></ul>`],
        ['Age is counted by birth year', `<p>Korean clubs count age by calendar year, not by your birthday. This year, anyone born in <b>${BY}</b> or earlier can enter — even if their birthday hasn't come yet. If you were born in ${BY + 1}, you can't enter this year.</p>`],
        ['Bring a physical ID — foreigners need a passport', `<p>Foreign guests must show their <b>original passport</b>. Photos on your phone and photocopies are not accepted.</p>
<p>If one person in your group has no valid ID, that person can't come in — so check everyone has their passport before you leave the hotel.</p>`],
        ['What not to wear', `<ul><li>Tracksuits and training wear</li><li>Slippers and sports sandals (flip-flops, slides)</li><li>Overly casual outfits</li></ul>
<p>If you're unsure, wear proper shoes instead of slippers and normal going-out clothes instead of gym wear. The same rule applies on both floors — 2F hip-hop and 3F EDM.</p>`],
        ['Getting in fast', `<ul><li>Have your passport in your hand before you reach the door.</li><li>Doors open at 9 PM on Fridays and Saturdays, 9:30 PM Sunday to Thursday.</li><li>On weekends and guest DJ nights, <a href="%%reserve%%">book a table or guest list</a> in advance.</li><li>Check who is playing tonight on our <a href="%%events%%">events page</a> — it's updated every afternoon.</li></ul>`],
      ],
    },
    ja: {
      t: '西面クラブのドレスコード・身分証まとめ（パスポート）',
      s: '釜山・西面のクラブで入口で止められないために。19歳ルール（年単位）、実物の身分証・パスポート原本、ドレスコードをGroove & Spot基準でまとめました。',
      h1: '西面クラブのドレスコードと身分証：入口で止められないコツ',
      lede: '入場無料のクラブでも、入口で断られる理由はほとんど二つ。身分証がないか、服装がドレスコードに合わないかです。釜山・西面のGroove & Spotの基準でまとめました。',
      secs: [
        ['ひと目でわかるポイント', `<ul><li>入場料：無料</li><li>年齢：韓国の数え方で19歳以上 — ${BY}年生まれまで入場可</li><li>身分証：実物のみ、写真・コピー不可</li><li>外国人：パスポート原本</li><li>お断りする場合がある服装：カジュアルすぎる服、ジャージ、スリッパ、スポーツサンダル</li></ul>`],
        ['年齢は誕生日ではなく生まれ年で数えます', `<p>韓国のクラブは年単位で年齢を数えます。今年は<b>${BY}年</b>以前に生まれた方なら、誕生日前でも入場できます。${BY + 1}年生まれの方は、今年は入場できません。</p>`],
        ['身分証は実物だけ：外国人はパスポート原本', `<p>外国人のお客様は<b>パスポート原本</b>が必要です。スマホの写真やコピーは使えません。</p>
<p>グループの中で一人でも身分証がないと、その方は入場できません。ホテルを出る前に全員がパスポートを持っているか確認しましょう。</p>`],
        ['避けたい服装', `<ul><li>ジャージ・トレーニングウェア</li><li>スリッパ、スポーツサンダル</li><li>カジュアルすぎる服装</li></ul>
<p>迷ったら、スリッパではなく靴を、ジャージではなく普段のお出かけ服を選べば大丈夫。2階（ヒップホップ）も3階（EDM）も同じ基準です。</p>`],
        ['スムーズに入るコツ', `<ul><li>列に並ぶ前にパスポートを手元に出しておきましょう。</li><li>金・土曜は21:00、日〜木曜は21:30にオープンします。</li><li>週末やゲストDJの日は<a href="%%reserve%%">テーブル・ゲストリストの予約</a>がおすすめです。</li><li>今夜のDJは毎日午後に<a href="%%events%%">イベントページ</a>で確認できます。</li></ul>`],
      ],
    },
    zh: {
      t: '西面夜店着装要求与证件规定（护照攻略）',
      s: '在釜山西面去夜店怎样不被拦在门口？按年份计算19岁、实体证件和护照原件、着装要求，以Groove & Spot为准整理。',
      h1: '西面夜店着装要求和证件：怎样顺利入场',
      lede: '就算是免费入场的夜店，在门口被拒绝通常只有两个原因：没带证件，或者穿着不符合着装要求。以下以釜山西面Groove & Spot为准整理。',
      secs: [
        ['重点一览', `<ul><li>门票：免费</li><li>年龄：按韩国年份计算19岁以上 — ${BY}年及以前出生可入场</li><li>证件：只认实体证件，照片和复印件无效</li><li>外国游客：护照原件</li><li>可能被拒绝的穿着：过于随意、运动服、拖鞋、运动凉鞋</li></ul>`],
        ['年龄按出生年份计算', `<p>韩国夜店按出生年份计算年龄，而不是按生日。今年<b>${BY}年</b>及以前出生的客人，即使还没过生日也可以入场；${BY + 1}年出生的客人今年不能入场。</p>`],
        ['只认实体证件：外国游客请带护照原件', `<p>外国游客需要出示<b>护照原件</b>，手机里的照片和复印件都不行。</p>
<p>一行人中只要有一位没带证件，那位就不能入场。出门前请确认每个人都带了护照。</p>`],
        ['这些穿着要避免', `<ul><li>运动服、运动套装</li><li>拖鞋、运动凉鞋</li><li>过于随意的穿着</li></ul>
<p>拿不准的话，穿正常的鞋子代替拖鞋，穿平时出门的衣服代替运动服就可以。2楼（嘻哈）和3楼（EDM）标准相同。</p>`],
        ['快速入场小贴士', `<ul><li>排队前先把护照拿在手上。</li><li>周五、周六21:00开门，周日至周四21:30开门。</li><li>周末和客座DJ之夜建议提前<a href="%%reserve%%">预约卡座或宾客名单</a>。</li><li>今晚的DJ阵容每天下午更新在<a href="%%events%%">活动页面</a>。</li></ul>`],
      ],
    },
  },
  {
    slug: 'busan-club-foreigners-faq',
    date: '2026-11-29',
    faq: true,
    ko: {
      t: '외국인 친구와 부산 클럽 가기 FAQ — 여권·나이·결제·혼자 가기',
      s: '외국인도 부산 클럽에 들어갈 수 있을까? 여권, 연 나이 19세, 입장료, 카드·달러 결제, 재입장, 혼자 가기, DJ 시작 시간, 귀가 방법까지 서면 그루브앤스팟 기준 FAQ.',
      h1: '외국인과 부산 서면 클럽 가기: 자주 묻는 질문 12가지',
      lede: '외국인 친구를 데려오거나 여행 중에 처음 클럽에 가는 분들이 가장 많이 묻는 질문을 모았습니다. 부산 서면 그루브앤스팟 기준이에요.',
      secs: [
        ['1. 외국인도 들어갈 수 있나요?', `<p>네. 외국인 손님도 환영합니다. <b>여권 원본</b>만 꼭 챙겨 오세요. 사진이나 사본은 안 됩니다.</p>`],
        ['2. 몇 살부터 들어갈 수 있나요?', `<p>연 나이 19세 이상입니다. 올해는 ${BY}년생까지 입장할 수 있어요. 자세한 기준은 <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a>를 보세요.</p>`],
        ['3. 입장료가 있나요?', `<p>없습니다. 입장은 무료이고, 술은 바에서 주문하거나 테이블·바틀 세트를 이용하면 됩니다. 가격은 <a href="%%menu%%">메뉴 페이지</a>에 있어요.</p>`],
        ['4. 카드로 결제할 수 있나요?', `<p>네. 신용카드·체크카드, NFC 모바일 결제(삼성페이 등), 카카오페이, 계좌이체, 현금(원화)과 미국 달러 현금도 받습니다. 가격은 원화, 부가세 포함입니다.</p>`],
        ['5. 어떤 음악이 나오나요?', `<p>한 건물 두 층이에요. <b>2층 GROOVE</b>는 힙합·R&B, <b>3층 SPOT</b>은 EDM입니다. 두 층은 건물 안 계단으로 이어져 있어요. <a href="%%floors%%">플로어 안내</a></p>`],
        ['6. 몇 시에 가면 되나요?', `<p>일–목 21:30, 금·토와 공휴일 전날은 21:00에 문을 엽니다. 2층 DJ는 보통 21:00–22:00, 3층 DJ는 23:00부터 시작해 새벽 4–7시까지 이어집니다. 그날 타임테이블은 매일 오후 <a href="%%events%%">이벤트 페이지</a>와 인스타그램 @groovenspot 스토리에 올라와요.</p>`],
        ['7. 혼자 가도 되나요?', `<p>네. 2층에는 혼자 와도 편한 혼술바 H석이 있습니다.</p>`],
        ['8. 예약해야 하나요?', `<p>예약 없이 가도 됩니다. 다만 금·토요일이나 게스트 DJ 날은 게스트리스트나 테이블 예약을 추천해요. <a href="%%reserve%%">예약 페이지</a>, WhatsApp, 인스타그램 DM, 전화(0507-1301-5970) 모두 가능합니다.</p>`],
        ['9. 담배는 어디서 피우나요?', `<p>2층과 3층에 각각 흡연실이 있습니다. 흡연은 흡연실에서만 가능해요.</p>`],
        ['10. 끝나고 어떻게 가나요?', `<p>부산 지하철은 자정 무렵 끊기니 택시(카카오T)를 추천합니다. 클럽은 서면역 3번 출구에서 도보 3분, 주소는 부산 부산진구 중앙대로680번가길 52입니다. 전용 주차장은 없어요.</p>`],
        ['11. 나갔다가 다시 들어올 수 있나요?', `<p>네. 입구에서 도장이나 팔찌를 받으면 그날 밤 다시 들어올 수 있어요.</p>`],
        ['12. 짐 맡길 곳이 있나요?', `<p>유료 락커가 있습니다. 큰 가방이나 외투는 락커에 넣고 가볍게 노세요.</p>`],
      ],
    },
    en: {
      t: 'Clubbing in Busan as a Foreigner: 12 Questions Answered',
      s: 'Can foreigners go clubbing in Busan? Passport rules, age, free entry, card and US dollar payment, re-entry, lockers, going solo, what time DJs start and how to get home from Seomyeon.',
      h1: 'Clubbing in Busan as a foreigner: 12 questions answered',
      lede: 'Visiting Busan and want a night out in Seomyeon? These are the questions travelers ask us most, answered by the team at Groove & Spot.',
      secs: [
        ['1. Can foreigners get in?', `<p>Yes — foreign guests are welcome. Just bring your <b>original passport</b>. Photos and photocopies are not accepted.</p>`],
        ['2. How old do I need to be?', `<p>19+ by Korean year-age: this year, anyone born in ${BY} or earlier can enter. More detail in our <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID guide</a>.</p>`],
        ['3. Is there a cover charge?', `<p>No. Entry is free. Order drinks at the bar or book a table / bottle set — prices are on our <a href="%%menu%%">menu page</a>.</p>`],
        ['4. Can I pay by card?', `<p>Yes. Credit and debit cards, contactless (NFC) mobile payments, Kakao Pay, bank transfer and cash are all accepted — <b>including US dollars in cash</b>. Prices are in Korean won with VAT included.</p>`],
        ['5. What music do you play?', `<p>Two floors in one building, connected by stairs inside: <b>2F GROOVE</b> plays hip-hop and R&B, <b>3F SPOT</b> plays EDM. <a href="%%floors%%">See the floors</a>.</p>`],
        ['6. What time should I go?', `<p>Doors open at 9:30 PM Sunday to Thursday and 9 PM on Fridays, Saturdays and nights before holidays. DJs usually start around 9–10 PM on 2F and at 11 PM on 3F, and play until 4–7 AM. Tonight's timetable goes up every afternoon on our <a href="%%events%%">events page</a> and Instagram stories (@groovenspot).</p>`],
        ['7. Can I go alone?', `<p>Yes. 2F has a solo bar (H seats) made for people who come on their own.</p>`],
        ['8. Do I need a reservation?', `<p>Walk-ins are fine. On Fridays, Saturdays and guest DJ nights we recommend a guest list or table booking — via our <a href="%%reserve%%">booking page</a>, WhatsApp, Instagram DM or phone (+82-507-1301-5970).</p>`],
        ['9. Where can I smoke?', `<p>There is a smoking room on each floor (2F and 3F). Smoking is allowed only inside the smoking rooms.</p>`],
        ['10. How do I get home?', `<p>The Busan metro stops running around midnight, so plan on a taxi (the Kakao T app works well). The club is a 3-minute walk from Seomyeon Station Exit 3 — show drivers the Korean address <b>부산 부산진구 중앙대로680번가길 52</b>. There is no private parking.</p>`],
        ['11. Can I leave and come back in?', `<p>Yes. Get a stamp or wristband at the door and you can re-enter the same night.</p>`],
        ['12. Is there somewhere to leave my bag?', `<p>Yes — paid lockers are available, so you can leave bags and jackets and dance hands-free.</p>`],
      ],
    },
    ja: {
      t: '外国人の釜山クラブ入門：よくある質問12',
      s: '外国人も釜山のクラブに入れる？パスポート、年齢、入場料、カード払い、一人で行けるか、DJの開始時間、西面からの帰り方まで。',
      h1: '外国人のための釜山・西面クラブ よくある質問12',
      lede: '釜山旅行中に西面で夜遊びしたい方から、よくいただく質問をGroove & Spotのスタッフがまとめました。',
      secs: [
        ['1. 外国人も入れますか？', `<p>はい、外国人のお客様も歓迎です。<b>パスポート原本</b>を必ずお持ちください。写真やコピーは使えません。</p>`],
        ['2. 何歳から入れますか？', `<p>韓国の数え方で19歳以上です。今年は${BY}年以前に生まれた方が入場できます。詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a>をご覧ください。</p>`],
        ['3. 入場料はかかりますか？', `<p>かかりません。入場は無料で、ドリンクはバーで注文するか、テーブル・ボトルセットをご利用ください。料金は<a href="%%menu%%">メニューページ</a>にあります。</p>`],
        ['4. カードで払えますか？', `<p>はい。クレジットカード・デビットカード、NFCのモバイル決済、カカオペイ、口座振込、現金が使えます。<b>米ドルの現金</b>も使えます。料金は韓国ウォン・税込です。</p>`],
        ['5. どんな音楽がかかりますか？', `<p>一つのビルに二つのフロアがあり、館内の階段でつながっています。<b>2階GROOVE</b>はヒップホップ・R&B、<b>3階SPOT</b>はEDMです。<a href="%%floors%%">フロア案内</a></p>`],
        ['6. 何時に行けばいいですか？', `<p>日〜木曜は21:30、金・土曜と祝前日は21:00オープン。DJは2階が21〜22時ごろ、3階が23時から始まり、明け方4〜7時まで続きます。その日のタイムテーブルは毎日午後に<a href="%%events%%">イベントページ</a>とInstagram（@groovenspot）のストーリーで公開します。</p>`],
        ['7. 一人でも大丈夫？', `<p>はい。2階には一人でも気軽なソロバー（H席）があります。</p>`],
        ['8. 予約は必要？', `<p>予約なしでも入れます。金・土曜やゲストDJの日はゲストリストやテーブル予約がおすすめです。<a href="%%reserve%%">予約ページ</a>、WhatsApp、InstagramのDM、電話（+82-507-1301-5970）で受け付けています。</p>`],
        ['9. タバコはどこで吸えますか？', `<p>2階と3階にそれぞれ喫煙室があります。喫煙は喫煙室のみです。</p>`],
        ['10. 帰りはどうすれば？', `<p>釜山の地下鉄は深夜0時ごろ終わるので、タクシー（Kakao Tアプリ）がおすすめです。クラブは西面駅3番出口から徒歩3分。運転手には韓国語住所<b>「부산 부산진구 중앙대로680번가길 52」</b>を見せてください。専用駐車場はありません。</p>`],
        ['11. 一度外に出て、また入れますか？', `<p>はい。入口でスタンプかリストバンドをもらえば、その夜は再入場できます。</p>`],
        ['12. 荷物を預けられますか？', `<p>はい。有料ロッカーがあるので、バッグや上着を預けて身軽に楽しめます。</p>`],
      ],
    },
    zh: {
      t: '外国游客釜山夜店攻略：12个常见问题',
      s: '外国人能去釜山夜店吗？护照、年龄、门票、刷卡、一个人去、DJ几点开始、从西面怎么回酒店，一次说清楚。',
      h1: '外国游客去釜山西面夜店：12个常见问题',
      lede: '来釜山旅行想在西面玩一晚？我们把游客最常问的问题整理在这里，由Groove & Spot团队解答。',
      secs: [
        ['1. 外国人可以进吗？', `<p>可以，欢迎外国游客。请务必携带<b>护照原件</b>，照片和复印件都不行。</p>`],
        ['2. 几岁可以入场？', `<p>按韩国年份计算19岁以上：今年${BY}年及以前出生的客人可以入场。详细规定请看<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a>。</p>`],
        ['3. 要门票吗？', `<p>不要，免费入场。酒水在吧台点，或者预订卡座、酒套餐。价格见<a href="%%menu%%">酒水单页面</a>。</p>`],
        ['4. 可以刷卡吗？', `<p>可以。接受信用卡、借记卡、NFC手机支付、Kakao Pay、银行转账和现金，<b>也收美元现金</b>。价格以韩元计，含增值税。</p>`],
        ['5. 放什么音乐？', `<p>一栋楼两层，楼内楼梯相通：<b>2楼GROOVE</b>是嘻哈和R&B，<b>3楼SPOT</b>是EDM。<a href="%%floors%%">楼层介绍</a></p>`],
        ['6. 几点去比较好？', `<p>周日至周四21:30开门，周五、周六及节假日前夜21:00开门。2楼DJ一般21–22点开始，3楼DJ 23点开始，一直到凌晨4–7点。当晚的DJ时间表每天下午发布在<a href="%%events%%">活动页面</a>和Instagram（@groovenspot）快拍。</p>`],
        ['7. 一个人可以去吗？', `<p>可以。2楼有一个人来也很自在的单人吧台（H座）。</p>`],
        ['8. 需要预约吗？', `<p>不预约也可以直接来。周五、周六和客座DJ之夜建议预约宾客名单或卡座，可通过<a href="%%reserve%%">预约页面</a>、WhatsApp、Instagram私信或电话（+82-507-1301-5970）。</p>`],
        ['9. 哪里可以抽烟？', `<p>2楼和3楼各有一个吸烟室，只能在吸烟室内吸烟。</p>`],
        ['10. 结束后怎么回去？', `<p>釜山地铁大约午夜停运，建议打车（Kakao T）。夜店在西面站3号出口步行3分钟，给司机看韩文地址<b>「부산 부산진구 중앙대로680번가길 52」</b>即可。没有专用停车场。</p>`],
        ['11. 出去后还能再进来吗？', `<p>可以。在门口盖章或领手环，当晚可以再次入场。</p>`],
        ['12. 有地方存包吗？', `<p>有收费储物柜，包和外套可以存起来，轻松玩。</p>`],
      ],
    },
  },
  {
    slug: 'busan-club-hiphop-vs-edm-floor',
    date: '2026-11-10',
    ko: {
      t: '서면 클럽 2층 힙합 vs 3층 EDM — 나한테 맞는 층 고르기',
      s: '그루브앤스팟은 한 건물 두 층. 2층 GROOVE(힙합·R&B, 혼술바 H1–H32, 다트)와 3층 SPOT(EDM, L석, 포토존, 흡연실)의 차이와 층별 가격 차이를 정리했어요.',
      h1: '2층 힙합 vs 3층 EDM, 어느 층이 나에게 맞을까',
      lede: '서면 그루브앤스팟은 입장 한 번으로 두 층을 만날 수 있는 클럽이에요. 2층과 3층은 음악도, 자리도, 가격도 다릅니다. 오늘 밤 어디서 놀지 고르는 데 필요한 것만 모았어요.',
      secs: [
        ['한눈에 비교', `<ul><li><b>2층 GROOVE</b>: 힙합·R&B · 혼술바 H석(H1–H32) · 스테이지석 · 테이블 · 다트 · 흡연실</li><li><b>3층 SPOT</b>: EDM · 대형 사운드 시스템 · 메인 스테이지 앞 L석 · 포토존 · 흡연실</li><li>입장료: 두 층 모두 무료</li><li>두 층은 건물 안 계단으로 이어져 있어요.</li></ul>`],
        ['2층 GROOVE가 맞는 사람', `<ul><li>힙합·R&B를 좋아한다</li><li>혼자 왔다 — 혼술바 H석이 32석 있어요</li><li>무대 앞 스테이지석이나 일행과 테이블에 앉고 싶다</li><li>음악 사이사이 다트도 즐기고 싶다</li></ul>`],
        ['3층 SPOT이 맞는 사람', `<ul><li>EDM과 큰 사운드를 좋아한다</li><li>메인 스테이지를 바로 앞에서 보고 싶다(L석)</li><li>포토존에서 사진을 남기고 싶다</li></ul>`],
        ['DJ는 언제 시작하나요', `<p>문은 일–목 21:30, 금·토·공휴일 전날 21:00에 엽니다. 2층 DJ는 보통 21:00–22:00, 3층 DJ는 23:00부터 시작해 새벽 4–7시까지 이어져요. 그날 층별 타임테이블은 매일 오후 <a href="%%events%%">이벤트 페이지</a>와 <a href="%%floors%%">플로어 안내</a>에서 볼 수 있어요.</p>`],
        ['층마다 가격이 달라요', `<p>같은 술이라도 층마다 가격이 다릅니다. 예를 들어(원, 부가세 포함):</p><ul><li>예거마이스터: 2층 140,000 · 3층 200,000</li><li>잭다니엘스: 2층 170,000 · 3층 200,000</li><li>모엣 샹동: 2층 200,000 · 3층 250,000</li></ul><p>전체 가격은 <a href="%%menu%%">메뉴 페이지</a>, 세트 구성은 <a href="%%a:busan-club-table-bottle-price%%">테이블·바틀 세트 가격 가이드</a>를 보세요.</p>`],
        ['입장 규칙은 두 층 같아요', `<ul><li>연 나이 19세 이상 — ${BY}년생까지</li><li>실물 신분증 필수, 외국인은 여권 원본</li><li>트레이닝복·슬리퍼·과도한 캐주얼은 제한될 수 있어요</li></ul><p>자세한 내용은 <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a>에 있어요.</p>`],
        ['자리 맡고 싶다면', `<p>금·토요일이나 게스트 DJ 날은 <a href="%%reserve%%">예약 페이지</a>에서 층과 자리(테이블·혼술 H존 등)를 골라 남겨 주세요. 전화 0507-1301-5970도 가능합니다.</p>`],
      ],
    },
    en: {
      t: 'Busan Club Guide: Hip-Hop (2F) or EDM (3F)? Pick Your Floor',
      s: 'Groove & Spot in Seomyeon has two floors: 2F GROOVE for hip-hop & R&B with a 32-seat solo bar and darts, 3F SPOT for big-room EDM with stage seats and a photo zone. Here is how they differ.',
      h1: 'Hip-hop or EDM? Choosing your floor at a Seomyeon club',
      lede: 'One free entry, two very different nights. At Groove & Spot in Seomyeon, Busan, the 2nd and 3rd floors have different music, seats and prices. Here is what you need to pick the right one.',
      secs: [
        ['The short version', `<ul><li><b>2F GROOVE</b>: hip-hop & R&B · solo bar (seats H1–H32) · stage seats · tables · darts · smoking room</li><li><b>3F SPOT</b>: EDM on a big-room sound system · L seats facing the main stage · photo zone · smoking room</li><li>Entry: free for both floors</li><li>The floors are connected by stairs inside the building.</li></ul>`],
        ['Go to 2F GROOVE if…', `<ul><li>you want hip-hop and R&B</li><li>you came solo — there are 32 solo-bar seats (H seats)</li><li>you want stage seats or a table with your group</li><li>you like a game of darts between songs</li></ul>`],
        ['Go to 3F SPOT if…', `<ul><li>you want EDM and a big sound</li><li>you want to be right in front of the main stage (L seats)</li><li>you want photos at the photo zone</li></ul>`],
        ['When do the DJs start?', `<p>Doors open at 9:30 PM Sunday–Thursday and 9 PM on Fridays, Saturdays and nights before holidays. DJs usually start around 9–10 PM on 2F and at 11 PM on 3F, playing until 4–7 AM. Each floor's timetable goes up every afternoon on our <a href="%%events%%">events page</a> and <a href="%%floors%%">floors page</a>.</p>`],
        ['Prices differ by floor', `<p>The same bottle costs a different amount on each floor. A few examples (Korean won, VAT included):</p><ul><li>Jägermeister: 2F ₩140,000 · 3F ₩200,000</li><li>Jack Daniel's: 2F ₩170,000 · 3F ₩200,000</li><li>Moët & Chandon: 2F ₩200,000 · 3F ₩250,000</li></ul><p>See the full list on our <a href="%%menu%%">menu page</a>, or read our <a href="%%a:busan-club-table-bottle-price%%">table & bottle price guide</a>.</p>`],
        ['Same entry rules on both floors', `<ul><li>19+ by Korean year-age — born in ${BY} or earlier</li><li>Physical ID required; foreigners need an original passport</li><li>Tracksuits, slippers and overly casual outfits may be refused</li></ul><p>Details in our <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID guide</a>.</p>`],
        ['Want a seat saved?', `<p>On Fridays, Saturdays and guest DJ nights, use our <a href="%%reserve%%">booking page</a> to request a floor and seat type (table, solo bar and more). You can also call +82-507-1301-5970.</p>`],
      ],
    },
    ja: {
      t: '西面クラブ 2階ヒップホップ vs 3階EDM：自分に合うフロアは？',
      s: '釜山・西面のGroove & Spotは一つのビルに2フロア。2階GROOVE（ヒップホップ・R&B、一人飲みH1–H32、ダーツ）と3階SPOT（EDM、L席、フォトゾーン、喫煙室）の違いと料金差をまとめました。',
      h1: '2階ヒップホップと3階EDM、どっちのフロアが合う？',
      lede: '入場は一度、楽しみ方は二通り。釜山・西面のGroove & Spotは、2階と3階で音楽も席も料金も違います。今夜どちらで遊ぶか決めるためのポイントをまとめました。',
      secs: [
        ['ひと目で比較', `<ul><li><b>2階 GROOVE</b>：ヒップホップ・R&B／一人飲みバーH席（H1–H32）／ステージ席／テーブル／ダーツ／喫煙ルーム</li><li><b>3階 SPOT</b>：大型サウンドシステムのEDM／メインステージ前のL席／フォトゾーン／喫煙室</li><li>入場料：どちらのフロアも無料</li><li>2つのフロアは館内の階段でつながっています。</li></ul>`],
        ['2階GROOVEがおすすめの人', `<ul><li>ヒップホップやR&Bが好き</li><li>一人で来た — 一人飲みのH席が32席あります</li><li>ステージ前の席や、仲間とテーブルで楽しみたい</li><li>曲の合間にダーツもしたい</li></ul>`],
        ['3階SPOTがおすすめの人', `<ul><li>EDMと大音量が好き</li><li>メインステージを目の前で見たい（L席）</li><li>フォトゾーンで写真を残したい</li></ul>`],
        ['DJは何時から？', `<p>日〜木曜は21:30、金・土曜と祝前日は21:00オープン。DJは2階が21〜22時ごろ、3階が23時から始まり、明け方4〜7時まで続きます。フロア別のタイムテーブルは毎日午後に<a href="%%events%%">イベントページ</a>と<a href="%%floors%%">フロア案内</a>で公開しています。</p>`],
        ['フロアによって料金が違います', `<p>同じお酒でもフロアごとに料金が異なります。例（韓国ウォン・税込）：</p><ul><li>イエーガーマイスター：2階 140,000／3階 200,000</li><li>ジャックダニエル：2階 170,000／3階 200,000</li><li>モエ・エ・シャンドン：2階 200,000／3階 250,000</li></ul><p>全料金は<a href="%%menu%%">メニューページ</a>、セット内容は<a href="%%a:busan-club-table-bottle-price%%">テーブル・ボトルセット料金ガイド</a>をご覧ください。</p>`],
        ['入場ルールはどちらも同じ', `<ul><li>韓国の数え方で19歳以上 — ${BY}年生まれまで</li><li>実物の身分証が必須、外国人はパスポート原本</li><li>ジャージ・スリッパ・カジュアルすぎる服装はお断りする場合があります</li></ul><p>詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a>へ。</p>`],
        ['席を確保したいなら', `<p>金・土曜やゲストDJの日は、<a href="%%reserve%%">予約ページ</a>でフロアと席の種類（テーブル・一人飲みHゾーンなど）を選んでリクエストしてください。電話（+82-507-1301-5970）でも受け付けています。</p>`],
      ],
    },
    zh: {
      t: '釜山西面夜店：2楼嘻哈还是3楼EDM？选对楼层',
      s: '西面Groove & Spot一栋楼两层：2楼GROOVE是嘻哈和R&B，有32个单人吧台座位和飞镖；3楼SPOT是EDM，有主舞台L座、拍照区和吸烟室。楼层和价格差异一次看懂。',
      h1: '嘻哈还是EDM？西面夜店楼层怎么选',
      lede: '免费入场一次，两种完全不同的夜晚。釜山西面Groove & Spot的2楼和3楼，音乐、座位和价格都不一样。想好今晚去哪层，看这篇就够了。',
      secs: [
        ['一眼看懂', `<ul><li><b>2楼 GROOVE</b>：嘻哈、R&B · 单人吧台H座（H1–H32）· 舞台座 · 卡座 · 飞镖 · 吸烟室</li><li><b>3楼 SPOT</b>：大型音响的EDM · 主舞台前L座 · 拍照区 · 吸烟室</li><li>门票：两层都免费</li><li>两层之间有楼内楼梯相通。</li></ul>`],
        ['适合去2楼GROOVE的人', `<ul><li>喜欢嘻哈和R&B</li><li>一个人来 —— 有32个单人吧台座位（H座）</li><li>想坐舞台前，或和朋友订卡座</li><li>想在歌与歌之间玩两把飞镖</li></ul>`],
        ['适合去3楼SPOT的人', `<ul><li>喜欢EDM和震撼音响</li><li>想在主舞台正前方（L座）</li><li>想在拍照区留影</li></ul>`],
        ['DJ几点开始？', `<p>周日至周四21:30开门，周五、周六及节假日前夜21:00开门。2楼DJ一般21–22点开始，3楼DJ 23点开始，一直到凌晨4–7点。每层当晚的时间表每天下午发布在<a href="%%events%%">活动页面</a>和<a href="%%floors%%">楼层介绍</a>。</p>`],
        ['每层价格不同', `<p>同一款酒在不同楼层价格不一样。举例（韩元，含增值税）：</p><ul><li>野格：2楼 140,000 · 3楼 200,000</li><li>杰克丹尼：2楼 170,000 · 3楼 200,000</li><li>酩悦香槟：2楼 200,000 · 3楼 250,000</li></ul><p>完整价格见<a href="%%menu%%">酒水单页面</a>，套餐内容见<a href="%%a:busan-club-table-bottle-price%%">卡座与酒套餐价格攻略</a>。</p>`],
        ['两层入场规定相同', `<ul><li>按韩国年份计算19岁以上 —— ${BY}年及以前出生</li><li>必须携带实体证件，外国人请带护照原件</li><li>运动服、拖鞋和过于随意的穿着可能被拒绝入场</li></ul><p>详情见<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a>。</p>`],
        ['想提前留位？', `<p>周五、周六和客座DJ之夜，可以在<a href="%%reserve%%">预约页面</a>选择楼层和座位类型（卡座、单人H区等）提交申请，也可以打电话 +82-507-1301-5970。</p>`],
      ],
    },
  },
  {
    slug: 'busan-club-table-bottle-price',
    date: '2026-11-10',
    ko: {
      t: '서면 클럽 테이블·바틀 세트 가격 가이드 (2층·3층·바 메뉴)',
      s: '부산 서면 그루브앤스팟 실제 가격표. 칵테일 6,000원부터, 2층 바틀 140,000원부터, 2층 세트 200,000·500,000원, 3층 세트 600,000원부터. 원화·부가세 포함.',
      h1: '서면 클럽 술값, 얼마면 될까? 테이블·바틀 세트 가격 가이드',
      lede: '입장료는 없고, 술값은 어디서 무엇을 마시느냐에 따라 달라집니다. 그루브앤스팟 매장 메뉴판 기준 가격을 바 메뉴 → 2층 → 3층 순서로 정리했어요. 모든 가격은 원화, 부가세 포함입니다.',
      secs: [
        ['한눈에 보기', `<ul><li>입장료: 무료</li><li>칵테일: 6,000–10,000원</li><li>샷·밤: 6,000원부터</li><li>병맥주: 8,000–10,000원</li><li>2층 바틀: 80,000원부터(샴페인) · 140,000원부터(보드카·위스키 등)</li><li>2층 세트: 200,000원 · 280,000원 · 500,000원</li><li>3층 세트: 600,000원부터</li></ul>`],
        ['가볍게 마신다면: 바 메뉴', `<ul><li>칵테일: 보드카토닉·진토닉·럼콕 6,000원, 잭콕·제임슨 진저에일 8,000원, 롱아일랜드 아이스티 10,000원</li><li>샷: 예거샷·보드카샷 6,000원, 잭샷 7,000원, 헤네시샷 13,000원</li><li>병맥주: 호가든 8,000원, 버드와이저·코로나 9,000원, 스텔라·기네스 10,000원</li><li>무알콜: 자몽주스 7,000원, 카스 제로 9,000원</li><li>바 전용 바틀 세트: 80,000원(POTION ENERGY · KAMA TEQUILA · OPERA PRIMA)</li></ul><p>메뉴에 없는 칵테일·샷은 직원에게 물어보세요.</p>`],
        ['2층 바틀 가격', `<ul><li>샴페인: 오페라 프리마 브뤼 80,000원 · 딥 루미너스/킹/퀸/오로라 150,000원 · 모엣 샹동 200,000원</li><li>보드카: 앱솔루트·스미노프 140,000원 · 그레이구스 190,000원</li><li>위스키: 제임슨 140,000원 · 잭다니엘스·조니워커 블랙 170,000원</li><li>리큐르: 예거마이스터·말리부 140,000원 · 파이어볼 170,000원</li><li>코냑: 헤네시 VSOP 280,000원</li></ul>`],
        ['2층 세트 구성', `<ul><li><b>200,000원</b> — 잭다니엘스(오리지널·허니·애플 중 1병) + 오페라 프리마 브뤼 1병(서비스) + 안주</li><li><b>280,000원</b> — 헤네시 VSOP + 오페라 프리마 브뤼 1병(서비스)</li><li><b>500,000원</b> — 딥 루미너스·오로라·퀸·킹 중 3병 + 같은 샴페인 1병(서비스) + 안주</li></ul>`],
        ['3층 바틀 가격', `<ul><li>위스키: 제임슨 170,000원 · 잭다니엘스·조니워커 블랙 200,000원</li><li>보드카·리큐르·데킬라: 대부분 200,000원 · 그레이구스·아그와·힙노틱 250,000원</li><li>샴페인: 딥 루미너스/킹/퀸/오로라 200,000원 · 모엣 샹동 250,000원</li><li>코냑: 헤네시 VSOP 350,000원</li></ul>`],
        ['3층 샴페인 세트', `<p>메뉴판 표기(3+1 / 3B · 6+2 / 5B · 10B) 기준입니다.</p><ul><li>딥 루미너스·킹·퀸·오로라: 600,000원 · 1,200,000원 · 1,550,000원</li><li>모엣 샹동: 700,000원 · 1,200,000원 · 2,300,000원</li><li>모엣 N.I.R: 1,000,000원 · 1,650,000원 · 3,250,000원</li></ul><p>더 높은 등급(페리에주에·돔페리뇽·아르망디) 세트는 <a href="%%menu%%">메뉴 페이지</a>에 있어요.</p>`],
        ['같은 술, 층별 차이', `<ul><li>예거마이스터: 2층 140,000원 · 3층 200,000원</li><li>그레이구스: 2층 190,000원 · 3층 250,000원</li><li>모엣 샹동: 2층 200,000원 · 3층 250,000원</li></ul><p>층마다 분위기도 달라요. <a href="%%a:busan-club-hiphop-vs-edm-floor%%">2층 힙합 vs 3층 EDM 비교</a>를 참고하세요.</p>`],
        ['결제와 예약', `<ul><li>신용카드·체크카드, NFC 모바일 결제 가능</li><li>금·토요일과 게스트 DJ 날은 테이블 예약 추천 — <a href="%%reserve%%">예약 페이지</a>에서 날짜·인원·바틀 세트를 남겨 주세요</li><li>전화: 0507-1301-5970</li></ul>`],
      ],
    },
    en: {
      t: 'Busan Club Prices: Table & Bottle Service at a Seomyeon Club',
      s: 'Real prices at Groove & Spot, Seomyeon: cocktails from ₩6,000, beer from ₩8,000, 2F bottles from ₩140,000, 2F sets ₩200,000–₩500,000, 3F sets from ₩600,000. Korean won, VAT included.',
      h1: 'How much does a night out cost? Table and bottle prices in Seomyeon, Busan',
      lede: "There's no cover charge — what you spend depends on where you sit and what you drink. Here are the prices from our in-store menu, from the bar to 2F and 3F bottle service. All prices are in Korean won (₩) with VAT included.",
      secs: [
        ['Price overview', `<ul><li>Entry: free</li><li>Cocktails: ₩6,000–₩10,000</li><li>Shots & bombs: from ₩6,000</li><li>Bottled beer: ₩8,000–₩10,000</li><li>2F bottles: champagne from ₩80,000, spirits from ₩140,000</li><li>2F sets: ₩200,000 · ₩280,000 · ₩500,000</li><li>3F sets: from ₩600,000</li></ul>`],
        ['Just a few drinks: the bar menu', `<ul><li>Cocktails: vodka tonic, gin tonic, rum & coke ₩6,000 · Jack & coke, Jameson ginger ale ₩8,000 · Long Island iced tea ₩10,000</li><li>Shots: Jäger or vodka ₩6,000 · Jack ₩7,000 · Hennessy ₩13,000</li><li>Bottled beer: Hoegaarden ₩8,000 · Budweiser, Corona ₩9,000 · Stella, Guinness ₩10,000</li><li>Non-alcoholic: grapefruit juice ₩7,000 · Cass Zero ₩9,000</li><li>Bar-only bottle sets: ₩80,000 (Potion Energy · Kama Tequila · Opera Prima)</li></ul><p>Want something not on the menu? Just ask the staff.</p>`],
        ['2F bottle prices', `<ul><li>Champagne: Opera Prima Brut ₩80,000 · Deep / King / Queen / Aurora ₩150,000 · Moët & Chandon ₩200,000</li><li>Vodka: Absolut, Smirnoff ₩140,000 · Grey Goose ₩190,000</li><li>Whisky: Jameson ₩140,000 · Jack Daniel's, Johnnie Walker Black ₩170,000</li><li>Liqueur: Jägermeister, Malibu ₩140,000 · Fireball ₩170,000</li><li>Cognac: Hennessy VSOP ₩280,000</li></ul>`],
        ['2F bottle sets', `<ul><li><b>₩200,000</b> — one Jack Daniel's (original, Honey or Apple) + one free Opera Prima Brut + snacks</li><li><b>₩280,000</b> — Hennessy VSOP + one free Opera Prima Brut</li><li><b>₩500,000</b> — three bottles of Deep, Aurora, Queen or King + one more free + snacks</li></ul>`],
        ['3F bottle prices', `<ul><li>Whisky: Jameson ₩170,000 · Jack Daniel's, Johnnie Walker Black ₩200,000</li><li>Vodka, liqueur, tequila: mostly ₩200,000 · Grey Goose, Agwa, Hpnotiq ₩250,000</li><li>Champagne: Deep / King / Queen / Aurora ₩200,000 · Moët & Chandon ₩250,000</li><li>Cognac: Hennessy VSOP ₩350,000</li></ul>`],
        ['3F champagne sets', `<p>Three sizes, as listed on our menu (3+1 / 3B · 6+2 / 5B · 10B):</p><ul><li>Deep, King, Queen, Aurora: ₩600,000 · ₩1,200,000 · ₩1,550,000</li><li>Moët & Chandon: ₩700,000 · ₩1,200,000 · ₩2,300,000</li><li>Moët N.I.R: ₩1,000,000 · ₩1,650,000 · ₩3,250,000</li></ul><p>Premium sets (Perrier-Jouët, Dom Pérignon, Armand de Brignac) are on the <a href="%%menu%%">menu page</a>.</p>`],
        ['Same bottle, different floor', `<ul><li>Jägermeister: 2F ₩140,000 · 3F ₩200,000</li><li>Grey Goose: 2F ₩190,000 · 3F ₩250,000</li><li>Moët & Chandon: 2F ₩200,000 · 3F ₩250,000</li></ul><p>The vibe is different too — see <a href="%%a:busan-club-hiphop-vs-edm-floor%%">hip-hop (2F) vs EDM (3F)</a>.</p>`],
        ['Paying and booking', `<ul><li>Credit and debit cards and contactless (NFC) mobile payments accepted</li><li>On Fridays, Saturdays and guest DJ nights, book a table on our <a href="%%reserve%%">booking page</a> with your date, group size and bottle set</li><li>Phone: +82-507-1301-5970</li></ul>`],
      ],
    },
    ja: {
      t: '西面クラブのテーブル・ボトルセット料金ガイド（2階・3階・バー）',
      s: '釜山・西面Groove & Spotの実際の料金。カクテル6,000ウォン〜、2階ボトル140,000ウォン〜、2階セット200,000・500,000ウォン、3階セット600,000ウォン〜。韓国ウォン・税込。',
      h1: '西面クラブ、いくらあれば遊べる？テーブル・ボトルセット料金ガイド',
      lede: '入場料はなく、お酒代はどこで何を飲むかで変わります。Groove & Spotの店内メニュー表をもとに、バー → 2階 → 3階の順に料金をまとめました。料金はすべて韓国ウォン・税込です。',
      secs: [
        ['ひと目でわかる料金', `<ul><li>入場料：無料</li><li>カクテル：6,000〜10,000ウォン</li><li>ショット・ボム：6,000ウォン〜</li><li>瓶ビール：8,000〜10,000ウォン</li><li>2階ボトル：シャンパン80,000ウォン〜、スピリッツ140,000ウォン〜</li><li>2階セット：200,000／280,000／500,000ウォン</li><li>3階セット：600,000ウォン〜</li></ul>`],
        ['軽く飲むならバーメニュー', `<ul><li>カクテル：ウォッカトニック・ジントニック・ラムコーク6,000ウォン、ジャックコーク・ジェムソンジンジャーエール8,000ウォン、ロングアイランドアイスティー10,000ウォン</li><li>ショット：イエーガー・ウォッカ6,000ウォン、ジャック7,000ウォン、ヘネシー13,000ウォン</li><li>瓶ビール：ヒューガルデン8,000ウォン、バドワイザー・コロナ9,000ウォン、ステラ・ギネス10,000ウォン</li><li>ノンアルコール：グレープフルーツジュース7,000ウォン、カスゼロ9,000ウォン</li><li>バー専用ボトルセット：80,000ウォン（POTION ENERGY・KAMA TEQUILA・OPERA PRIMA）</li></ul><p>メニューにないカクテルやショットはスタッフにお尋ねください。</p>`],
        ['2階のボトル料金', `<ul><li>シャンパン：オペラ・プリマ・ブリュット80,000ウォン、ディープ／キング／クイーン／オーロラ150,000ウォン、モエ・エ・シャンドン200,000ウォン</li><li>ウォッカ：アブソルート・スミノフ140,000ウォン、グレイグース190,000ウォン</li><li>ウイスキー：ジェムソン140,000ウォン、ジャックダニエル・ジョニーウォーカー黒170,000ウォン</li><li>リキュール：イエーガーマイスター・マリブ140,000ウォン、ファイアボール170,000ウォン</li><li>コニャック：ヘネシーVSOP 280,000ウォン</li></ul>`],
        ['2階のセット内容', `<ul><li><b>200,000ウォン</b> — ジャックダニエル（オリジナル・ハニー・アップルから1本）＋オペラ・プリマ・ブリュット1本（サービス）＋おつまみ</li><li><b>280,000ウォン</b> — ヘネシーVSOP＋オペラ・プリマ・ブリュット1本（サービス）</li><li><b>500,000ウォン</b> — ディープ・オーロラ・クイーン・キングから3本＋同じシャンパン1本（サービス）＋おつまみ</li></ul>`],
        ['3階のボトル料金', `<ul><li>ウイスキー：ジェムソン170,000ウォン、ジャックダニエル・ジョニーウォーカー黒200,000ウォン</li><li>ウォッカ・リキュール・テキーラ：ほとんど200,000ウォン、グレイグース・アグワ・ヒプノティック250,000ウォン</li><li>シャンパン：ディープ／キング／クイーン／オーロラ200,000ウォン、モエ・エ・シャンドン250,000ウォン</li><li>コニャック：ヘネシーVSOP 350,000ウォン</li></ul>`],
        ['3階のシャンパンセット', `<p>メニュー表の表記（3+1 / 3B・6+2 / 5B・10B）の3サイズです。</p><ul><li>ディープ・キング・クイーン・オーロラ：600,000／1,200,000／1,550,000ウォン</li><li>モエ・エ・シャンドン：700,000／1,200,000／2,300,000ウォン</li><li>モエN.I.R：1,000,000／1,650,000／3,250,000ウォン</li></ul><p>さらに上のセット（ペリエ・ジュエ、ドンペリニヨン、アルマン・ド・ブリニャック）は<a href="%%menu%%">メニューページ</a>にあります。</p>`],
        ['同じお酒でもフロアで違う', `<ul><li>イエーガーマイスター：2階140,000／3階200,000ウォン</li><li>グレイグース：2階190,000／3階250,000ウォン</li><li>モエ・エ・シャンドン：2階200,000／3階250,000ウォン</li></ul><p>雰囲気も違います。<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2階ヒップホップ vs 3階EDM</a>もどうぞ。</p>`],
        ['お支払いと予約', `<ul><li>クレジットカード・デビットカード、NFCのモバイル決済が使えます</li><li>金・土曜やゲストDJの日はテーブル予約がおすすめ — <a href="%%reserve%%">予約ページ</a>で日付・人数・ボトルセットをお知らせください</li><li>電話：+82-507-1301-5970</li></ul>`],
      ],
    },
    zh: {
      t: '釜山西面夜店卡座与酒套餐价格攻略（2楼·3楼·吧台）',
      s: '釜山西面Groove & Spot真实价格：鸡尾酒6,000韩元起，2楼整瓶140,000韩元起，2楼套餐200,000–500,000韩元，3楼套餐600,000韩元起。韩元计价，含增值税。',
      h1: '西面夜店要花多少钱？卡座与酒套餐价格一览',
      lede: '不收门票，花多少取决于你坐哪、喝什么。以下是Groove & Spot店内酒水单的价格，按吧台 → 2楼 → 3楼整理。所有价格以韩元计，含增值税。',
      secs: [
        ['价格速览', `<ul><li>门票：免费</li><li>鸡尾酒：6,000–10,000韩元</li><li>子弹杯·炸弹酒：6,000韩元起</li><li>瓶装啤酒：8,000–10,000韩元</li><li>2楼整瓶：香槟80,000韩元起，烈酒140,000韩元起</li><li>2楼套餐：200,000 · 280,000 · 500,000韩元</li><li>3楼套餐：600,000韩元起</li></ul>`],
        ['小酌一下：吧台酒水', `<ul><li>鸡尾酒：伏特加汤力、金汤力、朗姆可乐6,000韩元；杰克可乐、尊美醇姜汁汽水8,000韩元；长岛冰茶10,000韩元</li><li>子弹杯：野格、伏特加6,000韩元；杰克丹尼7,000韩元；轩尼诗13,000韩元</li><li>瓶装啤酒：福佳白8,000韩元；百威、科罗娜9,000韩元；时代、健力士10,000韩元</li><li>无酒精：西柚汁7,000韩元；Cass Zero 9,000韩元</li><li>吧台专属酒套餐：80,000韩元（POTION ENERGY · KAMA TEQUILA · OPERA PRIMA）</li></ul><p>想喝菜单上没有的鸡尾酒或子弹杯，可以问工作人员。</p>`],
        ['2楼整瓶价格', `<ul><li>香槟：Opera Prima Brut 80,000韩元；Deep / King / Queen / Aurora 150,000韩元；酩悦香槟200,000韩元</li><li>伏特加：绝对伏特加、斯米诺140,000韩元；灰雁190,000韩元</li><li>威士忌：尊美醇140,000韩元；杰克丹尼、尊尼获加黑牌170,000韩元</li><li>利口酒：野格、马利宝140,000韩元；火龙肉桂威士忌170,000韩元</li><li>干邑：轩尼诗VSOP 280,000韩元</li></ul>`],
        ['2楼套餐内容', `<ul><li><b>200,000韩元</b> —— 杰克丹尼（原味、蜂蜜、苹果任选1瓶）+ 赠送Opera Prima Brut 1瓶 + 小食</li><li><b>280,000韩元</b> —— 轩尼诗VSOP + 赠送Opera Prima Brut 1瓶</li><li><b>500,000韩元</b> —— Deep、Aurora、Queen、King任选3瓶 + 同款再送1瓶 + 小食</li></ul>`],
        ['3楼整瓶价格', `<ul><li>威士忌：尊美醇170,000韩元；杰克丹尼、尊尼获加黑牌200,000韩元</li><li>伏特加、利口酒、龙舌兰：大多200,000韩元；灰雁、Agwa、Hpnotiq 250,000韩元</li><li>香槟：Deep / King / Queen / Aurora 200,000韩元；酩悦香槟250,000韩元</li><li>干邑：轩尼诗VSOP 350,000韩元</li></ul>`],
        ['3楼香槟套餐', `<p>按酒水单标注分三档（3+1 / 3B · 6+2 / 5B · 10B）：</p><ul><li>Deep、King、Queen、Aurora：600,000 · 1,200,000 · 1,550,000韩元</li><li>酩悦香槟：700,000 · 1,200,000 · 2,300,000韩元</li><li>酩悦N.I.R：1,000,000 · 1,650,000 · 3,250,000韩元</li></ul><p>更高档的套餐（巴黎之花、唐培里侬、黑桃A）见<a href="%%menu%%">酒水单页面</a>。</p>`],
        ['同一款酒，楼层不同价格不同', `<ul><li>野格：2楼140,000 · 3楼200,000韩元</li><li>灰雁：2楼190,000 · 3楼250,000韩元</li><li>酩悦香槟：2楼200,000 · 3楼250,000韩元</li></ul><p>两层氛围也不同，可以看看<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2楼嘻哈 vs 3楼EDM</a>。</p>`],
        ['付款与预约', `<ul><li>接受信用卡、借记卡和NFC手机支付</li><li>周五、周六和客座DJ之夜建议预订卡座 —— 在<a href="%%reserve%%">预约页面</a>留下日期、人数和想要的酒套餐</li><li>电话：+82-507-1301-5970</li></ul>`],
      ],
    },
  },
  {
    slug: 'how-to-get-to-seomyeon-club',
    date: '2026-11-19',
    ko: {
      t: '부산역·해운대·김해공항에서 서면 클럽 가는 법 (지하철·택시)',
      s: '부산역에서 지하철 1호선 약 15분, 해운대에서 2호선 약 35분·택시 약 25분, 김해공항에서 경전철+2호선 약 45분. 서면역 3번 출구 도보 3분, 그루브앤스팟 가는 길과 귀가 팁.',
      h1: '부산역·해운대·김해공항에서 서면 클럽 가는 법',
      lede: '그루브앤스팟은 서면역 3번 출구에서 걸어서 3분이에요. 부산 어디에서 출발하든 서면역까지만 오면 됩니다. 출발지별로 가장 간단한 방법과 택시 타는 법, 집에 가는 방법까지 정리했어요.',
      secs: [
        ['한눈에 보기', `<ul><li><b>부산역에서</b>: 지하철 1호선 약 15분</li><li><b>해운대에서</b>: 지하철 2호선 약 35분 · 택시 약 25분</li><li><b>김해공항에서</b>: 경전철로 사상역 → 2호선 환승, 약 45분</li><li><b>내리는 곳</b>: 서면역 3번 출구, 걸어서 3분</li><li><b>주소</b>: 부산 부산진구 중앙대로680번가길 52 (2·3층)</li></ul>`],
        ['목적지는 서면역 3번 출구', `<p>서면역은 부산 지하철 <b>1호선과 2호선</b>이 함께 서는 역이에요. 어느 노선으로 왔든 <b>3번 출구</b>로 나오면 3분이면 도착합니다.</p>
<p>그루브앤스팟은 한 건물의 2층과 3층이에요. <b>2층 GROOVE</b>는 힙합·R&B, <b>3층 SPOT</b>은 EDM입니다. 지도 앱으로 바로 찾고 싶다면 <a href="%%info%%">안내 페이지</a>의 카카오맵·네이버지도·구글맵 버튼을 누르세요.</p>`],
        ['부산역에서: 1호선 한 번에', `<p>부산역에서 지하철 <b>1호선</b>을 타면 갈아타지 않고 서면역까지 약 15분이에요. 서면역에서 내려 3번 출구로 나오면 됩니다.</p>`],
        ['해운대에서: 2호선 또는 택시', `<ul><li><b>지하철</b>: 2호선으로 약 35분. 서면역에서 내려 3번 출구로 나오세요.</li><li><b>택시</b>: 약 25분.</li></ul>
<p>시간은 대략적인 기준이라 도로 사정 등에 따라 달라질 수 있어요.</p>`],
        ['김해공항에서: 경전철 → 사상역 → 2호선', `<ol><li>김해공항에서 <b>경전철</b>을 타고 <b>사상역</b>까지 가요.</li><li>사상역에서 지하철 <b>2호선</b>으로 갈아타요.</li><li><b>서면역</b>에서 내려 3번 출구로 나오면 끝.</li></ol>
<p>전체 약 45분이에요. 비행기에서 내려 바로 온다면, 입구에서 확인하는 <b>실물 신분증</b>(외국인은 여권 원본)을 바로 꺼낼 수 있게 챙겨 두세요.</p>`],
        ['택시 탈 때 보여 줄 주소', `<p>기사님께 아래 주소를 보여 주면 됩니다.</p>
<p><b>서면 그루브앤스팟, 부산 부산진구 중앙대로680번가길 52</b></p>
<p>택시는 카카오T 앱으로 부르면 편해요.</p>`],
        ['차를 가져온다면', `<p>그루브앤스팟 전용 주차장은 없어요. 서면역 근처 공영·민영 주차장을 이용해야 하고, 술을 마실 계획이라면 차는 두고 지하철이나 택시로 오세요.</p>`],
        ['집에 갈 때는 택시', `<p>부산 지하철은 자정 무렵 끊겨요. 클럽은 일–목 06:00, 금·토·공휴일 전날 07:00까지 영업하니, 늦게까지 놀 계획이라면 귀가는 택시(카카오T)로 생각해 두세요.</p>`],
        ['출발 전 체크리스트', `<ul><li>입장료 무료, 연 나이 19세 이상 — ${BY}년생까지</li><li>실물 신분증 필수, 사진·사본은 안 돼요. 외국인은 여권 원본</li><li>트레이닝복·슬리퍼·과도한 캐주얼은 제한될 수 있어요 → <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a></li><li>문 여는 시간: 일–목 21:30, 금·토·공휴일 전날 21:00</li><li>오늘 밤 DJ는 매일 오후 <a href="%%events%%">이벤트 페이지</a>에 올라와요</li><li>외국인 친구와 함께라면 <a href="%%a:busan-club-foreigners-faq%%">외국인 FAQ</a>도 확인하세요</li></ul>`],
      ],
    },
    en: {
      t: 'How to Get to Seomyeon from Busan Station, Haeundae & Gimhae Airport',
      s: 'Getting to a Seomyeon club in Busan: Line 1 from Busan Station (about 15 min), Line 2 or a taxi from Haeundae, light rail + Line 2 from Gimhae Airport (about 45 min). Then 3 min from Exit 3.',
      h1: 'How to get to Seomyeon from Busan Station, Haeundae and Gimhae Airport',
      lede: 'Groove & Spot is a 3-minute walk from Seomyeon Station Exit 3, so wherever you start in Busan, all you have to do is reach Seomyeon Station. Here is the simplest route from each starting point, plus taxi tips and how to get back to your hotel.',
      secs: [
        ['Quick routes', `<ul><li><b>From Busan Station</b>: Metro Line 1, about 15 min</li><li><b>From Haeundae</b>: Metro Line 2, about 35 min — or about 25 min by taxi</li><li><b>From Gimhae Airport</b>: light rail to Sasang, then Line 2 — about 45 min</li><li><b>Get off at</b>: Seomyeon Station, Exit 3, then a 3-minute walk</li><li><b>Address</b>: 52 Jungang-daero 680beon-ga-gil, Busanjin-gu, Busan (2F–3F)</li></ul>`],
        ['Your target: Seomyeon Station Exit 3', `<p>Seomyeon Station is served by both Busan Metro <b>Line 1 and Line 2</b>. Whichever line you arrive on, leave by <b>Exit 3</b> and you'll be at the club in about 3 minutes.</p>
<p>The club takes up the 2nd and 3rd floors of one building: <b>2F GROOVE</b> for hip-hop and R&B, <b>3F SPOT</b> for EDM. To open it in a map app, use the KakaoMap, Naver Map or Google Maps buttons on our <a href="%%info%%">info page</a>.</p>`],
        ['Busan Station to Seomyeon: one ride on Line 1', `<p>From Busan Station, take Metro <b>Line 1</b> straight to Seomyeon — no transfer, about 15 minutes. Get off at Seomyeon and head for Exit 3.</p>`],
        ['Haeundae to Seomyeon: Line 2 or a taxi', `<ul><li><b>Metro</b>: Line 2, about 35 minutes. Get off at Seomyeon and take Exit 3.</li><li><b>Taxi</b>: about 25 minutes.</li></ul>
<p>Times are rough guides and can change with traffic.</p>`],
        ['Gimhae Airport to Seomyeon: light rail, then Line 2', `<ol><li>At Gimhae Airport, take the <b>light rail</b> to <b>Sasang</b>.</li><li>At Sasang, change to Metro <b>Line 2</b>.</li><li>Get off at <b>Seomyeon</b> and take Exit 3.</li></ol>
<p>About 45 minutes in total. Coming straight from your flight? Keep your <b>original passport</b> where you can reach it — it's checked at the door.</p>`],
        ['Taking a taxi: show this address', `<p>Show your driver the Korean address:</p>
<p><b>서면 그루브앤스팟, 부산 부산진구 중앙대로680번가길 52</b></p>
<p>The Kakao T app is the easiest way to call a taxi.</p>`],
        ['Driving?', `<p>There's no private parking at the club, so you'd need a public or private lot near Seomyeon Station. If you plan to drink, leave the car behind and take the metro or a taxi.</p>`],
        ['Getting back to your hotel', `<p>The Busan metro stops running around midnight, while the club stays open until 6 AM Sunday to Thursday and 7 AM on Fridays, Saturdays and nights before holidays. If you're staying late, plan on a taxi home — Kakao T makes it easy.</p>`],
        ['Before you leave', `<ul><li>Entry is free; 19+ by Korean year-age — born in ${BY} or earlier</li><li>Bring your original passport — photos and copies are not accepted</li><li>Tracksuits, slippers and overly casual outfits may be refused → <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID guide</a></li><li>Doors open at 9:30 PM Sunday to Thursday, 9 PM on Fridays, Saturdays and nights before holidays</li><li>Tonight's DJs go up every afternoon on our <a href="%%events%%">events page</a></li><li>More answers for travelers in our <a href="%%a:busan-club-foreigners-faq%%">clubbing in Busan as a foreigner FAQ</a></li></ul>`],
      ],
    },
    ja: {
      t: '釜山駅・海雲台・金海空港から西面のクラブへの行き方（地下鉄・タクシー）',
      s: '釜山駅から地下鉄1号線で約15分、海雲台から2号線で約35分・タクシーで約25分、金海空港から軽電鉄＋2号線で約45分。西面駅3番出口から徒歩3分のGroove & Spotへの行き方と帰り方。',
      h1: '釜山駅・海雲台・金海空港から西面のクラブへの行き方',
      lede: 'Groove & Spotは西面駅3番出口から徒歩3分。釜山のどこから出発しても、西面駅まで来ればほぼ到着です。出発地ごとのいちばん簡単なルートと、タクシーの乗り方、ホテルへの帰り方をまとめました。',
      secs: [
        ['ルートまとめ', `<ul><li><b>釜山駅から</b>：地下鉄1号線で約15分</li><li><b>海雲台から</b>：地下鉄2号線で約35分／タクシーで約25分</li><li><b>金海空港から</b>：軽電鉄で沙上へ→2号線に乗り換え、約45分</li><li><b>降りる駅</b>：西面駅3番出口から徒歩3分</li><li><b>住所</b>：釜山広域市 釜山鎮区 中央大路680番街キル52（2・3階）</li></ul>`],
        ['目指すのは西面駅3番出口', `<p>西面駅には釜山地下鉄の<b>1号線と2号線</b>が乗り入れています。どちらの路線で来ても、<b>3番出口</b>を出れば3分ほどで着きます。</p>
<p>クラブは一つのビルの2階と3階。<b>2階GROOVE</b>はヒップホップ・R&B、<b>3階SPOT</b>はEDMです。地図アプリで開くなら、<a href="%%info%%">アクセスページ</a>のKakaoMap・NAVER地図・Googleマップのボタンが便利です。</p>`],
        ['釜山駅から：1号線で乗り換えなし', `<p>釜山駅から地下鉄<b>1号線</b>に乗れば、乗り換えなしで西面駅まで約15分。西面駅で降りたら3番出口へ向かってください。</p>`],
        ['海雲台から：2号線かタクシー', `<ul><li><b>地下鉄</b>：2号線で約35分。西面駅で降りて3番出口へ。</li><li><b>タクシー</b>：約25分。</li></ul>
<p>所要時間は目安です。道路状況などによって変わります。</p>`],
        ['金海空港から：軽電鉄→沙上→2号線', `<ol><li>金海空港から<b>軽電鉄</b>で<b>沙上（ササン）</b>へ。</li><li>沙上で地下鉄<b>2号線</b>に乗り換え。</li><li><b>西面</b>で降りて3番出口へ。</li></ol>
<p>全体で約45分です。飛行機を降りてそのまま来るなら、入口で確認する<b>パスポート原本</b>をすぐ出せるところに入れておきましょう。</p>`],
        ['タクシーではこの住所を見せて', `<p>運転手さんには韓国語の住所を見せてください。</p>
<p><b>서면 그루브앤스팟, 부산 부산진구 중앙대로680번가길 52</b></p>
<p>タクシーはKakao Tアプリで呼ぶと便利です。</p>`],
        ['車で来る場合', `<p>専用駐車場はありません。西面駅周辺の駐車場を利用することになります。お酒を飲むなら車は置いて、地下鉄かタクシーで来てください。</p>`],
        ['帰りはタクシーで', `<p>釜山の地下鉄は深夜0時ごろに終わります。クラブは日〜木曜は翌6:00、金・土曜と祝前日は翌7:00まで営業しているので、遅くまで遊ぶならホテルへはタクシー（Kakao T）で帰るつもりでいましょう。</p>`],
        ['出発前のチェックリスト', `<ul><li>入場無料、韓国の数え方で19歳以上 — ${BY}年生まれまで</li><li>パスポート原本が必須。写真・コピーは不可</li><li>ジャージ・スリッパ・カジュアルすぎる服装はお断りする場合があります → <a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a></li><li>オープン：日〜木曜21:30、金・土曜と祝前日21:00</li><li>今夜のDJは毎日午後に<a href="%%events%%">イベントページ</a>で公開</li><li>そのほかの疑問は<a href="%%a:busan-club-foreigners-faq%%">外国人向けよくある質問</a>へ</li></ul>`],
      ],
    },
    zh: {
      t: '从釜山站、海云台、金海机场去西面夜店怎么走（地铁·打车）',
      s: '釜山站坐地铁1号线约15分钟，海云台坐2号线约35分钟或打车约25分钟，金海机场坐轻轨换乘2号线约45分钟。西面站3号出口步行3分钟到Groove & Spot，附回程建议。',
      h1: '从釜山站、海云台、金海机场去西面夜店：交通攻略',
      lede: 'Groove & Spot在西面站3号出口步行3分钟。不管你从釜山哪里出发，只要到了西面站就差不多到了。下面按出发地整理了最简单的路线，还有打车和回酒店的小贴士。',
      secs: [
        ['路线速览', `<ul><li><b>从釜山站</b>：地铁1号线约15分钟</li><li><b>从海云台</b>：地铁2号线约35分钟／打车约25分钟</li><li><b>从金海机场</b>：轻轨到沙上站，换乘2号线，约45分钟</li><li><b>下车站</b>：西面站3号出口，步行3分钟</li><li><b>地址</b>：釜山 釜山镇区 中央大路680番街路52号（2–3楼）</li></ul>`],
        ['目的地：西面站3号出口', `<p>西面站是釜山地铁<b>1号线和2号线</b>都经过的车站。不管坐哪条线来，从<b>3号出口</b>出来走3分钟左右就到。</p>
<p>夜店在同一栋楼的2楼和3楼：<b>2楼GROOVE</b>是嘻哈和R&B，<b>3楼SPOT</b>是EDM。想用地图App导航，可以点<a href="%%info%%">须知页面</a>上的KakaoMap、NAVER地图、谷歌地图按钮。</p>`],
        ['从釜山站：1号线直达', `<p>在釜山站坐地铁<b>1号线</b>，不用换乘，约15分钟到西面站。下车后走3号出口。</p>`],
        ['从海云台：2号线或打车', `<ul><li><b>地铁</b>：2号线约35分钟，在西面站下车走3号出口。</li><li><b>打车</b>：约25分钟。</li></ul>
<p>时间仅供参考，会因路况等有所变化。</p>`],
        ['从金海机场：轻轨→沙上→2号线', `<ol><li>在金海机场坐<b>轻轨</b>到<b>沙上站</b>。</li><li>在沙上站换乘地铁<b>2号线</b>。</li><li>在<b>西面站</b>下车，走3号出口。</li></ol>
<p>全程约45分钟。如果下了飞机直接过来，请把<b>护照原件</b>放在随手能拿到的地方，入场时要查验。</p>`],
        ['打车时给司机看这个地址', `<p>请给司机看韩文地址：</p>
<p><b>서면 그루브앤스팟, 부산 부산진구 중앙대로680번가길 52</b></p>
<p>用Kakao T App叫车最方便。</p>`],
        ['开车来的话', `<p>夜店没有专用停车场，需要使用西面站附近的停车场。如果要喝酒，请把车留下，坐地铁或打车过来。</p>`],
        ['回酒店建议打车', `<p>釜山地铁大约午夜停运，而夜店周日至周四营业到次日6:00，周五、周六及节假日前夜营业到次日7:00。玩到很晚的话，回程请打算打车（Kakao T）。</p>`],
        ['出发前确认清单', `<ul><li>免费入场，按韩国年份计算19岁以上 —— ${BY}年及以前出生</li><li>必须携带护照原件，照片和复印件无效</li><li>运动服、拖鞋和过于随意的穿着可能被拒绝入场 → <a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a></li><li>开门时间：周日至周四21:30，周五、周六及节假日前夜21:00</li><li>今晚的DJ阵容每天下午更新在<a href="%%events%%">活动页面</a></li><li>更多问题见<a href="%%a:busan-club-foreigners-faq%%">外国游客常见问题</a></li></ul>`],
      ],
    },
  },
  {
    slug: 'busan-club-alone-solo-bar',
    date: '2026-11-19',
    ko: {
      t: '부산 클럽 혼자 가도 될까? 서면 혼술바 H석 혼자 놀기 가이드',
      s: '혼자 클럽 가도 괜찮을까? 서면 그루브앤스팟 2층 혼술바존 H석(H1–H32), 입장 무료·연 나이 19세·실물 신분증, 칵테일 6,000원부터 바 메뉴 가격, 층 이동과 귀가 팁까지.',
      h1: '부산 서면 클럽, 혼자 가도 괜찮아요',
      lede: '"혼자 클럽 가면 이상하지 않을까?" 걱정하지 않아도 돼요. 그루브앤스팟 2층에는 혼자 와도 편하게 앉을 수 있는 혼술바존이 있습니다. 혼자 가는 날 알아 두면 좋은 것만 모았어요.',
      secs: [
        ['한눈에 보기', `<ul><li>혼자 와도 OK — 2층 혼술바존 H석(H1–H32, 32석)</li><li>입장료 무료, 예약 없이도 입장 가능 (금·토는 게스트리스트 추천)</li><li>연 나이 19세 이상(${BY}년생까지), 실물 신분증 필수 · 외국인은 여권 원본</li><li>바 메뉴: 칵테일 6,000–10,000원 · 샷 6,000원부터 · 병맥주 8,000–10,000원</li><li>영업: 일–목 21:30–06:00 · 금·토·공휴일 전날 21:00–07:00</li></ul>`],
        ['혼자라면 2층 혼술바존 H석', `<p>2층 GROOVE에는 혼자 와도 편한 <b>혼술바존</b>이 있어요. 자리 번호는 <b>H1부터 H32까지, 모두 32석</b>이에요. 힙합·R&B를 들으며 한 잔 하기 좋은 자리입니다.</p>
<p>2층에는 다트도 있어서 음악 사이사이 즐길 거리가 있어요. 층 전체 배치는 <a href="%%floors%%">플로어 안내</a>의 테이블 배치도에서 볼 수 있어요.</p>`],
        ['H존 자리를 미리 말해 두려면', `<p>예약 없이 와도 됩니다. 다만 금·토요일이나 게스트 DJ 날은 미리 예약하는 걸 추천해요. <a href="%%reserve%%">예약 페이지</a>에서 예약 종류를 <b>'혼술 H존'</b>으로 골라 남기면 되고, WhatsApp·인스타그램 DM(@groovenspot)이나 전화 0507-1301-5970으로도 문의할 수 있어요.</p>`],
        ['입구에서: 신분증 하나면 돼요', `<ul><li>입장료는 없어요.</li><li>연 나이 19세 이상 — 올해는 ${BY}년생까지 들어올 수 있어요.</li><li>주민등록증·운전면허증·여권 같은 실물 신분증이 꼭 필요해요. 휴대폰 사진이나 사본은 안 되고, 외국인은 여권 원본이에요.</li><li>트레이닝복, 슬리퍼·스포츠 샌들, 과도한 캐주얼은 입장이 제한될 수 있어요.</li></ul>
<p>자세한 기준은 <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a>를 보세요.</p>`],
        ['바에서 한 잔씩 주문하기', `<p>혼자라면 바틀보다 바 메뉴로 한 잔씩 마시는 게 부담이 적어요. 가격은 원화, 부가세 포함이고 현장 사정에 따라 바뀔 수 있어요.</p>
<ul><li>칵테일: 보드카토닉·진토닉·럼콕 6,000원, 잭콕·제임슨 진저엘 8,000원, 롱아일랜드 아이스티 10,000원</li><li>샷·밤: 예거샷·예거밤·보드카샷 6,000원, 잭샷 7,000원</li><li>병맥주: 호가든 8,000원, 버드와이저·코로나 9,000원, 스텔라·기네스 10,000원</li><li>무알콜: 자몽주스 7,000원, 신데렐라 8,000원, 카스 제로 9,000원</li></ul>
<p>메뉴에 없는 칵테일·슈터·밤은 직원에게 물어보고, 주문지는 바텐더에게 주면 돼요. 전체 가격은 <a href="%%menu%%">메뉴 페이지</a>에 있어요.</p>`],
        ['혼자서 두 층 다 즐기기', `<p>입장료 없이 두 층을 모두 오갈 수 있어요. 두 층은 건물 안 계단으로 이어져 있습니다.</p>
<ul><li><b>2층 GROOVE</b>: 힙합·R&B · 혼술바존 H석 · 다트 · 흡연실</li><li><b>3층 SPOT</b>: 대형 사운드의 EDM · 메인 스테이지 앞 L석 · 포토존 · 흡연실</li></ul>
<p>흡연실은 2층·3층에 하나씩 있어요. 어느 층이 맞을지 고민된다면 <a href="%%a:busan-club-hiphop-vs-edm-floor%%">2층 힙합 vs 3층 EDM 비교</a>를 참고하세요.</p>`],
        ['몇 시에 갈까', `<p>문은 일–목 21:30, 금·토·공휴일 전날 21:00에 열어요. 그날 어떤 DJ가 몇 시에 나오는지는 매일 오후 <a href="%%events%%">이벤트 페이지</a>와 인스타그램 @groovenspot 스토리에 올라와요. 좋아하는 DJ 시간에 맞춰 오면 혼자서도 지루할 틈이 없어요.</p>`],
        ['혼자여도 안심하고 놀려면', `<ul><li>서로 존중하는 플로어예요. 불쾌한 일이 생기면 바로 직원에게 알려 주세요.</li><li>물건을 잃어버렸다면 홈페이지 분실물 페이지를 확인하세요. 클럽에서 찾은 물건을 날짜별로 사진과 함께 올려요. 본인 물건이 보이면 전화나 인스타그램 DM으로 날짜와 사진을 알려 주세요. 본인 확인 후 매장에서 돌려드려요.</li><li>부산 지하철은 자정 무렵 끊기니, 늦게까지 논다면 귀가는 택시(카카오T)로 생각해 두세요. 오는 길은 <a href="%%a:how-to-get-to-seomyeon-club%%">부산역·해운대·김해공항에서 서면 가는 법</a>에 정리했어요.</li></ul>`],
      ],
    },
    en: {
      t: 'Going Clubbing Alone in Busan: Solo Night Out Guide (Seomyeon)',
      s: 'Solo in Busan and want a night out? Groove & Spot in Seomyeon has a 32-seat solo bar (H seats) on 2F, free entry, cocktails from ₩6,000 and two floors of hip-hop and EDM. What to know before you go alone.',
      h1: 'Going clubbing alone in Busan: a solo night out in Seomyeon',
      lede: "Traveling solo, or just nobody free tonight? Going to a club alone in Busan is no big deal — Groove & Spot has a solo bar on 2F that's easy to settle into when you come on your own. Here's what to know before you go.",
      secs: [
        ['Quick answers', `<ul><li>Yes, you can go alone — 2F has a solo bar with 32 seats (H1–H32)</li><li>Entry is free and walk-ins are welcome (guest list recommended on Fridays and Saturdays)</li><li>19+ by Korean year-age (born in ${BY} or earlier); foreigners need an original passport</li><li>Bar menu: cocktails ₩6,000–₩10,000 · shots from ₩6,000 · bottled beer ₩8,000–₩10,000</li><li>Hours: Sun–Thu 9:30 PM – 6 AM · Fri, Sat & nights before holidays 9 PM – 7 AM</li></ul>`],
        ['The solo bar on 2F (H seats)', `<p>On 2F GROOVE there's a <b>solo bar</b> that's easy if you come alone — seats <b>H1 to H32</b>, 32 in total. It's a good spot to sit with a drink while the hip-hop and R&B plays.</p>
<p>2F also has darts, so there's something to do between songs. You can see where everything is on the table layout on our <a href="%%floors%%">floors page</a>.</p>`],
        ['Want an H seat held for you?', `<p>Walk-ins are fine. On Fridays, Saturdays and guest DJ nights, though, we recommend booking ahead: choose <b>"Solo bar H"</b> as the booking type on our <a href="%%reserve%%">booking page</a>, message us on WhatsApp or Instagram (@groovenspot), or call +82-507-1301-5970.</p>`],
        ['At the door: just bring your ID', `<ul><li>No cover charge.</li><li>19+ by Korean year-age — this year, anyone born in ${BY} or earlier.</li><li>Physical ID only: foreigners need their original passport. Photos on your phone and copies are not accepted.</li><li>Tracksuits, slippers, sports sandals and overly casual outfits may be refused.</li></ul>
<p>Details in our <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID guide</a>.</p>`],
        ['Ordering at the bar', `<p>On your own, ordering one drink at a time from the bar menu is the easy way to go. Prices are in Korean won with VAT included and may change on site.</p>
<ul><li>Cocktails: vodka tonic, gin tonic, rum & coke ₩6,000 · Jack & coke, Jameson ginger ale ₩8,000 · Long Island iced tea ₩10,000</li><li>Shots & bombs: Jäger shot, Jäger bomb, vodka shot ₩6,000 · Jack shot ₩7,000</li><li>Bottled beer: Hoegaarden ₩8,000 · Budweiser, Corona ₩9,000 · Stella, Guinness ₩10,000</li><li>Non-alcoholic: grapefruit juice ₩7,000 · Cinderella ₩8,000 · Cass Zero ₩9,000</li></ul>
<p>Want a cocktail, shooter or bomb that isn't listed? Ask the staff, and hand your order slip to the bartender. Full prices are on our <a href="%%menu%%">menu page</a>.</p>`],
        ['Two floors, one free entry', `<p>You can move between both floors at no extra cost — they're connected by stairs inside the building.</p>
<ul><li><b>2F GROOVE</b>: hip-hop & R&B · solo bar (H seats) · darts · smoking room</li><li><b>3F SPOT</b>: EDM on a big-room sound system · L seats facing the main stage · photo zone · smoking room</li></ul>
<p>There is a smoking room on each floor. Not sure which floor is for you? Read <a href="%%a:busan-club-hiphop-vs-edm-floor%%">hip-hop (2F) vs EDM (3F)</a>.</p>`],
        ['When to go', `<p>Doors open at 9:30 PM Sunday to Thursday and 9 PM on Fridays, Saturdays and nights before holidays. Every afternoon, the night's DJ timetable goes up on our <a href="%%events%%">events page</a> and Instagram stories (@groovenspot) — pick a DJ you like and time your arrival to their set.</p>`],
        ['Feeling at ease on your own', `<ul><li>Respect each other on the floor. If anything feels wrong, tell our staff right away.</li><li>Lost something? Items found at the club are posted by date, with photos, on our Lost & Found page. If you see yours, send us the date and the photo by phone or Instagram DM — we return it at the club after checking your ID.</li><li>The metro stops around midnight, so if you're out late, plan on a taxi (Kakao T) back to your hotel. Getting here: <a href="%%a:how-to-get-to-seomyeon-club%%">how to get to Seomyeon from Busan Station, Haeundae and Gimhae Airport</a>.</li></ul>`],
      ],
    },
    ja: {
      t: '釜山のクラブに一人で行っても大丈夫？西面の一人飲みH席ガイド',
      s: '一人でクラブに行っても大丈夫？釜山・西面Groove & Spotの2階には一人飲みバー（H1–H32、全32席）。入場無料、19歳ルール、パスポート、カクテル6,000ウォン〜のバーメニュー、フロア移動と帰り方まで。',
      h1: '釜山・西面のクラブは一人でも楽しめます',
      lede: '「一人でクラブって浮かない？」と心配しなくて大丈夫。Groove & Spotの2階には、一人でも気軽に座れる一人飲みバーがあります。一人で行く日に知っておきたいことをまとめました。',
      secs: [
        ['ひと目でわかるポイント', `<ul><li>一人でもOK — 2階に一人飲みバー（H1–H32、全32席）</li><li>入場無料、予約なしでも入場可（金・土曜はゲストリストがおすすめ）</li><li>韓国の数え方で19歳以上（${BY}年生まれまで）、外国人はパスポート原本</li><li>バーメニュー：カクテル6,000〜10,000ウォン・ショット6,000ウォン〜・瓶ビール8,000〜10,000ウォン</li><li>営業：日〜木 21:30–翌6:00・金土・祝前日 21:00–翌7:00</li></ul>`],
        ['一人なら2階の一人飲みバー（H席）へ', `<p>2階GROOVEには、一人でも気軽な<b>一人飲みバー</b>があります。席番号は<b>H1〜H32の全32席</b>。ヒップホップやR&Bを聴きながら一杯やるのにぴったりです。</p>
<p>2階にはダーツもあるので、曲の合間の楽しみもあります。フロア全体の配置は<a href="%%floors%%">フロア案内</a>のテーブル配置図で確認できます。</p>`],
        ['H席をお願いしておきたいなら', `<p>予約なしでも入れます。ただ、金・土曜やゲストDJの日は事前の予約がおすすめです。<a href="%%reserve%%">予約ページ</a>で予約の種類を<b>「一人飲みH席」</b>にしてリクエストするか、WhatsApp・InstagramのDM（@groovenspot）、電話（+82-507-1301-5970）でお問い合わせください。</p>`],
        ['入口では身分証だけ', `<ul><li>入場料はかかりません。</li><li>韓国の数え方で19歳以上 — 今年は${BY}年生まれまで入場できます。</li><li>実物の身分証が必須です。外国人はパスポート原本で、スマホの写真やコピーは使えません。</li><li>ジャージ、スリッパ・スポーツサンダル、カジュアルすぎる服装はお断りする場合があります。</li></ul>
<p>詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a>へ。</p>`],
        ['バーで一杯ずつ注文', `<p>一人なら、ボトルよりバーメニューで一杯ずつ頼むのが気軽です。料金は韓国ウォン・税込で、現場の事情により変わる場合があります。</p>
<ul><li>カクテル：ウォッカトニック・ジントニック・ラムコーク6,000ウォン、ジャックコーク・ジェムソンジンジャーエール8,000ウォン、ロングアイランドアイスティー10,000ウォン</li><li>ショット・ボム：イエーガーショット・イエーガーボム・ウォッカショット6,000ウォン、ジャックショット7,000ウォン</li><li>瓶ビール：ヒューガルデン8,000ウォン、バドワイザー・コロナ9,000ウォン、ステラ・ギネス10,000ウォン</li><li>ノンアルコール：グレープフルーツジュース7,000ウォン、シンデレラ8,000ウォン、カスゼロ9,000ウォン</li></ul>
<p>メニューにないカクテル・ショット・ボムはスタッフにお尋ねください。注文用紙はバーテンダーに渡します。全料金は<a href="%%menu%%">メニューページ</a>にあります。</p>`],
        ['一人で2フロアを楽しむ', `<p>入場料なしで2つのフロアを行き来できます。フロアは館内の階段でつながっています。</p>
<ul><li><b>2階 GROOVE</b>：ヒップホップ・R&B／一人飲みバー（H席）／ダーツ／喫煙ルーム</li><li><b>3階 SPOT</b>：大型サウンドのEDM／メインステージ前のL席／フォトゾーン／喫煙室</li></ul>
<p>喫煙室は2階と3階にあります。どちらのフロアが合うか迷ったら<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2階ヒップホップ vs 3階EDM</a>もどうぞ。</p>`],
        ['何時に行く？', `<p>日〜木曜は21:30、金・土曜と祝前日は21:00オープン。その日のDJと出演時間は毎日午後に<a href="%%events%%">イベントページ</a>とInstagram（@groovenspot）のストーリーで公開します。好きなDJの時間に合わせて行けば、一人でも退屈しません。</p>`],
        ['一人でも安心して遊ぶために', `<ul><li>お互いを尊重するフロアです。何かあればすぐスタッフへ。</li><li>忘れ物をしたら、サイトの忘れ物ページを確認してください。クラブで見つかった物を日付ごとに写真で掲載しています。ご自身の物があれば、電話またはInstagramのDMで日付と写真をお知らせください。本人確認のうえ店舗でお返しします。</li><li>釜山の地下鉄は深夜0時ごろ終わるので、遅くなったら帰りはタクシー（Kakao T）で。来るときのルートは<a href="%%a:how-to-get-to-seomyeon-club%%">釜山駅・海雲台・金海空港から西面への行き方</a>にまとめています。</li></ul>`],
      ],
    },
    zh: {
      t: '一个人去釜山夜店可以吗？西面单人吧台H座独自玩攻略',
      s: '一个人去夜店也没问题。釜山西面Groove & Spot的2楼有单人吧台（H1–H32，共32座）。免费入场、19岁规定、护照、鸡尾酒6,000韩元起的吧台酒水、换楼层和回酒店，一篇看懂。',
      h1: '一个人也能玩：釜山西面夜店独自攻略',
      lede: '"一个人去夜店会不会很尴尬？"完全不用担心。Groove & Spot的2楼有一个人来也能轻松坐的单人吧台。一个人去之前需要知道的事，都整理在这里。',
      secs: [
        ['重点一览', `<ul><li>一个人来没问题 —— 2楼有单人吧台（H1–H32，共32座）</li><li>免费入场，不预约也可以直接来（周五、周六建议登记宾客名单）</li><li>按韩国年份计算19岁以上（${BY}年及以前出生），外国游客请带护照原件</li><li>吧台酒水：鸡尾酒6,000–10,000韩元 · 子弹杯6,000韩元起 · 瓶装啤酒8,000–10,000韩元</li><li>营业：周日至周四 21:30–次日6:00 · 周五、周六及节假日前夜 21:00–次日7:00</li></ul>`],
        ['一个人就去2楼单人吧台（H座）', `<p>2楼GROOVE有一个人来也能轻松坐的<b>单人吧台</b>，座位号<b>H1到H32，共32个</b>。边听嘻哈和R&B边喝一杯，正合适。</p>
<p>2楼还有飞镖，歌与歌之间也有得玩。整层的布局可以在<a href="%%floors%%">楼层介绍</a>的桌位分布图里查看。</p>`],
        ['想提前留H座？', `<p>不预约也可以直接来。不过周五、周六和客座DJ之夜建议提前预约：在<a href="%%reserve%%">预约页面</a>把预约类型选为<b>"单人吧台H"</b>提交，或者通过WhatsApp、Instagram私信（@groovenspot）、电话（+82-507-1301-5970）联系我们。</p>`],
        ['入口：带好证件就行', `<ul><li>不收门票。</li><li>按韩国年份计算19岁以上 —— 今年${BY}年及以前出生可以入场。</li><li>只认实体证件，外国游客请带护照原件，手机照片和复印件都不行。</li><li>运动服、拖鞋和运动凉鞋、过于随意的穿着可能被拒绝入场。</li></ul>
<p>详情见<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a>。</p>`],
        ['在吧台一杯一杯点', `<p>一个人的话，比起整瓶，在吧台一杯一杯点更轻松。价格以韩元计，含增值税，以现场为准。</p>
<ul><li>鸡尾酒：伏特加汤力、金汤力、朗姆可乐6,000韩元；杰克可乐、尊美醇姜汁汽水8,000韩元；长岛冰茶10,000韩元</li><li>子弹杯·炸弹酒：野格子弹杯、野格炸弹、伏特加子弹杯6,000韩元；杰克丹尼子弹杯7,000韩元</li><li>瓶装啤酒：福佳白8,000韩元；百威、科罗娜9,000韩元；时代、健力士10,000韩元</li><li>无酒精：西柚汁7,000韩元；灰姑娘（Cinderella）8,000韩元；Cass Zero 9,000韩元</li></ul>
<p>菜单上没有的鸡尾酒、子弹杯、炸弹酒可以问工作人员，点单纸请交给调酒师。完整价格见<a href="%%menu%%">酒水单页面</a>。</p>`],
        ['一个人玩转两层', `<p>不用另付门票，两层都可以随意去，楼内有楼梯相通。</p>
<ul><li><b>2楼 GROOVE</b>：嘻哈、R&B · 单人吧台（H座）· 飞镖 · 吸烟室</li><li><b>3楼 SPOT</b>：大型音响的EDM · 主舞台前L座 · 拍照区 · 吸烟室</li></ul>
<p>2楼和3楼各有吸烟室。不知道哪层适合自己？看看<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2楼嘻哈 vs 3楼EDM</a>。</p>`],
        ['几点去？', `<p>周日至周四21:30开门，周五、周六及节假日前夜21:00开门。当晚哪位DJ几点上场，每天下午会发布在<a href="%%events%%">活动页面</a>和Instagram（@groovenspot）快拍。挑一位喜欢的DJ按时间过来，一个人也不会无聊。</p>`],
        ['一个人也玩得安心', `<ul><li>请彼此尊重。遇到任何不舒服的情况，请马上告诉工作人员。</li><li>丢了东西，请看网站的失物招领页面：在店里捡到的失物会按日期附照片公布。看到自己的东西，请通过电话或Instagram私信告诉我们日期和照片，核实身份后在店内归还。</li><li>釜山地铁大约午夜停运，玩到很晚的话回程请打车（Kakao T）。怎么过来请看<a href="%%a:how-to-get-to-seomyeon-club%%">从釜山站、海云台、金海机场去西面的交通攻略</a>。</li></ul>`],
      ],
    },
  },
  {
    // DJ 이름·층: data/timetable.json (2026-08-10 ~ 11-18) 출연 기록 기준. 세트·길이·제목: data/videos.json
    slug: 'busan-club-dj-live-sets-youtube',
    date: '2026-11-19',
    ko: {
      t: '부산 클럽 DJ 라이브셋, 유튜브로 미리 듣기 — 서면 그루브앤스팟 GROOVE SESSIONS',
      s: '서면 그루브앤스팟 무대에 서는 DJ와 유튜브 GROOVE SESSIONS 라이브셋 모음. 2층 힙합·3층 EDM에서 자주 보는 DJ별 세트, 운동·작업·드라이브할 때 틀기 좋은 믹스까지 정리했어요.',
      h1: '가기 전에 먼저 들어 보세요: 그루브앤스팟 DJ와 유튜브 라이브셋',
      lede: '클럽이 나랑 맞는지는 음악을 들어 보면 바로 알 수 있어요. 서면 그루브앤스팟 DJ들의 라이브셋은 유튜브 채널 GROOVE CLUB BUSAN(@GROOVEBUSAN)에 GROOVE SESSIONS라는 이름으로 올라옵니다. 어느 층에서 누가 트는지, 어떤 세트부터 들으면 좋은지 정리했어요.',
      secs: [
        ['한눈에 보기', `<ul><li>GROOVE SESSIONS: 그루브앤스팟 DJ 라이브셋 영상 시리즈 — 지금 ${NV}편</li><li>채널: 유튜브 <a href="%%youtube%%" rel="noopener">GROOVE CLUB BUSAN (@GROOVEBUSAN)</a></li><li>길이: 힙합 세트는 1시간 안팎, EDM 세트는 대부분 40분 안팎</li><li>음악 앱으로 듣기: <a href="%%ytmusic%%" rel="noopener">유튜브 뮤직</a> · 공식 믹스는 <a href="%%soundcloud%%" rel="noopener">사운드클라우드</a></li><li>최신 영상은 홈 화면 '라이브셋' 코너에도 올라오고, 사이트의 <a href="/club/">가상 클럽</a>에서도 들을 수 있어요</li></ul>`],
        ['두 층을 오가는 DJ', `<p>8–11월 타임테이블을 보면 이 DJ들은 하룻밤에 2층과 3층 무대에 모두 서는 날이 많아요. 여러 장르를 한 번에 듣고 싶다면 여기서 시작하세요.</p><ul><li>${sk(37)}</li><li>${sk(27)}</li><li>${sk(21)}</li><li>${sk(23)}</li></ul><p>MUMU도 두 층 타임테이블에 자주 이름을 올리는 DJ예요.</p>`],
        ['3층 SPOT(EDM)에서 자주 보는 DJ', `<ul><li>${sk(33)}</li><li>${sk(16)}</li><li>${sk(15)}</li><li>${sk(17)}</li></ul><p>N, BILL, A:ETH, KUPA도 3층 타임테이블의 단골 이름이에요.</p>`],
        ['2층 GROOVE(힙합)에서 자주 보는 DJ', `<ul><li>${sk(22)}</li><li>${sk(24)}</li><li>${sk(28)}</li><li>${sk(18)}</li></ul><p>ZINO도 2층 타임테이블에 자주 오르는 DJ예요.</p>`],
        ['운동할 때 틀기 좋은 세트', `<p>제목부터 헬스장을 겨냥한 세트들이에요. 운동 플레이리스트 대신 틀어 보세요.</p><ul><li>${sk(26)}</li><li>${sk(12)}</li><li>${sk(19)}</li><li>${sk(4)}</li><li>${sk(7)}</li></ul>`],
        ['작업·퇴근길·드라이브 BGM', `<p>DJ 믹스는 곡이 끊기지 않고 30–40분 이어져서, 일하거나 운전할 때 틀어 두기 좋아요. 앞에서 소개한 UZI(새벽 작업실)와 JOHNYRIGHTHERE(퇴근길) 세트에 더해 이것도 들어 보세요.</p><ul><li>${sk(6)}</li><li>${sk(25)}</li><li>${sk(2)}</li><li>${sk(34)}</li></ul>`],
        ['힙합·K-POP 떼창 세트 더 듣기', `<ul><li>${sk(36)}</li><li>${sk(32)}</li><li>${sk(13)}</li><li>${sk(1)}</li><li>${sk(38)}</li><li>${sk(20)}</li></ul>`],
        ['들어 보고 마음에 들었다면', `<ul><li>오늘 밤 누가 나오는지는 매일 오후 <a href="%%events%%">이벤트 페이지</a>와 인스타그램 @groovenspot 스토리에 올라와요.</li><li>영업 중에는 <a href="%%floors%%">플로어 안내</a>에서 층별 타임테이블을 볼 수 있어요. 보통 3층은 40분, 2층은 1시간 단위로 DJ가 바뀌어요.</li><li>듣고 싶은 곡이 있다면 <a href="%%request%%">신청곡 페이지</a>로 DJ에게 보내 보세요 — <a href="%%a:busan-club-dj-song-request%%">신청곡 보내는 법</a></li><li>문은 일–목 21:30, 금·토·공휴일 전날 21:00에 열어요. 입장은 무료, 연 나이 19세 이상(${BY}년생까지)이고 실물 신분증이 꼭 필요해요.</li></ul>`],
      ],
    },
    en: {
      t: 'Busan Club DJ Live Sets on YouTube: Hear Seomyeon Club Music First',
      s: 'GROOVE SESSIONS: live DJ sets from Groove & Spot in Seomyeon, Busan, on YouTube. Who plays hip-hop on 2F and EDM on 3F, plus Korean club DJ mixes for the gym, work and late-night drives.',
      h1: 'Hear the DJs before you go: Groove & Spot live sets on YouTube',
      lede: "The quickest way to know if a club is your kind of night is to listen to it. We post live sets from the DJs at Groove & Spot in Seomyeon, Busan on our YouTube channel GROOVE CLUB BUSAN (@GROOVEBUSAN) as GROOVE SESSIONS. Here's who plays which floor, and where to start.",
      secs: [
        ['Quick facts', `<ul><li>GROOVE SESSIONS: our series of DJ live set videos — ${NV} sets so far</li><li>Channel: <a href="%%youtube%%" rel="noopener">GROOVE CLUB BUSAN (@GROOVEBUSAN)</a> on YouTube</li><li>Length: hip-hop sets run about an hour, most EDM sets about 40 minutes</li><li>Prefer a music app? Listen on <a href="%%ytmusic%%" rel="noopener">YouTube Music</a>, or hear our official mixes on <a href="%%soundcloud%%" rel="noopener">SoundCloud</a></li><li>The newest sets also appear in the Live sets section of our home page</li></ul>`],
        ['DJs who play both floors', `<p>On our timetable from August to November 2026, these DJs often play both 2F and 3F on the same night — a good place to start if you like a bit of everything.</p><ul><li>${ss(37)} — from hard-hitting bass house to late-night melodic techno</li><li>${ss(27)} — melodic drum & bass and bounce</li><li>${ss(21)} — tech house and afro for late nights in the studio</li><li>${ss(23)} — tech house and breakbeat for a night drive</li></ul><p>MUMU is another regular on both floors' timetables.</p>`],
        ['Regulars on 3F SPOT (EDM)', `<ul><li>${ss(33)} — melodic bounce and tech house, a Friday-night EDM party mix</li><li>${ss(16)} — melodic bounce made for windows-down driving</li><li>${ss(15)} — addictive Vinahouse melodic bounce</li><li>${ss(17)} — tech house and Korea bounce for the ride home from work</li></ul><p>N, BILL, A:ETH and KUPA are also regular names on the 3F timetable.</p>`],
        ['Regulars on 2F GROOVE (hip-hop)', `<ul><li>${ss(22)} — heavy-bass hard hip-hop and trap</li><li>${ss(24)} — hip-hop, K-pop and R&B party mix</li><li>${ss(28)} — sing-along hip-hop, K-pop and old school</li><li>${ss(18)} — spicy hip-hop and trap rave</li></ul><p>ZINO also plays 2F often.</p>`],
        ['Sets for the gym', `<p>Their Korean titles say it outright: these were made for the gym, heavy lifts and new PRs. Swap them in for your workout playlist.</p><ul><li>${ss(26)} — rave, hard dance and speed house</li><li>${ss(12)} — tech house and breakbeat, a gym session in a mix</li><li>${ss(19)} — speed house and bounce to hit a new PR</li><li>${ss(4)} — melodic bounce for heavy lifting</li><li>${ss(7)} — speed house and bounce that gets your heart rate up</li></ul>`],
        ['For work, the commute and night drives', `<p>A DJ mix keeps going without gaps for 30–40 minutes, so you can leave one running while you work or drive. Start with the UZI (late-night studio) and JOHNYRIGHTHERE (ride home) sets above, then try:</p><ul><li>${ss(6)} — the ultimate driving-mood melodic house bounce</li><li>${ss(25)} — Korea bounce and melodic house for a late-night drive</li><li>${ss(2)} — an emotional melodic bounce driving mix</li><li>${ss(34)} — speed house, future house and tech house, foot on the gas</li></ul>`],
        ['More hip-hop and K-pop sing-alongs', `<ul><li>${ss(36)} — hip-hop and trap from a scratch specialist</li><li>${ss(32)} — street-dance hip-hop and R&B groove</li><li>${ss(13)} — hip-hop dance party mix</li><li>${ss(1)} — a hip-hop rock band, live at the club</li><li>${ss(38)} — K-pop remixes and hard dance, festival style</li><li>${ss(20)} — Vinahouse and K-EDM sing-alongs</li></ul>`],
        ['Liked what you heard?', `<ul><li>Tonight's lineup goes up every afternoon on our <a href="%%events%%">events page</a> and Instagram stories (@groovenspot).</li><li>During opening hours, the <a href="%%floors%%">floors page</a> shows each floor's timetable. DJs usually change every 40 minutes on 3F and every hour on 2F.</li><li>Want to hear a certain track? Send it from our <a href="%%request%%">song request page</a> — <a href="%%a:busan-club-dj-song-request%%">here's how</a>.</li><li>Doors open at 9:30 PM Sunday to Thursday and 9 PM on Fridays, Saturdays and nights before holidays. Entry is free; you need to be 19+ by Korean year-age (born in ${BY} or earlier) with a physical ID — foreigners need an original passport.</li></ul>`],
      ],
    },
    ja: {
      t: '釜山クラブDJのライブセットをYouTubeで予習｜西面Groove & Spot',
      s: '釜山・西面Groove & SpotのDJライブセット「GROOVE SESSIONS」をYouTubeで。2階ヒップホップ・3階EDMでよく見るDJのセット、ジム・作業・ドライブ向けの韓国クラブDJミックスまでまとめました。',
      h1: '行く前に聴いておこう：Groove & SpotのDJとYouTubeライブセット',
      lede: 'クラブが自分に合うかどうかは、音を聴くのがいちばん早い。釜山・西面Groove & SpotのDJのライブセットは、YouTubeチャンネル GROOVE CLUB BUSAN（@GROOVEBUSAN）で「GROOVE SESSIONS」として公開しています。どのフロアで誰がプレイしているのか、どのセットから聴けばいいのかをまとめました。',
      secs: [
        ['ひと目でわかるポイント', `<ul><li>GROOVE SESSIONS：Groove & SpotのDJライブセット動画シリーズ — 現在${NV}本</li><li>チャンネル：YouTube <a href="%%youtube%%" rel="noopener">GROOVE CLUB BUSAN（@GROOVEBUSAN）</a></li><li>長さ：ヒップホップのセットは約1時間、EDMのセットはほとんどが40分前後</li><li>音楽アプリで聴くなら<a href="%%ytmusic%%" rel="noopener">YouTube Music</a>、公式ミックスは<a href="%%soundcloud%%" rel="noopener">SoundCloud</a>でも</li><li>最新の動画はホームの「ライブセット」コーナーにも載ります</li></ul>`],
        ['両方のフロアでプレイするDJ', `<p>2026年8〜11月のタイムテーブルを見ると、このDJたちは一晩で2階と3階の両方に立つ日がよくあります。いろいろなジャンルを聴きたいならここから。</p><ul><li>${ss(37)} — ズシンと来るベースハウスから明け方のメロディックテクノまで</li><li>${ss(27)} — メロディックなドラムンベース＆バウンス</li><li>${ss(21)} — 深夜の作業部屋に似合うテックハウス＆アフロ</li><li>${ss(23)} — 夜のドライブを盛り上げるテックハウス＆ブレイクビーツ</li></ul><p>MUMUも両フロアのタイムテーブルによく名前が載るDJです。</p>`],
        ['3階SPOT（EDM）でよく見るDJ', `<ul><li>${ss(33)} — メロディカルなバウンス＆テックハウスの金曜夜EDMミックス</li><li>${ss(16)} — 窓を開けて流したくなるメロディックバウンス</li><li>${ss(15)} — クセになるビナハウス系メロディックバウンス</li><li>${ss(17)} — 帰り道のテンションを上げるテックハウス＆コリアバウンス</li></ul><p>N、BILL、A:ETH、KUPAも3階タイムテーブルの常連です。</p>`],
        ['2階GROOVE（ヒップホップ）でよく見るDJ', `<ul><li>${ss(22)} — ベースが効いたハードなヒップホップ＆トラップ</li><li>${ss(24)} — ヒップホップ・K-POP・R&Bのパーティーミックス</li><li>${ss(28)} — みんなで歌えるヒップホップ・K-POP・オールドスクール</li><li>${ss(18)} — 激辛ヒップホップ＆トラップレイブ</li></ul><p>ZINOも2階によく出演するDJです。</p>`],
        ['ジムで流したいセット', `<p>韓国語のタイトルからしてジム向け。トレーニングのプレイリスト代わりにどうぞ。</p><ul><li>${ss(26)} — 自己ベスト更新を狙えるレイブ・ハードダンス・スピードハウス</li><li>${ss(12)} — ジムのお供にぴったりのテックハウス＆ブレイクビーツ</li><li>${ss(19)} — トレーニング中に自己ベストが出そうなスピードハウス＆バウンス</li><li>${ss(4)} — 高重量の日に合うメロディックバウンス</li><li>${ss(7)} — 心拍数を上げるスピードハウス＆バウンス</li></ul>`],
        ['作業・帰り道・ドライブのBGMに', `<p>DJミックスは曲が途切れずに30〜40分続くので、作業中や運転中に流しっぱなしにできます。上で紹介したUZI（深夜の作業部屋）とJOHNYRIGHTHERE（帰り道）に加えて、こちらもどうぞ。</p><ul><li>${ss(6)} — ドライブ気分を極めるメロディックハウスバウンス</li><li>${ss(25)} — 深夜ドライブに合うコリアバウンス＆メロディックハウス</li><li>${ss(2)} — エモいメロディックバウンスのドライブミックス</li><li>${ss(34)} — アクセルを踏みたくなるスピードハウス・フューチャーハウス・テックハウス</li></ul>`],
        ['ヒップホップ・K-POPで盛り上がるセット', `<ul><li>${ss(36)} — スクラッチ職人によるヒップホップ＆トラップ</li><li>${ss(32)} — ダンサーが反応するストリート系ヒップホップ＆R&B</li><li>${ss(13)} — 体が先に動くヒップホップダンスパーティーミックス</li><li>${ss(1)} — クラブで盛り上がったヒップホップ・ロックバンドのライブ</li><li>${ss(38)} — K-POPリミックスで歌ってハードダンスで弾けるフェス系ミックス</li><li>${ss(20)} — 韓国人なら思わず歌うビナハウス＆K-EDM</li></ul>`],
        ['気に入ったら', `<ul><li>今夜の出演DJは毎日午後に<a href="%%events%%">イベントページ</a>とInstagram（@groovenspot）のストーリーで公開しています。</li><li>営業中は<a href="%%floors%%">フロア案内</a>でフロア別のタイムテーブルが見られます。DJの交代は、3階はだいたい40分、2階は1時間ごとです。</li><li>聴きたい曲があれば<a href="%%request%%">リクエストページ</a>からDJへ — <a href="%%a:busan-club-dj-song-request%%">リクエストの送り方</a></li><li>日〜木曜は21:30、金・土曜と祝前日は21:00オープン。入場無料、韓国の数え方で19歳以上（${BY}年生まれまで）、実物の身分証が必須です（外国人はパスポート原本）。</li></ul>`],
      ],
    },
    zh: {
      t: '釜山夜店DJ现场Set，先上YouTube听｜西面Groove & Spot',
      s: '在YouTube看釜山西面Groove & Spot的DJ现场Set「GROOVE SESSIONS」。2楼嘻哈、3楼EDM常见哪些DJ，还有适合健身、工作和兜风的韩国夜店DJ混音。',
      h1: '去之前先听听：Groove & Spot的DJ和YouTube现场Set',
      lede: '想知道一家夜店合不合你的口味，最快的办法就是先听。釜山西面Groove & Spot的DJ现场Set都以「GROOVE SESSIONS」为名，发布在我们的YouTube频道GROOVE CLUB BUSAN（@GROOVEBUSAN）。哪层是谁在打碟、先听哪一套，这里帮你整理好了。',
      secs: [
        ['重点一览', `<ul><li>GROOVE SESSIONS：Groove & Spot的DJ现场Set视频系列，目前共${NV}套</li><li>频道：YouTube <a href="%%youtube%%" rel="noopener">GROOVE CLUB BUSAN（@GROOVEBUSAN）</a></li><li>时长：嘻哈Set约1小时，EDM Set大多40分钟左右</li><li>想用音乐App听，可以上<a href="%%ytmusic%%" rel="noopener">YouTube Music</a>；官方混音也在<a href="%%soundcloud%%" rel="noopener">SoundCloud</a></li><li>最新视频也会出现在首页的「现场录像」栏目</li></ul>`],
        ['两层都打的DJ', `<p>从2026年8月到11月的时间表来看，这几位DJ常常一晚之内在2楼和3楼都上台。想一次听多种风格，就从这里开始。</p><ul><li>${ss(37)} —— 从重击心脏的Bass House到凌晨感性的旋律Techno</li><li>${ss(27)} —— 旋律Drum & Bass与Bounce</li><li>${ss(21)} —— 适合深夜工作室的Tech House与Afro</li><li>${ss(23)} —— 为凌晨兜风加速的Tech House与Breakbeat</li></ul><p>MUMU也经常出现在两层的时间表上。</p>`],
        ['3楼SPOT（EDM）常见DJ', `<ul><li>${ss(33)} —— 旋律Bounce与Tech House的周五EDM派对混音</li><li>${ss(16)} —— 适合摇下车窗听的旋律Bounce</li><li>${ss(15)} —— 超上头的Vinahouse（越南鼓）旋律Bounce</li><li>${ss(17)} —— 下班路上提神的Tech House与Korea Bounce</li></ul><p>N、BILL、A:ETH、KUPA也是3楼时间表上的常客。</p>`],
        ['2楼GROOVE（嘻哈）常见DJ', `<ul><li>${ss(22)} —— 低音炸裂的硬核嘻哈与Trap</li><li>${ss(24)} —— 嘻哈、K-pop与R&B派对混音</li><li>${ss(28)} —— 全场合唱的嘻哈、K-pop与Old School</li><li>${ss(18)} —— 重口味嘻哈与Trap Rave</li></ul><p>ZINO也经常在2楼打碟。</p>`],
        ['健身时听的Set', `<p>光看韩文标题就知道，这几套是为健身房准备的，可以直接当训练歌单。</p><ul><li>${ss(26)} —— 冲击PR的Rave、Hard Dance与Speed House</li><li>${ss(12)} —— 健身房专用的Tech House与Breakbeat</li><li>${ss(19)} —— 练着练着就破PR的Speed House与Bounce</li><li>${ss(4)} —— 适合大重量训练的旋律Bounce</li><li>${ss(7)} —— 让心跳加速的Speed House与Bounce</li></ul>`],
        ['工作、下班路上、兜风BGM', `<p>DJ混音一首接一首不中断，一套能连放30–40分钟，工作或开车时开着正合适。除了上面介绍的UZI（深夜工作室）和JOHNYRIGHTHERE（下班路上），还可以听：</p><ul><li>${ss(6)} —— 兜风氛围拉满的旋律House Bounce</li><li>${ss(25)} —— 凌晨兜风感的Korea Bounce与旋律House</li><li>${ss(2)} —— 情绪满满的旋律Bounce兜风混音</li><li>${ss(34)} —— 让人想踩油门的Speed House、Future House与Tech House</li></ul>`],
        ['嘻哈、K-pop大合唱Set', `<ul><li>${ss(36)} —— 搓碟高手的嘻哈与Trap混音</li><li>${ss(32)} —— 街舞向的嘻哈与R&B Groove</li><li>${ss(13)} —— 让身体先动起来的嘻哈舞曲派对混音</li><li>${ss(1)} —— 夜店现场的嘻哈摇滚乐队演出</li><li>${ss(38)} —— K-pop混音大合唱再接Hard Dance的音乐节派对混音</li><li>${ss(20)} —— 韩国人必合唱的Vinahouse与K-EDM</li></ul>`],
        ['听了喜欢的话', `<ul><li>今晚阵容每天下午发布在<a href="%%events%%">活动页面</a>和Instagram（@groovenspot）快拍。</li><li>营业时间内可以在<a href="%%floors%%">楼层介绍</a>看各层时间表，一般3楼每40分钟、2楼每1小时换一位DJ。</li><li>想听哪首歌，可以通过<a href="%%request%%">点歌页面</a>发给DJ —— <a href="%%a:busan-club-dj-song-request%%">点歌教程</a></li><li>周日至周四21:30开门，周五、周六及节假日前夜21:00开门。免费入场，按韩国年份计算19岁以上（${BY}年及以前出生），必须携带实体证件（外国游客请带护照原件）。</li></ul>`],
      ],
    },
  },
  {
    // 신청곡 페이지(request/) 실제 동작 기준: src/build.mjs 'request/' 폼 + assets/site.js 신청곡 블록, 문구는 i18n.mjs rq.*, 보관 기간은 privacy.mjs
    slug: 'busan-club-dj-song-request',
    date: '2026-11-19',
    ko: {
      t: '클럽 DJ에게 신청곡 보내는 법 — 서면 그루브앤스팟 신청곡 페이지 사용법',
      s: '서면 그루브앤스팟에서는 휴대폰으로 DJ에게 신청곡을 보낼 수 있어요. 앱·로그인 없이 곡 검색 → 층 선택 → 보내기. 1분에 한 곡, 2층 힙합·3층 EDM 어디서든.',
      h1: '클럽에서 DJ에게 신청곡 보내는 법',
      lede: '듣고 싶은 곡이 있어도 DJ 부스까지 갈 필요 없어요. 그루브앤스팟에서는 휴대폰으로 보낸 신청곡이 DJ 화면에 바로 전달됩니다. 신청곡 페이지가 실제로 어떻게 동작하는지 순서대로 정리했어요.',
      secs: [
        ['한눈에 보기', `<ul><li>어디서: <a href="%%request%%">신청곡 페이지</a> — 휴대폰 브라우저에서 바로 열려요(앱 설치·로그인 없음)</li><li>꼭 적을 것: 곡 제목 하나 (아티스트·닉네임·한마디는 선택)</li><li>층 선택: 2층 힙합 / 3층 EDM</li><li>보내면 DJ 화면으로 바로 전달돼요</li><li>한 곡 보내고 1분 뒤에 다음 곡을 보낼 수 있어요</li><li>모든 곡이 나오지는 않아요 — 분위기에 맞으면 틀어 드려요</li></ul>`],
        ['신청곡 페이지 여는 곳', `<ul><li>사이트 상단 메뉴의 <b>신청곡</b></li><li>휴대폰 화면 아래 바의 <b>🎵 신청곡</b></li><li>홈 화면 <b>TONIGHT</b> 박스의 <b>신청곡 보내기</b> — 영업 중에는 지금 트는 DJ와 다음 DJ가 같이 보여요</li><li><a href="%%floors%%">플로어 안내</a>의 층별 <b>신청곡 보내기</b> 버튼 — 그 층이 미리 선택된 채로 열려요</li></ul>`],
        ['1단계: 곡 찾기', `<p><b>곡 제목</b> 칸에 제목이나 가수 이름을 두 글자 이상 입력하면 아래에 곡 목록이 떠요. 하나를 누르면 제목과 아티스트가 자동으로 채워집니다.</p><ul><li>가수 한글 이름이나 초성으로도 찾을 수 있어요(예: ㅈㅋ → 지코).</li><li>목록에 없거나 검색이 안 될 때는 제목을 직접 입력해서 그대로 보내도 돼요.</li></ul>`],
        ['오늘 신청된 곡에 같이 신청하기', `<p>최근 12시간 동안 들어온 신청곡이 있으면 입력 칸 아래에 <b>🔥 오늘 신청된 곡</b>이 최대 6곡까지 보여요. 누르면 그 곡이 그대로 채워져서 바로 같이 신청할 수 있어요.</p>`],
        ['2단계: 층 고르고 보내기', `<ul><li><b>어느 층에서?</b> — 2F · HIPHOP 또는 3F · EDM. 지금 있는 층을 고르세요. 신청곡은 층 표시와 함께 전달돼요.</li><li><b>닉네임</b>(선택, 20자까지) — 한 번 적으면 다음에 이 휴대폰에서 자동으로 채워져요.</li><li><b>DJ에게 한마디</b>(선택, 60자까지)</li><li><b>신청곡 보내기</b>를 누르고 "신청곡을 보냈어요! 🎵"가 뜨면 전송 완료예요.</li></ul>`],
        ['꼭 알아 두세요', `<ul><li>한 곡을 보내면 1분 뒤에 다음 곡을 보낼 수 있어요. 그 전에 누르면 남은 시간이 표시돼요.</li><li>모든 곡을 틀어 드리지는 못해요. 분위기에 맞으면 DJ가 틀어 드려요.</li><li>전화번호 같은 개인정보는 적지 마세요.</li><li>신청 내용(곡·아티스트·층·닉네임·한마디)은 전달용 서비스에서 12시간 뒤 자동으로 지워져요. <a href="%%privacy%%">개인정보처리방침</a></li><li>전송에 실패하면 잠시 후 다시 눌러 주세요.</li></ul>`],
        ['신청곡이 잘 통하는 요령', `<ul><li>층 장르에 맞는 곡을 고르세요. 2층은 힙합·R&B, 3층은 EDM이에요. <a href="%%a:busan-club-hiphop-vs-edm-floor%%">2층 힙합 vs 3층 EDM 비교</a></li><li>지금 누가 트는지 먼저 확인하세요. 홈 화면 TONIGHT와 <a href="%%floors%%">플로어 안내</a>에 층별 타임테이블이 나와요.</li><li>DJ 스타일이 궁금하다면 유튜브 GROOVE SESSIONS로 미리 들어 보세요 — <a href="%%a:busan-club-dj-live-sets-youtube%%">DJ 라이브셋 가이드</a></li></ul>`],
        ['처음 오신다면', `<p>입장은 무료, 연 나이 19세 이상(${BY}년생까지)이고 실물 신분증이 꼭 필요해요(외국인은 여권 원본). 문은 일–목 21:30, 금·토·공휴일 전날 21:00에 열어요. 자세한 내용은 <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a>와 <a href="%%guide%%">서면 클럽 가이드</a>를 보세요.</p>`],
      ],
    },
    en: {
      t: 'How to Request a Song at a Busan Club: Send It Straight to the DJ',
      s: 'At Groove & Spot in Seomyeon, Busan, you can send the DJ a song request from your phone — no app, no login. Search the track, pick 2F hip-hop or 3F EDM, and send. One request per minute.',
      h1: 'How to request a song from the DJ at a Busan club',
      lede: "Want to hear a certain track tonight? You don't have to shout over the music at the DJ booth. At Groove & Spot, requests sent from your phone go straight to the DJ's screen. Here's exactly how our request page works.",
      secs: [
        ['Quick answers', `<ul><li>Where: our <a href="%%request%%">song request page</a> — it opens in your phone's browser, no app or login</li><li>Required: just the song title (artist, nickname and note are optional)</li><li>Floor: 2F hip-hop or 3F EDM</li><li>Your request goes straight to the DJ's screen</li><li>One request per minute</li><li>Not every track gets played — if it fits the vibe, the DJ plays it</li></ul>`],
        ['Where to find the request page', `<ul><li><b>Requests</b> in the top menu</li><li><b>🎵 Requests</b> in the bar at the bottom of your phone screen</li><li>The <b>Request a song</b> button in the <b>TONIGHT</b> box on our home page — during opening hours it also shows who's playing now and who's next</li><li>The <b>Request a song</b> button for each floor on our <a href="%%floors%%">floors page</a> — it opens with that floor already selected</li></ul>`],
        ['Step 1: Find the song', `<p>Type at least two characters of a title or artist into the <b>Song title</b> box and matching tracks appear below. Tap one and the title and artist fill in automatically.</p><ul><li>K-pop and Korean hip-hop artists can be found by their English or Korean names.</li><li>Can't find it, or search isn't working? Just type the title and send it as is.</li></ul>`],
        ['Join a song someone already requested', `<p>If people have sent requests in the last 12 hours, up to six of them appear under the box as <b>🔥 Requested tonight</b>. Tap one to fill it in and request it too.</p>`],
        ['Step 2: Pick your floor and send', `<ul><li><b>Which floor?</b> — 2F · HIPHOP or 3F · EDM. Pick the floor you're on; your request reaches the DJ with the floor attached.</li><li><b>Nickname</b> (optional, up to 20 characters) — your phone remembers it for next time.</li><li><b>Note to the DJ</b> (optional, up to 60 characters)</li><li>Tap <b>Send request</b>. When you see "Request sent! 🎵", you're done.</li></ul>`],
        ['Good to know', `<ul><li>After one request, you can send the next one a minute later. Tap too early and you'll see how many seconds are left.</li><li>Not every track can be played. If it fits the vibe, the DJ will play it.</li><li>Don't include phone numbers or other personal info.</li><li>Requests (song, artist, floor, nickname, note) are deleted automatically by the relay service after 12 hours. See our <a href="%%privacy%%">privacy policy</a>.</li><li>If sending fails, wait a moment and try again.</li></ul>`],
        ['Tips to boost your chances', `<ul><li>Match the floor: 2F plays hip-hop and R&B, 3F plays EDM. See <a href="%%a:busan-club-hiphop-vs-edm-floor%%">hip-hop (2F) vs EDM (3F)</a>.</li><li>Check who's playing first. The TONIGHT box on our home page and the <a href="%%floors%%">floors page</a> show each floor's timetable.</li><li>Curious about a DJ's style? Hear their GROOVE SESSIONS sets on YouTube first — <a href="%%a:busan-club-dj-live-sets-youtube%%">DJ live sets guide</a>.</li></ul>`],
        ['First time at Groove & Spot?', `<p>Entry is free. You need to be 19+ by Korean year-age (born in ${BY} or earlier) and bring a physical ID — foreigners need an original passport. Doors open at 9:30 PM Sunday to Thursday and 9 PM on Fridays, Saturdays and nights before holidays. More in our <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID guide</a> and <a href="%%guide%%">Busan nightlife guide</a>.</p>`],
      ],
    },
    ja: {
      t: '釜山のクラブでDJに曲をリクエストする方法｜西面Groove & Spot',
      s: '釜山・西面のGroove & Spotでは、スマホからDJにリクエスト曲を送れます。アプリ・ログイン不要。曲を検索→フロアを選んで→送信。1分に1曲、2階ヒップホップ・3階EDMどちらでも。',
      h1: 'クラブでDJに曲をリクエストする方法',
      lede: '聴きたい曲があっても、DJブースまで行く必要はありません。Groove & Spotでは、スマホから送ったリクエストがDJの画面にすぐ届きます。リクエストページの実際の使い方を順番にまとめました。',
      secs: [
        ['ひと目でわかるポイント', `<ul><li>場所：<a href="%%request%%">リクエストページ</a> — スマホのブラウザですぐ開けます（アプリ・ログイン不要）</li><li>必須：曲名だけ（アーティスト・ニックネーム・ひとことは任意）</li><li>フロア：2階ヒップホップ／3階EDM</li><li>送信するとDJの画面にすぐ届きます</li><li>1曲送ったら、次は1分後から</li><li>すべての曲がかかるわけではありません — 雰囲気に合えばかけます</li></ul>`],
        ['リクエストページの開き方', `<ul><li>サイト上部メニューの<b>リクエスト</b></li><li>スマホ画面下のバーの<b>🎵 リクエスト</b></li><li>ホームの<b>TONIGHT</b>ボックスにある<b>リクエストする</b> — 営業中は今プレイ中のDJと次のDJも表示されます</li><li><a href="%%floors%%">フロア案内</a>の各フロアの<b>リクエストする</b>ボタン — そのフロアが選ばれた状態で開きます</li></ul>`],
        ['ステップ1：曲を探す', `<p><b>曲名</b>の欄に曲名かアーティスト名を2文字以上入力すると、下に候補が出ます。選ぶと曲名とアーティストが自動で入ります。</p><ul><li>K-POPや韓国ヒップホップのアーティストは、英語名でもハングル名でも探せます。</li><li>見つからないときや検索が使えないときは、曲名をそのまま入力して送ってOKです。</li></ul>`],
        ['今夜のリクエストに乗っかる', `<p>直近12時間にリクエストがあれば、入力欄の下に<b>🔥 今夜リクエストされた曲</b>が最大6曲表示されます。タップするとその曲が入るので、そのまま一緒にリクエストできます。</p>`],
        ['ステップ2：フロアを選んで送信', `<ul><li><b>どのフロア？</b> — 2F · HIPHOP か 3F · EDM。今いるフロアを選びましょう。リクエストはフロア名と一緒に届きます。</li><li><b>ニックネーム</b>（任意・20文字まで）— 一度入れると、次からこのスマホで自動入力されます。</li><li><b>DJへひとこと</b>（任意・60文字まで）</li><li><b>リクエストを送る</b>を押して「リクエストを送りました！🎵」と出たら完了です。</li></ul>`],
        ['知っておきたいこと', `<ul><li>1曲送ると、次の曲は1分後から送れます。それより前に押すと残り秒数が表示されます。</li><li>すべての曲をかけられるわけではありません。雰囲気に合えばDJがかけます。</li><li>電話番号などの個人情報は書かないでください。</li><li>リクエスト内容（曲名・アーティスト・フロア・ニックネーム・ひとこと）は、中継サービスで12時間後に自動削除されます。<a href="%%privacy%%">プライバシーポリシー</a></li><li>送信できなかったときは、少し待ってからもう一度押してください。</li></ul>`],
        ['リクエストが通りやすくなるコツ', `<ul><li>フロアのジャンルに合う曲を選びましょう。2階はヒップホップ・R&B、3階はEDMです。<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2階ヒップホップ vs 3階EDM</a></li><li>今だれがプレイしているか先にチェック。ホームのTONIGHTと<a href="%%floors%%">フロア案内</a>にフロア別タイムテーブルが出ます。</li><li>DJのスタイルが気になるなら、YouTubeのGROOVE SESSIONSで予習を — <a href="%%a:busan-club-dj-live-sets-youtube%%">DJライブセットガイド</a></li></ul>`],
        ['初めての方へ', `<p>入場無料、韓国の数え方で19歳以上（${BY}年生まれまで）、実物の身分証が必須です（外国人はパスポート原本）。日〜木曜は21:30、金・土曜と祝前日は21:00オープン。詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a>と<a href="%%guide%%">西面クラブガイド</a>をご覧ください。</p>`],
      ],
    },
    zh: {
      t: '釜山夜店怎么给DJ点歌？西面Groove & Spot点歌教程',
      s: '在釜山西面Groove & Spot，用手机就能给DJ点歌，不用下载App、不用登录。搜歌→选楼层→发送，每分钟可点一首，2楼嘻哈、3楼EDM都可以。',
      h1: '在夜店怎么给DJ点歌',
      lede: '想听某首歌，不用挤到DJ台前。在Groove & Spot，用手机发出的点歌会直接出现在DJ的屏幕上。下面按步骤说明点歌页面实际怎么用。',
      secs: [
        ['重点一览', `<ul><li>在哪：<a href="%%request%%">点歌页面</a> —— 手机浏览器直接打开（不用App、不用登录）</li><li>必填：只有歌名（歌手、昵称、留言可选）</li><li>楼层：2楼嘻哈／3楼EDM</li><li>发送后直接传到DJ屏幕</li><li>点一首后，1分钟后才能点下一首</li><li>不保证每首都播 —— 合适就会播放</li></ul>`],
        ['从哪里打开点歌页面', `<ul><li>网站顶部菜单的<b>点歌</b></li><li>手机屏幕底部栏的<b>🎵 点歌</b></li><li>首页<b>TONIGHT</b>区块里的<b>点歌</b>按钮 —— 营业时间内还会显示正在打碟和下一位DJ</li><li><a href="%%floors%%">楼层介绍</a>每层的<b>点歌</b>按钮 —— 打开时已选好该楼层</li></ul>`],
        ['第一步：找歌', `<p>在<b>歌名</b>栏输入歌名或歌手，至少两个字，下面就会出现候选歌曲。点一下，歌名和歌手会自动填好。</p><ul><li>K-pop和韩国嘻哈歌手用英文名或韩文名都能搜到。</li><li>找不到或暂时无法搜索时，直接输入歌名发送也可以。</li></ul>`],
        ['跟着点「今晚已点的歌」', `<p>最近12小时内有人点过歌的话，输入栏下方会显示<b>🔥 今晚已点的歌</b>，最多6首。点一下就会填好，可以直接一起点。</p>`],
        ['第二步：选楼层并发送', `<ul><li><b>在哪一层？</b> —— 选2F · HIPHOP或3F · EDM，也就是你现在所在的楼层。点歌会连同楼层一起发给DJ。</li><li><b>昵称</b>（可选，最多20个字）—— 填过一次，下次在这部手机上会自动填好。</li><li><b>给DJ留言</b>（可选，最多60个字）</li><li>按<b>发送点歌</b>，出现「点歌已发送！🎵」就完成了。</li></ul>`],
        ['需要注意', `<ul><li>点一首后，1分钟后才能点下一首，提前按会显示剩余秒数。</li><li>不保证每首都能播放，合适就会播放。</li><li>请勿填写电话号码等个人信息。</li><li>点歌内容（歌名、歌手、楼层、昵称、留言）会在中转服务上12小时后自动删除。<a href="%%privacy%%">隐私政策</a></li><li>发送失败的话，请稍等片刻再试。</li></ul>`],
        ['点歌更容易被播放的小技巧', `<ul><li>选符合楼层风格的歌：2楼是嘻哈、R&B，3楼是EDM。<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2楼嘻哈 vs 3楼EDM</a></li><li>先看看现在是谁在打碟：首页TONIGHT和<a href="%%floors%%">楼层介绍</a>有各楼层时间表。</li><li>想先了解DJ风格，可以在YouTube上听GROOVE SESSIONS —— <a href="%%a:busan-club-dj-live-sets-youtube%%">DJ现场Set攻略</a></li></ul>`],
        ['第一次来？', `<p>免费入场，按韩国年份计算19岁以上（${BY}年及以前出生），必须携带实体证件（外国游客请带护照原件）。周日至周四21:30开门，周五、周六及节假日前夜21:00开门。详情见<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a>和<a href="%%guide%%">西面夜店指南</a>。</p>`],
      ],
    },
  },
  {
    slug: 'busan-club-open-tonight-weeknight',
    date: '2026-12-01',
    ko: {
      t: '부산 클럽 오늘 영업하나요? 평일(일–목) 서면 클럽 가이드',
      s: '서면 그루브앤스팟은 365일 매일 밤 영업. 일–목 21:30–06:00, 금·토·공휴일 전날 21:00–07:00, 입장 무료. 월·화·수요일에도 DJ가 이어서 트는 평일 클럽 이용법.',
      h1: '월요일에도, 화요일에도: 부산 서면 평일 클럽 가이드',
      lede: '"오늘 같은 평일에도 클럽 하나?" 서면 그루브앤스팟은 1년 365일 문을 엽니다. 평일과 주말이 무엇이 다른지, 평일 밤을 제대로 즐기는 법을 숫자로 정리했어요.',
      secs: [
        ['한눈에 보기', `<ul><li><b>영업</b>: 연중무휴 · 일–목 21:30–06:00 · 금·토·공휴일 전날 21:00–07:00</li><li><b>입장료</b>: 요일 상관없이 항상 무료</li><li><b>위치</b>: 서면역 3번 출구 도보 3분</li><li><b>입장</b>: 연 나이 19세 이상(${BY}년생까지) · 실물 신분증(외국인은 여권 원본)</li></ul>`],
        ['평일에도 DJ가 있나요?', `<p>네. 평일에도 층마다 여러 DJ가 순서대로 이어서 틀어요. 11월 타임테이블 기준으로 일–목 3층은 하룻밤 10–12타임, 2층은 5–7타임이 편성됐어요(금·토는 2층 9–11 · 3층 11–12타임). 2층 DJ는 보통 21:00–22:00, 3층 DJ는 23:00부터 시작합니다.</p>`],
        ['한 층만 여는 날도 있어요', `<p>11월에는 화요일마다 3층 EDM만 운영하는 <b>SPOT DAY</b>였어요. 운영 층과 라인업은 날마다 바뀔 수 있으니, 매일 오후 올라오는 <a href="%%events%%">이벤트 페이지</a>의 그날 타임테이블을 확인하고 오세요. 층별 차이는 <a href="%%a:busan-club-hiphop-vs-edm-floor%%">2층 힙합 vs 3층 EDM</a>에 정리돼 있어요.</p>`],
        ['주말은 무엇이 다른가요', `<ul><li>문 여는 시간이 30분 빠르고(21:00) 한 시간 늦게(07:00) 닫아요.</li><li>테마 파티·게스트 DJ는 주로 금·토요일에 열려요. 최근 예: 할로윈 위크엔드(10/30–31), 레이블 파티(11/14), 교복 파티(11/20), 파자마 파티(11/28)</li><li>금·토요일이나 게스트 DJ 날 자리를 원하면 <a href="%%reserve%%">예약 페이지</a>를 이용하세요.</li></ul>`],
        ['평일 밤 추천 동선', `<ul><li>21:30 문 열면 2층에서 힙합·R&B로 시작</li><li>23:00 이후 3층 EDM DJ 시작 — 계단으로 바로 이동</li><li>혼자라면 2층 혼술바 H석(32석): <a href="%%a:busan-club-alone-solo-bar%%">혼자 클럽 가기</a></li><li>지하철은 자정 무렵 끊기니 귀가는 택시(카카오T)</li></ul>`],
        ['오기 전에 체크', `<ul><li>트레이닝복·슬리퍼·과도한 캐주얼은 제한될 수 있어요 — <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증</a></li><li>술값은 <a href="%%a:busan-club-table-bottle-price%%">테이블·바틀 가격 가이드</a>와 <a href="%%menu%%">메뉴</a>에서</li><li>문의: 0507-1301-5970 · <a href="%%info%%">위치·영업시간·FAQ</a></li></ul>`],
      ],
    },
    en: {
      t: 'Busan Club Open Tonight? Weeknight Clubbing in Seomyeon (Sunday–Thursday)',
      s: 'Looking for a Busan club open on a Monday, Tuesday or Sunday night? Groove & Spot in Seomyeon is open 365 nights a year: Sun–Thu 9:30 PM–6 AM, Fri & Sat 9 PM–7 AM, free entry, DJs every night.',
      h1: 'Is there a club open tonight in Busan? Weeknight clubbing in Seomyeon',
      lede: "It's a Monday in Busan and you still want to dance — is anything open? Groove & Spot in Seomyeon opens every single night of the year. Here is what weeknights look like compared with weekends, in numbers.",
      secs: [
        ['Quick facts', `<ul><li><b>Open</b>: every night · Sun–Thu 9:30 PM – 6 AM · Fri, Sat & nights before holidays 9 PM – 7 AM</li><li><b>Cover charge</b>: none — entry is free every day</li><li><b>Location</b>: 3-minute walk from Seomyeon Station Exit 3</li><li><b>Door</b>: 19+ by Korean year-age (born in ${BY} or earlier) · original passport for foreigners</li></ul>`],
        ['Are there DJs on weeknights?', `<p>Yes. Even on weeknights, several DJs play back to back on each floor. On our November timetables, Sunday–Thursday nights had 10–12 slots on 3F and 5–7 slots on 2F (Fridays and Saturdays: 9–11 on 2F, 11–12 on 3F). DJs usually start around 9–10 PM on 2F and at 11 PM on 3F.</p>`],
        ['Some nights only one floor is open', `<p>Every Tuesday in November was <b>SPOT DAY</b>, with only the 3F EDM floor running. Floors and lineups can change from night to night, so check that day's timetable on our <a href="%%events%%">events page</a> — it goes up every afternoon. Not sure which floor suits you? Read <a href="%%a:busan-club-hiphop-vs-edm-floor%%">hip-hop (2F) vs EDM (3F)</a>.</p>`],
        ['How weekends are different', `<ul><li>Doors open 30 minutes earlier (9 PM) and close an hour later (7 AM).</li><li>Theme parties and guest DJs are mostly on Fridays and Saturdays. Recent examples: Halloween Weekend (Oct 30–31), Label Party (Nov 14), School Uniform Party (Nov 20), Pajama Party (Nov 28).</li><li>Want a table on a Friday, Saturday or guest DJ night? <a href="%%reserve%%">Book here</a>.</li></ul>`],
        ['A simple weeknight plan', `<ul><li>9:30 PM: doors open — start with hip-hop and R&B on 2F</li><li>After 11 PM: the 3F EDM DJs start — just take the stairs</li><li>Came alone? Grab one of the 32 solo-bar seats on 2F: <a href="%%a:busan-club-alone-solo-bar%%">going clubbing alone in Busan</a></li><li>The metro stops around midnight, so plan a taxi home (Kakao T app)</li></ul>`],
        ['Before you go', `<ul><li>Tracksuits, slippers and overly casual outfits may be refused — <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID rules</a></li><li>Drink prices: <a href="%%a:busan-club-table-bottle-price%%">table & bottle price guide</a> and our <a href="%%menu%%">menu</a></li><li>Questions: +82-507-1301-5970 · <a href="%%info%%">location, hours & FAQ</a></li></ul>`],
      ],
    },
    ja: {
      t: '釜山のクラブは平日も営業してる？西面クラブ 平日（日〜木）ガイド',
      s: '西面Groove & Spotは365日毎晩営業。日〜木21:30–翌6:00、金・土・祝前日21:00–翌7:00、入場無料。月曜・火曜でもDJがつなぐ平日クラブの楽しみ方。',
      h1: '月曜でも火曜でも：釜山・西面の平日クラブガイド',
      lede: '「平日の夜でもクラブってやってる？」西面のGroove & Spotは一年365日オープンしています。平日と週末の違い、平日の夜の楽しみ方を数字でまとめました。',
      secs: [
        ['ひと目でわかる基本情報', `<ul><li><b>営業</b>：年中無休・日〜木 21:30–翌6:00・金土・祝前日 21:00–翌7:00</li><li><b>入場料</b>：曜日に関係なくいつでも無料</li><li><b>場所</b>：西面駅3番出口から徒歩3分</li><li><b>入場</b>：韓国の数え方で19歳以上（${BY}年以前生まれ）・外国人はパスポート原本</li></ul>`],
        ['平日もDJはいる？', `<p>はい。平日もフロアごとに複数のDJが順番につないでいきます。11月のタイムテーブルでは、日〜木の3階は一晩10〜12枠、2階は5〜7枠（金・土は2階9〜11枠・3階11〜12枠）。DJは2階が21〜22時ごろ、3階が23時からスタートします。</p>`],
        ['1フロアだけの日もあります', `<p>11月は毎週火曜日が3階EDMだけを営業する<b>SPOT DAY</b>でした。営業フロアやラインナップは日によって変わることがあるので、毎日午後に公開される<a href="%%events%%">イベントページ</a>でその日のタイムテーブルを確認してから来てください。フロアの違いは<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2階ヒップホップ vs 3階EDM</a>へ。</p>`],
        ['週末は何が違う？', `<ul><li>オープンが30分早く（21:00）、クローズが1時間遅い（7:00）</li><li>テーマパーティーやゲストDJは主に金・土曜日。最近の例：ハロウィンウィークエンド（10/30–31）、レーベルパーティー（11/14）、制服パーティー（11/20）、パジャマパーティー（11/28）</li><li>金・土曜やゲストDJの日に席を確保したいなら<a href="%%reserve%%">予約ページ</a>へ</li></ul>`],
        ['平日の夜のおすすめプラン', `<ul><li>21:30 オープンしたら2階のヒップホップ・R&Bからスタート</li><li>23時以降 3階のEDM DJがスタート — 階段ですぐ移動できます</li><li>一人なら2階のソロバーH席（32席）：<a href="%%a:busan-club-alone-solo-bar%%">一人でクラブに行くなら</a></li><li>地下鉄は深夜0時ごろ終わるので、帰りはタクシー（Kakao T）で</li></ul>`],
        ['来る前にチェック', `<ul><li>ジャージ・スリッパ・カジュアルすぎる服装はお断りの場合あり — <a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証</a></li><li>ドリンク料金は<a href="%%a:busan-club-table-bottle-price%%">テーブル・ボトル料金ガイド</a>と<a href="%%menu%%">メニュー</a>で</li><li>お問い合わせ：+82-507-1301-5970・<a href="%%info%%">アクセス・営業時間・FAQ</a></li></ul>`],
      ],
    },
    zh: {
      t: '釜山夜店今晚营业吗？西面夜店工作日（周日至周四）攻略',
      s: '西面Groove & Spot全年365天每晚营业：周日至周四21:30–次日6:00，周五、周六及节假日前夜21:00–次日7:00，免费入场。周一、周二也有DJ轮番打碟的工作日夜店攻略。',
      h1: '周一、周二也能去：釜山西面工作日夜店攻略',
      lede: '"平日晚上釜山也有夜店开吗？"西面Groove & Spot一年365天每天都开门。工作日和周末有什么不同、平日晚上怎么玩，用数字给你讲清楚。',
      secs: [
        ['一眼看懂', `<ul><li><b>营业</b>：全年无休 · 周日至周四 21:30–次日6:00 · 周五、周六及节假日前夜 21:00–次日7:00</li><li><b>门票</b>：不分星期，永远免费</li><li><b>位置</b>：西面站3号出口步行3分钟</li><li><b>入场</b>：按韩国年份计算19岁以上（${BY}年及以前出生）· 外国游客请带护照原件</li></ul>`],
        ['工作日也有DJ吗？', `<p>有。工作日每层也有多位DJ轮流接力。按11月的时间表，周日至周四3楼每晚10–12个时段，2楼5–7个时段（周五、周六：2楼9–11个、3楼11–12个）。2楼DJ一般21–22点开始，3楼DJ 23点开始。</p>`],
        ['有时只开一层', `<p>11月每周二是只开放3楼EDM的<b>SPOT DAY</b>。营业楼层和阵容每天可能不同，来之前请先看每天下午更新的<a href="%%events%%">活动页面</a>上的当日时间表。楼层区别见<a href="%%a:busan-club-hiphop-vs-edm-floor%%">2楼嘻哈 vs 3楼EDM</a>。</p>`],
        ['周末有什么不同', `<ul><li>开门早30分钟（21:00），关门晚1小时（7:00）</li><li>主题派对和客座DJ主要在周五、周六。最近的例子：万圣节周末（10/30–31）、厂牌派对（11/14）、校服派对（11/20）、睡衣派对（11/28）</li><li>周五、周六或客座DJ之夜想订位，请用<a href="%%reserve%%">预约页面</a></li></ul>`],
        ['工作日晚上推荐路线', `<ul><li>21:30开门，先在2楼听嘻哈和R&B</li><li>23点以后3楼EDM DJ开场 —— 走楼梯就到</li><li>一个人来可以坐2楼单人吧台H座（32席）：<a href="%%a:busan-club-alone-solo-bar%%">一个人去夜店</a></li><li>地铁大约午夜停运，回去请打车（Kakao T）</li></ul>`],
        ['出发前确认', `<ul><li>运动服、拖鞋和过于随意的穿着可能被拒绝入场 —— <a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a></li><li>酒水价格见<a href="%%a:busan-club-table-bottle-price%%">卡座·套餐酒价格攻略</a>和<a href="%%menu%%">酒水单</a></li><li>咨询：+82-507-1301-5970 · <a href="%%info%%">位置、营业时间和常见问题</a></li></ul>`],
      ],
    },
  },
  {
    slug: 'busan-club-christmas-year-end-party-december',
    date: '2026-12-08',
    ko: {
      t: '부산 클럽 12월 연말 파티 — 서면 그루브앤스팟 VIP 파티·어워즈·크리스마스 영업시간',
      s: '12월 서면 그루브앤스팟: 12/12(토) VIP PARTY with LXX HOWL, 12/19(토) 2026 어워즈(드레스코드 SUIT & DRESS). 크리스마스이브·12/31은 21:00–07:00 영업, 입장 무료.',
      h1: '부산 서면 클럽 12월 연말 파티 일정 (2026)',
      lede: '연말에 부산에서 클럽 갈 계획이라면 날짜부터 정하세요. 서면 그루브앤스팟의 12월 파티 일정과 크리스마스·12월 31일 영업시간을 숫자로 정리했어요.',
      secs: [
        ['12월 한눈에 보기', `<ul><li><b>12/12(토)</b> VIP PARTY with LXX HOWL — 21:00 오픈</li><li><b>12/19(토)</b> 2026 GROOVE & SPOT AWARDS — 21:00 오픈 · 드레스코드 SUIT & DRESS</li><li><b>12/24(목) 크리스마스이브</b> — 공휴일 전날이라 21:00–07:00 영업</li><li><b>12/31(목)</b> — 공휴일 전날이라 21:00–07:00 영업</li><li>입장료 무료 · 365일 매일 영업</li></ul>`],
        ['12/12(토) VIP PARTY with LXX HOWL', `<p>스페셜 게스트 DJ <b>LXX HOWL</b>이 오는 밤이에요. 올 한 해 그루브를 사랑해 준 VIP를 위한 파티로, 2층·3층 모두 열고 21:00에 문을 엽니다. 토요일·게스트 DJ 날이라 자리를 원하면 미리 <a href="%%reserve%%">테이블 예약</a>을 남겨 두세요.</p>`],
        ['12/19(토) 2026 그루브앤스팟 어워즈', `<ul><li>드레스코드: <b>SUIT & DRESS</b> — 정장·드레스로 차려입고 오는 밤</li><li>포토 이벤트, 시상식, VIP 선물</li><li>2층·3층 모두 운영, 21:00 오픈</li></ul><p>평소 드레스코드(트레이닝복·슬리퍼·과도한 캐주얼 제한)는 이날도 그대로예요. 자세히: <a href="%%a:seomyeon-club-dress-code-id%%">드레스코드·신분증 정리</a></p>`],
        ['크리스마스·12월 31일 영업시간', `<ul><li>12/24(목) 크리스마스이브: 21:00 – 다음 날 07:00</li><li>12/25(금) 크리스마스: 21:00 – 다음 날 07:00</li><li>12/31(목): 21:00 – 다음 날 07:00</li></ul><p>금·토·공휴일 전날은 30분 일찍 열고 한 시간 늦게 닫아요. 크리스마스·12/31 파티와 라인업은 아직 등록 전이에요. 정해지면 <a href="%%events%%">이벤트 페이지</a>에 올라옵니다.</p>`],
        ['12월 평일 밤은?', `<ul><li>일–목 21:30 – 다음 날 06:00</li><li>화요일은 3층 EDM만 여는 <b>SPOT DAY</b>가 이어지고 있어요(12/1·12/8)</li><li>그날 운영 층과 DJ 타임테이블은 매일 오후 <a href="%%events%%">이벤트 페이지</a>에서</li></ul><p>자세히: <a href="%%a:busan-club-open-tonight-weeknight%%">평일 서면 클럽 가이드</a></p>`],
        ['연말 모임으로 온다면', `<ul><li>예약 없이도 입장할 수 있지만, 금·토요일은 게스트리스트나 테이블 예약을 추천해요</li><li>테이블 예약: <a href="%%reserve%%">예약 페이지</a> · 인스타그램 DM · WhatsApp(@groovenspot) · 전화 0507-1301-5970</li><li>힙합은 2층, EDM은 3층 — <a href="%%a:busan-club-hiphop-vs-edm-floor%%">층 고르기</a></li><li>가격: <a href="%%a:busan-club-table-bottle-price%%">테이블·바틀 가격 가이드</a></li></ul>`],
        ['겨울밤 체크리스트', `<ul><li>연 나이 19세 이상(${BY}년생까지) · 실물 신분증, 외국인은 여권 원본</li><li>짐은 유료 락커에 · 재입장 가능(도장·팔찌)</li><li>지하철은 자정 무렵 끊기니 귀가는 택시(카카오T)</li><li>서면역 3번 출구 도보 3분 — <a href="%%info%%">위치·영업시간·FAQ</a></li></ul>`],
      ],
    },
    en: {
      t: 'Busan Christmas & New Year Club Parties 2026 — December Nightlife in Seomyeon',
      s: 'December at Groove & Spot, a Seomyeon club in Busan: VIP Party with LXX HOWL (Sat Dec 12), 2026 Awards with a suit & dress code (Sat Dec 19). Open 9 PM to 7 AM on Christmas Eve and Dec 31. Free entry.',
      h1: 'Busan nightlife in December: Christmas and year-end club parties in Seomyeon (2026)',
      lede: 'Spending Christmas or the end of the year in Busan and want to go clubbing? Here are the December party dates at Groove & Spot in Seomyeon, plus opening hours for Christmas Eve and New Year’s Eve.',
      secs: [
        ['December at a glance', `<ul><li><b>Sat, Dec 12</b> — VIP PARTY with LXX HOWL · doors 9 PM</li><li><b>Sat, Dec 19</b> — 2026 GROOVE & SPOT AWARDS · doors 9 PM · dress code: suit & dress</li><li><b>Thu, Dec 24 (Christmas Eve)</b> — night before a public holiday: open 9 PM – 7 AM</li><li><b>Thu, Dec 31 (New Year’s Eve)</b> — night before a public holiday: open 9 PM – 7 AM</li><li>Free entry · open every night of the year</li></ul>`],
        ['Sat, Dec 12: VIP PARTY with LXX HOWL', `<p>Special guest DJ <b>LXX HOWL</b> plays a night dedicated to the VIPs who supported Groove & Spot this year. Both floors are open and doors open at 9 PM. It is a Saturday with a guest DJ, so if you want a table, <a href="%%reserve%%">send a booking request</a> early.</p>`],
        ['Sat, Dec 19: 2026 Groove & Spot Awards', `<ul><li>Dress code: <b>suit & dress</b> — a night to dress up</li><li>Photo event, awards ceremony and VIP gifts</li><li>Both floors open, doors 9 PM</li></ul><p>The usual door rules still apply that night: no tracksuits, slippers or overly casual outfits. More: <a href="%%a:seomyeon-club-dress-code-id%%">dress code & ID rules</a></p>`],
        ['Christmas and New Year’s Eve opening hours', `<ul><li>Thu, Dec 24 (Christmas Eve): 9 PM – 7 AM</li><li>Fri, Dec 25 (Christmas Day): 9 PM – 7 AM</li><li>Thu, Dec 31 (New Year’s Eve): 9 PM – 7 AM</li></ul><p>On Fridays, Saturdays and nights before public holidays we open 30 minutes earlier and close an hour later. Christmas and New Year’s Eve parties and lineups have not been announced yet — they will go up on our <a href="%%events%%">events page</a>.</p>`],
        ['Weeknights in December', `<ul><li>Sun–Thu: 9:30 PM – 6 AM</li><li>Tuesdays continue as <b>SPOT DAY</b>, with only the 3F EDM floor open (Dec 1 and Dec 8)</li><li>Each night’s floors and DJ timetable go up every afternoon on the <a href="%%events%%">events page</a></li></ul><p>More: <a href="%%a:busan-club-open-tonight-weeknight%%">Busan club open tonight? Weeknight guide</a></p>`],
        ['Coming with a group?', `<ul><li>Walk-ins are welcome, but on Fridays and Saturdays we recommend the guest list or a table booking</li><li>Book a table via our <a href="%%reserve%%">booking page</a>, Instagram DM, WhatsApp (@groovenspot) or phone +82-507-1301-5970</li><li>Hip-hop on 2F, EDM on 3F — <a href="%%a:busan-club-hiphop-vs-edm-floor%%">which floor is for you</a></li><li>Prices: <a href="%%a:busan-club-table-bottle-price%%">table & bottle price guide</a></li></ul>`],
        ['Winter night checklist', `<ul><li>19+ by Korean year-age (born in ${BY} or earlier) · original passport for foreigners</li><li>Paid lockers for your bags · re-entry with a stamp or wristband</li><li>The metro stops around midnight — take a taxi home (Kakao T app)</li><li>3-minute walk from Seomyeon Station Exit 3 — <a href="%%info%%">location, hours & FAQ</a></li></ul>`],
      ],
    },
    ja: {
      t: '釜山クラブ 12月の年末パーティー2026 — 西面Groove & Spot クリスマス・大晦日の営業時間',
      s: '12月の西面Groove & Spot：12/12（土）VIP PARTY with LXX HOWL、12/19（土）2026アワード（ドレスコードSUIT & DRESS）。クリスマスイブと12/31は21:00〜翌7:00営業、入場無料。',
      h1: '釜山・西面クラブ 12月の年末パーティー日程（2026）',
      lede: '年末に釜山でクラブに行くなら、まず日にちを決めましょう。西面Groove & Spotの12月のパーティー日程と、クリスマス・大晦日の営業時間を数字でまとめました。',
      secs: [
        ['12月のスケジュール', `<ul><li><b>12/12（土）</b>VIP PARTY with LXX HOWL — 21:00オープン</li><li><b>12/19（土）</b>2026 GROOVE & SPOT AWARDS — 21:00オープン・ドレスコードSUIT & DRESS</li><li><b>12/24（木）クリスマスイブ</b> — 祝日の前日なので21:00〜翌7:00営業</li><li><b>12/31（木）大晦日</b> — 祝日の前日なので21:00〜翌7:00営業</li><li>入場無料・365日毎日営業</li></ul>`],
        ['12/12（土）VIP PARTY with LXX HOWL', `<p>スペシャルゲストDJ<b>LXX HOWL</b>が登場。今年一年Grooveを愛してくれたVIPのための夜で、2階・3階ともにオープン、21時開場です。土曜日かつゲストDJの日なので、席が欲しい方は早めに<a href="%%reserve%%">テーブル予約</a>を。</p>`],
        ['12/19（土）2026 Groove & Spotアワード', `<ul><li>ドレスコード：<b>SUIT & DRESS</b> — スーツやドレスでドレスアップする夜</li><li>フォトイベント、授賞式、VIPプレゼント</li><li>2階・3階ともに営業、21時オープン</li></ul><p>普段のドレスコード（ジャージ・スリッパ・カジュアルすぎる服装はお断りの場合あり）はこの日も同じです。詳しくは<a href="%%a:seomyeon-club-dress-code-id%%">ドレスコード・身分証まとめ</a></p>`],
        ['クリスマス・大晦日の営業時間', `<ul><li>12/24（木）クリスマスイブ：21:00〜翌7:00</li><li>12/25（金）クリスマス：21:00〜翌7:00</li><li>12/31（木）大晦日：21:00〜翌7:00</li></ul><p>金・土・祝日の前日は30分早く開いて1時間遅く閉まります。クリスマス・大晦日のパーティーやラインナップはまだ未発表です。決まり次第<a href="%%events%%">イベントページ</a>で公開します。</p>`],
        ['12月の平日の夜は？', `<ul><li>日〜木 21:30〜翌6:00</li><li>火曜日は3階EDMだけを営業する<b>SPOT DAY</b>が続いています（12/1・12/8）</li><li>その日の営業フロアとDJタイムテーブルは毎日午後に<a href="%%events%%">イベントページ</a>で</li></ul><p>詳しくは<a href="%%a:busan-club-open-tonight-weeknight%%">西面クラブ 平日ガイド</a></p>`],
        ['忘年会・グループで来るなら', `<ul><li>予約なしでも入場できますが、金・土曜日はゲストリストかテーブル予約がおすすめ</li><li>テーブル予約：<a href="%%reserve%%">予約ページ</a>・Instagram DM・WhatsApp（@groovenspot）・電話 +82-507-1301-5970</li><li>ヒップホップは2階、EDMは3階 — <a href="%%a:busan-club-hiphop-vs-edm-floor%%">フロアの選び方</a></li><li>料金：<a href="%%a:busan-club-table-bottle-price%%">テーブル・ボトル料金ガイド</a></li></ul>`],
        ['冬の夜のチェックリスト', `<ul><li>韓国の数え方で19歳以上（${BY}年以前生まれ）・外国人はパスポート原本</li><li>荷物は有料ロッカーへ・再入場OK（スタンプ・リストバンド）</li><li>地下鉄は深夜0時ごろ終わるので帰りはタクシー（Kakao T）</li><li>西面駅3番出口から徒歩3分 — <a href="%%info%%">アクセス・営業時間・FAQ</a></li></ul>`],
      ],
    },
    zh: {
      t: '釜山夜店12月跨年派对2026 — 西面Groove & Spot圣诞节、跨年夜营业时间',
      s: '12月西面Groove & Spot：12/12（周六）VIP PARTY with LXX HOWL，12/19（周六）2026年度颁奖派对（着装要求SUIT & DRESS）。平安夜和12/31营业21:00至次日7:00，免费入场。',
      h1: '釜山西面夜店12月年末派对日程（2026）',
      lede: '年底想在釜山去夜店？先把日子定下来。这里整理了西面Groove & Spot的12月派对日程，以及圣诞节、跨年夜的营业时间。',
      secs: [
        ['12月一览', `<ul><li><b>12/12（周六）</b>VIP PARTY with LXX HOWL —— 21:00开门</li><li><b>12/19（周六）</b>2026 GROOVE & SPOT AWARDS —— 21:00开门 · 着装要求SUIT & DRESS</li><li><b>12/24（周四）平安夜</b> —— 公众假期前夜，营业21:00至次日7:00</li><li><b>12/31（周四）跨年夜</b> —— 公众假期前夜，营业21:00至次日7:00</li><li>免费入场 · 365天每天营业</li></ul>`],
        ['12/12（周六）VIP PARTY with LXX HOWL', `<p>特邀嘉宾DJ <b>LXX HOWL</b>登场。这是献给今年一直支持Groove的VIP的一晚，2楼、3楼都开放，21:00开门。周六又有客座DJ，想要卡座请尽早<a href="%%reserve%%">预约订台</a>。</p>`],
        ['12/19（周六）2026 Groove & Spot年度颁奖派对', `<ul><li>着装要求：<b>SUIT & DRESS</b> —— 穿西装、礼服盛装出席的一晚</li><li>拍照活动、颁奖典礼、VIP礼物</li><li>2楼、3楼都营业，21:00开门</li></ul><p>平时的着装规定（运动服、拖鞋和过于随意的穿着可能被拒绝入场）这天同样适用。详见<a href="%%a:seomyeon-club-dress-code-id%%">着装与证件攻略</a></p>`],
        ['圣诞节、跨年夜营业时间', `<ul><li>12/24（周四）平安夜：21:00 至次日 07:00</li><li>12/25（周五）圣诞节：21:00 至次日 07:00</li><li>12/31（周四）跨年夜：21:00 至次日 07:00</li></ul><p>周五、周六及公众假期前夜提前30分钟开门、晚1小时关门。圣诞节和跨年夜的派对及阵容还没有公布，确定后会更新在<a href="%%events%%">活动页面</a>。</p>`],
        ['12月工作日晚上', `<ul><li>周日至周四 21:30 至次日 06:00</li><li>每周二继续是只开放3楼EDM的<b>SPOT DAY</b>（12/1、12/8）</li><li>当天营业楼层和DJ时间表每天下午更新在<a href="%%events%%">活动页面</a></li></ul><p>详见<a href="%%a:busan-club-open-tonight-weeknight%%">西面夜店工作日攻略</a></p>`],
        ['年末聚会、多人一起来', `<ul><li>不预约也能入场，但周五、周六推荐登记宾客名单或预约卡座</li><li>预约卡座：<a href="%%reserve%%">预约页面</a> · Instagram私信 · WhatsApp（@groovenspot）· 电话 +82-507-1301-5970</li><li>嘻哈在2楼，EDM在3楼 —— <a href="%%a:busan-club-hiphop-vs-edm-floor%%">怎么选楼层</a></li><li>价格：<a href="%%a:busan-club-table-bottle-price%%">卡座·套餐酒价格攻略</a></li></ul>`],
        ['冬夜出发前清单', `<ul><li>按韩国年份计算19岁以上（${BY}年及以前出生）· 外国游客请带护照原件</li><li>行李可放收费储物柜 · 可以再次入场（盖章或手环）</li><li>地铁大约午夜停运，回去请打车（Kakao T）</li><li>西面站3号出口步行3分钟 —— <a href="%%info%%">位置、营业时间和常见问题</a></li></ul>`],
      ],
    },
  },
];
