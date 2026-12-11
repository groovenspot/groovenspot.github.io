(function (L) {
  // 🤝 친구 데려오기: 초대 링크(#/signup?f=코드)로 들어오면 코드를 7일 기억한다 — 카카오·네이버로 가입해도 이어지게.
  const FRIEND_KEY = 'l26_friend', FRIEND_CODE = /^G[A-Z0-9]{10}$/;
  L.friendInvite = function (code) {
    try {
      if (code !== undefined) {
        const value = String(code || '').trim().toUpperCase();
        if (FRIEND_CODE.test(value)) localStorage.setItem(FRIEND_KEY, JSON.stringify({ c: value, at: Date.now() }));
        return;
      }
      const saved = JSON.parse(localStorage.getItem(FRIEND_KEY) || 'null');
      return saved && FRIEND_CODE.test(saved.c) && Date.now() - saved.at < 7 * 86400000 ? saved.c : undefined;
    } catch (e) {}
  };
  L.friendInviteDone = function () { try { localStorage.removeItem(FRIEND_KEY); } catch (e) {} };
  L.friendInvite((/[?&]f=([A-Za-z0-9]{11})(?:&|$)/.exec(location.hash) || [])[1]);
  // 가입 화면 제목 아래: "○○님이 초대했어요 · 첫 입장하면 둘 다 300P"
  L.friendNote = async function (panel) {
    const code = L.friendInvite();
    if (!code || !L.open('l26_friend_invite') || !panel) return;
    const who = await L.api('l26_friend_who', { code });
    const title = panel.querySelector('h1');
    if (!who?.nick || !title?.isConnected || panel.querySelector('.l26-friend-note')) return;
    const note = document.createElement('p');
    note.className = 'l26-friend-note';
    const nick = who.nick, points = who.reward || 300, days = who.days || 30;
    note.textContent = ({
      ko: nick + '님이 초대했어요. 가입하고 ' + days + '일 안에 첫 입장하면 둘 다 ' + points + 'P!',
      ja: nick + 'さんからの招待です。登録して' + days + '日以内に初入場すると、2人とも' + points + 'P！',
      zh: nick + ' 邀请了你。注册后 ' + days + ' 天内首次入场，双方各得 ' + points + 'P！'
    })[L.lang] || nick + ' invited you. Join and check in within ' + days + ' days — you both get ' + points + 'P!';
    title.after(note);
  };
  const promoConsentVersion = '2026-11-26.1';
  const policyLocales = ['ko', 'en', 'ja', 'zh'];
  // 대표 확정 문구입니다. 바꿀 때 전문의 정적 문구와 서버 원문도 갱신합니다.
  // 키와 교체 범위는 서버 저장소 lounge/docs/policy-decisions.md 참고.
  const announcementDates = Object.freeze({
    ko: "2026년 11월 20일",
    en: "20 November 2026",
    ja: "2026年11月20日",
    zh: "2026年11月20日"
  });
  const decisions = Object.freeze({
    effectiveDate: {
      ko: "2026년 11월 27일",
      en: "27 November 2026",
      ja: "2026年11月27日",
      zh: "2026年11月27日"
    },
    contentPermission: {
      ko: "게시물 이용 허락은 라운지에서 게시물을 제공하는 동안 게시·표시·운영에 필요한 범위에 적용돼요. 신고 검토에 필요한 기록은 아래 보관 기준을 따릅니다. 라운지 밖 홍보에 쓰려면 건별로 별도 동의를 받습니다.",
      en: "Permission covers publishing, displaying and operating the Lounge while your content is available there. Records needed to review reports follow the retention rules below. We obtain separate consent each time we want to use your content to promote the club outside the Lounge.",
      ja: "投稿の利用許諾は、ラウンジで公開している間の掲載・表示・運営に必要な範囲に適用します。通報の確認に必要な記録は以下の保存基準に従います。ラウンジ外の宣伝に使う場合は、個別に同意を得ます。",
      zh: "内容使用许可适用于内容在 Lounge 提供期间的发布、展示及运营。举报审核所需记录按下方保存规则处理。我们每次将内容用于 Lounge 之外的宣传前，都会另行征得同意。"
    },
    merchandiseTerms: {
      ko: "신청 화면에서 주문 확정 시점, 문의처, 취소·반품 및 미수령 처리 기준을 안내합니다. 직원이 확인하면 주문이 확정되며, 변경이나 문의는 매장으로 접수할 수 있어요.",
      en: "The order screen explains when an order is confirmed, how to contact us, and the terms for cancellations, returns and uncollected orders. An order is confirmed after staff review. Contact the club to request a change or ask a question.",
      ja: "申請画面に注文の確定時点、問い合わせ先、取消し・返品・未受取時の扱いを表示します。スタッフの確認後に注文が確定します。変更や問い合わせは店舗で受け付けます。",
      zh: "申请页面会说明订单何时确认、咨询渠道，以及取消、退货和未领取的处理规则。工作人员审核后订单才确认。如需变更或咨询，请联系俱乐部。"
    },
    noticeAndAppeal: {
      ko: "일반 변경은 시행 7일 전, 이용자에게 불리하거나 중요한 변경은 30일 전에 라운지에서 공지합니다. 이용 제한에 이의를 제기하면 담당자와 답변 목표 시점을 접수할 때 알려 드립니다.",
      en: "We give notice in the Lounge 7 days before ordinary changes and 30 days before material changes or changes that disadvantage users. When we receive an appeal against a restriction, we tell you who will handle it and when we aim to reply.",
      ja: "通常の変更は施行の7日前に、お客様に不利な変更や重要な変更は30日前にラウンジでお知らせします。利用制限への異議申立てを受け付けた際には、担当者と回答の目安をお伝えします。",
      zh: "一般变更会在生效前 7 天于 Lounge 公示，重要或对用户不利的变更会提前 30 天公示。收到使用限制申诉时，我们会告知处理人员和预计回复时间。"
    },
    loginFailureCleanup: {
      ko: "10분 동안 로그인 시도를 제한하는 데 쓰는 실패 기록은 만료 후 일일 정리 작업에서 삭제합니다.",
      en: "Failed-login records used for the 10-minute restriction are deleted by the daily cleanup after they expire.",
      ja: "10分間のログイン制限に使う失敗記録は、期限が切れた後に日次の整理で削除します。",
      zh: "用于 10 分钟登录限制的失败记录会在到期后的每日清理中删除。"
    },
    consentAndLogs: {
      ko: "동의한 문서의 버전, 동의 시각, 철회 이력은 접근을 제한해 따로 보관합니다. 운영 로그는 필요한 항목만 90일간 보관합니다.",
      en: "We keep the version you agreed to, the time you agreed and any withdrawal of consent separately with restricted access. We keep only necessary operational log entries for 90 days.",
      ja: "同意した文書の版、同意時刻、同意の撤回履歴はアクセスを制限して別に保存します。運用ログは必要な項目に限り90日間保存します。",
      zh: "我们单独保存您同意的文件版本、同意时间和撤回记录，并限制访问。运营日志仅保留必要项目，保存 90 天。"
    },
    pointsAndRecaps: {
      ko: "포인트 사용 가능 기간과 별도로, 포인트 원장과 관련 감사 기록은 정산·분쟁 대응에 필요한 최소 기간만 보관합니다. 결산 카드는 이용자가 직접 저장·공유할 수 있습니다.",
      en: "The points ledger and related audit records are kept only for as long as needed for reconciliation and disputes, independently of when points expire. You can save or share your recap card yourself.",
      ja: "ポイントの利用期限とは別に、ポイント台帳と関連する監査記録は精算・紛争対応に必要な最短期間だけ保存します。振り返りカードはご自身で保存・共有できます。",
      zh: "积分台账和相关审计记录按对账及处理争议所需的最短期限保存，与积分的使用期限分开。您可以自行保存或分享回顾卡片。"
    },
    photoDeletion: {
      ko: "게시물 등에 연결되지 않은 업로드는 30일 안에 삭제합니다. 게시물 삭제와 백업 만료 일정은 별도로 안내합니다.",
      en: "We delete uploads that have not been attached to a post or other feature within 30 days. We provide separate information about post deletion and backup expiry.",
      ja: "投稿などに添付されていないアップロードは30日以内に削除します。投稿の削除とバックアップの有効期限は別途お知らせします。",
      zh: "未关联帖子或其他功能的上传内容在 30 天内删除。帖子删除和备份到期的安排会另行告知。"
    },
    staffSafetyRecords: {
      ko: "스태프 시스템의 일반 경호 요청 기록은 라운지 기록과 별도로 관리하며, 30일이 지나면 정리합니다. 후속 대응이나 분쟁에 필요한 건만 접근을 제한해 별도로 보관합니다.",
      en: "The staff system keeps routine security requests separately from Lounge records and clears them after 30 days. Cases that need follow-up or involve a dispute are kept separately with restricted access.",
      ja: "スタッフ側の通常の警備要請記録はラウンジの記録と分けて管理し、30日経過後に整理します。追加対応や紛争に必要な案件のみ、アクセスを制限して別に保存します。",
      zh: "员工系统的一般安保请求与 Lounge 记录分开管理，满 30 天后清理。需要跟进或涉及争议的记录会单独保存并限制访问。"
    },
    directMessageRetention: {
      ko: "일반 대화는 마지막 활동부터 최대 180일간 보관합니다. 차단 관계는 차단 해제 또는 계정 삭제 때까지 유지합니다. 탈퇴하면 본인과 상대방 화면에서 해당 대화와 첨부를 삭제합니다. 신고에 필요한 최소 증거는 신고 기록 기준을 따릅니다.",
      en: "Ordinary conversations are kept for up to 180 days after the last activity. Blocks remain until lifted or the account is deleted. When an account is deleted, we remove the conversations and attachments from both participants’ views. Minimum evidence needed for reports follows the reporting retention rules.",
      ja: "通常の会話は最後の利用から最長180日間保存します。ブロックは解除またはアカウントの削除まで維持します。退会時は双方の画面から該当する会話と添付を削除します。通報に必要な最小限の証拠は通報記録の基準に従います。",
      zh: "普通对话自最后一次活动起最多保存 180 天。屏蔽关系持续至解除或账号注销。账号注销时，我们从双方页面删除相关对话及附件。举报所需的最少证据按举报记录规则处理。"
    },
    reportEvidence: {
      ko: "미해결 신고에 보관 예외가 필요하면 담당자가 종료일과 삭제일을 지정합니다. 스태프 기록과 감사 기록도 필요한 식별자와 최소 증거로 제한하고, 불필요한 첨부는 삭제합니다.",
      en: "If an open report requires an exception, the person handling it sets a closure date and a deletion date. Staff and audit records are limited to necessary identifiers and minimum evidence. We delete attachments that are no longer needed.",
      ja: "未解決の通報に保存の例外が必要な場合は、担当者が終了日と削除日を指定します。スタッフ記録と監査記録は必要な識別子と最小限の証拠に絞り、不要な添付を削除します。",
      zh: "尚未结案的举报需要例外保存时，由处理人员指定结案日期和删除日期。员工与审计记录仅保留必要标识和最少证据，并删除不再需要的附件。"
    },
    birthdayAndInvite: {
      ko: "삭제 요청이나 탈퇴 시 생일 월·일과 사용하지 않은 초대 코드를 정리합니다. 혜택 지급을 확인하는 데 필요한 최소 이력은 별도로 보관합니다.",
      en: "We remove the birth month and day and unused invite codes when you request deletion or close your account. We keep only the minimum history needed to verify a benefit separately.",
      ja: "削除申請や退会時に、誕生日の月日と未使用の招待コードを整理します。特典の付与確認に必要な最小限の履歴は別に保存します。",
      zh: "收到删除请求或账号注销时，会清理生日月日和未使用的邀请码。核实福利发放所需的最少记录单独保存。"
    },
    venueAndOrderRecords: {
      ko: "전광판 예약과 굿즈 주문 기록은 완료 또는 취소 후 90일간 보관합니다. 미결 요청은 처리까지 필요한 범위에서 보관하고, 법령상 보관 대상인 거래·분쟁 기록과 스태프 사본은 따로 관리합니다.",
      en: "We keep venue display and merchandise order records for 90 days after completion or cancellation. Open requests are kept as needed until handled. Transaction or dispute records that must be kept by law and staff copies are managed separately.",
      ja: "店内スクリーン予約とグッズ注文の記録は完了または取消し後90日間保存します。未完了の申請は処理に必要な範囲で保存し、法令上保存が必要な取引・紛争記録とスタッフ側の写しは別に管理します。",
      zh: "店内屏幕预约与周边订单记录在完成或取消后保存 90 天。未处理请求仅在办理所需范围内保存；依法保留的交易、争议记录及员工系统副本单独管理。"
    },
    staffSalesRecords: {
      ko: "완료 또는 취소된 테이블 문의·조각 기록은 90일간 보관합니다. 예약·킵 및 스태프 사본은 매장의 해당 기록 기준에 따라 관리하며, 주간 보고에는 개인을 식별하는 정보를 빼고 집계만 사용합니다.",
      en: "Closed or cancelled table inquiries and group requests are kept for 90 days. Reservations, bottle keeps and staff copies follow the club’s rules for those records. Weekly reports use totals without identifying guests.",
      ja: "終了または取消しとなったテーブル問い合わせ・相席の記録は90日間保存します。予約・ボトルキープ・スタッフ側の写しは店内の該当基準に従い、週次報告では個人を特定する情報を除いた集計を使用します。",
      zh: "已办结或取消的订桌咨询及拼桌记录保存 90 天。预订、存酒及员工系统副本按俱乐部相应记录规则管理，周度报告只使用不识别客人的汇总数据。"
    },
    translationLogs: {
      ko: "라운지 서버는 번역 처리가 끝난 뒤 번역 전용 기록에 요청 원문이나 번역 결과를 저장하지 않습니다. 번역 제공자의 처리와 보관에는 제공자에게 적용되는 조건이 따릅니다.",
      en: "After translation, the Lounge server does not store the submitted text or translated result in a separate translation log. The provider’s processing and retention follow the terms applicable to that provider.",
      ja: "翻訳後、ラウンジサーバーは翻訳専用ログに原文や翻訳結果を保存しません。提供元での処理と保存は、その提供元に適用される条件に従います。",
      zh: "翻译完成后，Lounge 服务器不会在独立的翻译日志中保存请求原文或译文。服务提供方的处理和保存适用其服务条款。"
    },
    cloudflareProcessing: {
      ko: "국외 처리가 적용되는 경우 수탁 법인·연락처, 처리 지역·항목·시기·방법·보관, 재위탁과 번역 입력의 학습·로그 처리, 적용 근거 및 거부 방법과 영향을 해당 처리 전에 안내합니다.",
      en: "Where processing abroad applies, we provide information before it occurs about the processor and its contact, the region, data, timing, method, retention, subprocessors, any training or logging of translation inputs, the basis for the transfer, and how to refuse it and with what effect.",
      ja: "国外処理が適用される場合は、委託先法人と連絡先、地域・項目・時期・方法・保存、再委託、翻訳入力の学習・ログ処理、根拠、拒否の方法と影響を処理前に案内します。",
      zh: "如涉及境外处理，我们会在处理前告知受托法人和联系方式、地区、项目、时间、方式、保存、再委托、翻译输入的训练和日志处理、传输依据以及拒绝方式和影响。"
    },
    pushProviders: {
      ko: "기기에서 선택할 수 있는 푸시 제공자와 연락처·국가·보관 및 국외 처리 정보는 알림을 켤 때 안내합니다. 알림 메뉴 또는 기기 설정에서 수신을 해제할 수 있습니다.",
      en: "When you turn on push, we provide information about the provider for your device, its contact, country, retention and processing abroad. You can turn it off in Alerts or in your device settings.",
      ja: "プッシュ通知を有効にする際、端末の提供元、連絡先、国、保存と国外処理について案内します。通知画面または端末設定で受信を解除できます。",
      zh: "开启推送时，我们会说明设备所用的提供方、联系方式、国家、保存及境外处理信息。您可以在通知页面或设备设置中关闭接收。"
    },
    staffProcessors: {
      ko: "스태프 시스템의 사본·백업·열람과 외부 전달은 담당자가 권한을 관리합니다. 외부 위탁, 법령에 따른 제공 및 재제공은 승인된 범위의 필요한 정보로 제한하고 그 처리를 기록합니다.",
      en: "Authorized staff manage access to staff-system copies and backups and any external sharing. Outsourcing, disclosures required by law and onward sharing are limited to necessary data within the authorized scope and are recorded.",
      ja: "スタッフ側の写し・バックアップ・閲覧・外部提供は担当者が権限を管理します。外部委託、法令に基づく提供、再提供は承認範囲の必要な情報に限定し、処理を記録します。",
      zh: "获授权的工作人员管理员工系统副本和备份、查阅及对外提供权限。对外委托、依法披露及再提供只涉及获准范围内的必要数据，并记录处理情况。"
    },
    externalContent: {
      ko: "외부 콘텐츠·폰트 제공자와 실제 사용하는 접속 로그·분석 항목을 안내합니다. 선택 동의가 필요한 경우 이를 따로 받고, 제공되는 설정에서 선택을 변경할 수 있습니다.",
      en: "We disclose external content and font providers and the access logs and analytics we actually use. Where optional consent is required, we request it separately and let you change your choice in the available settings.",
      ja: "外部コンテンツ・フォント提供元と、実際に利用するアクセスログ・分析項目を案内します。任意同意が必要な場合は別に求め、用意された設定で変更できます。",
      zh: "我们会说明外部内容和字体提供方以及实际使用的访问日志和分析项目。需要自愿同意时，我们会另行征求，您可在相关设置中更改选择。"
    },
    privacyContact: {
      ko: "개인정보 보호책임자는 그루브 클럽 대표입니다. 문의 전화는 0507-1301-5970입니다. 서면 요청은 부산 부산진구 중앙대로680번가길 52의 매장에서 접수합니다.",
      en: "The Groove Club representative is responsible for personal information protection. Contact the club at 0507-1301-5970. Written requests are accepted at the club, 52 Jungang-daero 680beonga-gil, Busanjin-gu, Busan.",
      ja: "個人情報保護責任者はグルーヴクラブの代表です。問い合わせは 0507-1301-5970 へ。書面による請求は釜山広域市釜山鎮区中央大路680番街キル52の店舗で受け付けます。",
      zh: "个人信息保护负责人为 Groove 俱乐部代表。咨询电话为 0507-1301-5970。书面请求由位于釜山釜山镇区中央大路680番街路52号的门店受理。"
    },
    rightsProcedure: {
      ko: "본인 또는 대리인이 요청하면 권한을 확인하는 데 필요한 최소 자료만 받습니다. 접수 시 처리 절차와 답변 예정 시점, 이용할 수 있는 공식 분쟁 구제 창구를 안내합니다.",
      en: "For requests by you or a representative, we collect only the minimum needed to verify authority. On receipt, we explain the response process, when we expect to reply, and the official channels available for dispute resolution.",
      ja: "本人または代理人の請求では権限確認に必要な最小限の資料のみ受け取ります。受付時に回答手続き、回答予定時期、利用できる公的な紛争解決窓口を案内します。",
      zh: "本人或代理人提出请求时，我们只收集核验权限所需的最少材料。受理时会告知处理程序、预计回复时间和可用的官方争议救济渠道。"
    },
    deletionCompletion: {
      ko: "탈퇴 확인 뒤 라운지 접근을 즉시 제한합니다. R2와 스태프 사본은 30일 안에 정리하며 실패한 삭제는 재시도합니다. 백업 순환 만료 일정과 주문·예약의 법정 보관 예외, 신고에 필요한 최소 자료 및 예외는 별도로 안내합니다.",
      en: "After account deletion is verified, Lounge access is restricted immediately. We clear R2 and staff copies within 30 days and retry failed deletions. We separately explain backup rotation, legal exceptions for order or reservation records, and minimum reporting evidence and its exceptions.",
      ja: "退会の確認後、ラウンジへのアクセスを直ちに制限します。R2とスタッフ側の写しは30日以内に整理し、失敗した削除は再試行します。バックアップの循環期限、注文・予約記録の法定例外、通報に必要な最小限の資料と例外は別途案内します。",
      zh: "确认注销后立即限制 Lounge 访问。R2 和员工系统副本在 30 天内清理，删除失败会重试。备份轮换到期、订单和预订记录的法定例外以及举报所需的最少证据和例外将另行说明。"
    }
  });

  function decisionText(key, lang) {
    const value = decisions[key];
    return value && policyLocales.every(locale => typeof value[locale] === 'string' && value[locale].trim())
      ? value[lang] || '' : '';
  }

  const policyReview = Object.freeze({
    decisionText,
    announcementText: lang => announcementDates[lang],
    pending: Object.keys(decisions).filter(key => !decisionText(key, 'ko')).length
  });
  window.LoungePolicy = policyReview;
  // policy.html loads this file on its own, without the Lounge application.
  if (!L) return;

  const copy = {
    join: ['그루브 멤버 가입', 'Join Groove Lounge'],
    scan: ['매장 직원에게 새 QR을 받아 찍어 주세요.', 'Ask a staff member for a new QR at the club.'],
    nick: ['닉네임', 'Nickname'],
    invite: ['{name}님이 초대했어요', '{name} invited you'],
    nickHint: [
      '다른 손님에게 보이는 이름이에요. 한글(가~힣), 영문, 숫자, 점(.), 밑줄(_)로 2~12자를 써 주세요.',
      'Other guests can see this name. Use 2–12 Hangul syllables, English letters, digits, periods (.) or underscores (_).'
    ],
    phone: ['휴대폰 번호', 'Phone number'],
    phoneHint: ['로그인에 써요. 다른 손님에게는 보이지 않아요.', 'Used to log in. Other guests cannot see it.'],
    pw: ['비밀번호', 'Password'],
    pwHint: ['8자 이상', 'At least 8 characters'],
    agree: ['동의', 'Consent'],
    all: ['필수 항목 모두 동의', 'Agree to all required items'],
    age19: ['필수 · 만 19세 이상이에요', 'Required · I am 19 or older'],
    terms: ['필수 · 이용약관과 커뮤니티 규칙', 'Required · Terms and community rules'],
    privacy: ['필수 · 개인정보 수집·이용', 'Required · Use of personal information'],
    ads: ['선택 · 광고 알림 받기 (08:00–21:00 KST)', 'Optional · Receive ads (08:00–21:00 KST)'],
    night: ['선택 · 야간 광고 알림도 받기 (21:00–익일 08:00 KST)', 'Optional · Also receive ads overnight (21:00–08:00 KST)'],
    promoHelp: ['광고 알림은 영업일당 최대 한 번 받으며, 나 → 설정에서 언제든 동의를 철회할 수 있어요.', 'Get at most one promotional push per business day. You can withdraw consent at any time in Me → Settings.', '広告プッシュ通知は営業日ごとに最大1回です。マイページの設定でいつでも同意を撤回できます。', '每个营业日最多发送一条广告推送，可随时在「我的 → 设置」撤回同意。'],
    promoHeading: ['광고 알림 동의', 'Promotional notification consent', '広告通知への同意', '广告通知同意'],
    preferences: ['좋아하는 DJ와 층', 'Your favorite DJ and floor', '好きな DJ とフロア', '你喜欢的 DJ 和楼层'],
    favoriteDj: ['선호 DJ', 'Favorite DJ', '好きな DJ', '喜欢的 DJ'],
    favoriteFloor: ['선호 층', 'Favorite floor', '好きなフロア', '喜欢的楼层'],
    none: ['선택 안 함', 'No preference', '選択しない', '不选择'],
    continue: ['계속', 'Continue', '続ける', '继续'],
    skip: ['건너뛰기', 'Skip', 'スキップ', '跳过'],
    tryActivity: ['가입했어요. 바로 참여해 보세요!', 'You’re in. Try an activity!', '登録できました。さっそく参加しましょう！', '注册成功，马上试试吧！'],
    voteFloor: ['{floor}에 투표하기', 'Vote for {floor}', '{floor}に投票', '投票给 {floor}'],
    followDj: ['{name} 팔로우하기', 'Follow {name}', '{name}をフォロー', '关注 {name}'],
    followDone: ['DJ를 팔로우했어요.', 'DJ followed.', 'DJ をフォローしました。', '已关注 DJ。'],
    voteDone: ['투표했어요.', 'Vote counted.', '投票しました。', '已投票。'],
    voteClosed: ['지금은 투표할 수 없어요. DJ를 팔로우해 보세요.', 'Voting is unavailable right now. You can follow a DJ.', '現在は投票できません。DJ をフォローできます。', '暂时无法投票，你可以关注 DJ。'],
    entryNeeded: ['입구에서 경호팀에게 QR 확인을 받은 뒤 투표할 수 있어요.', 'Have security scan your entry QR at the entrance before voting.', '入口で警備スタッフに入場QRを確認してもらうと投票できます。', '请先在入口让安保人员扫描入场二维码，再投票。'],
    entryLink: ['LIVE에서 입장 QR 열기', 'Open the entry QR in Live', 'LIVE で入場QRを開く', '在 LIVE 中打开入场二维码'],
    browseDjs: ['DJ 둘러보기', 'Browse DJs', 'DJ を見る', '查看 DJ'],
    view: ['보기', 'Read'],
    start: ['가입하고 시작하기', 'Join and get started'],
    login: ['로그인', 'Log in'],
    reset: ['비밀번호 바꾸기', 'Reset password'],
    savePw: ['새 비밀번호로 로그인', 'Log in with new password'],
    resetHelp: ['비밀번호를 잊었나요? 매장에서 직원에게 QR을 요청하세요.', 'Forgot your password? Ask a staff member for a QR at the club.'],
    staffLogin: ['직원 계정으로 로그인', 'Staff login'],
    staffId: ['이름 (직원 앱 아이디)', 'Name (staff app ID)'],
    staffHelp: ['직원 앱과 같은 이름·비밀번호로 들어와요.', 'Use the same name and password as the staff app.'],
    staffProfile: ['라운지에서 쓸 닉네임', 'Your lounge nickname'],
    staffProfileHint: ['손님에게는 실명 대신 닉네임만 보여요.', 'Guests see only your nickname, not your real name.'],
    staffStart: ['시작하기', 'Get started'],
    checkin: ['매장 체크인', 'Club check-in'],
    checked: ['체크인했어요', 'Checked in'],
    pending: ['확인 중이에요…', 'Checking…'],
    stamp: ['방문 스탬프 +1', 'Visit stamp +1'],
    points: ['+{gained}P · 내 포인트 {points}P', '+{gained}P · Your balance: {points}P'],
    badges: ['새 배지', 'New badges'],
    retry: ['다시 시도', 'Try again'],
    termsTitle: ['이용약관과 커뮤니티 규칙', 'Terms and community rules'],
    termsBody: [
      '만 19세 이상 손님이 매장에서 가입할 수 있어요. 사진 글·오픈 대화방·1:1 메시지에서는 타인의 권리와 개인정보를 지켜 주세요. 문제가 있으면 차단하거나 신고할 수 있어요. 보상과 굿즈의 이용 조건은 전문에서 확인해 주세요.',
      'Guests aged 19 or older can join at the club. Respect other people’s rights and privacy in photo posts, Open Chat and direct messages. You can block or report problems. Read the full text for the rewards and merchandise terms.',
      '満19歳以上のお客様が店内で登録できます。写真投稿、オープンチャット、個別メッセージで、他の人の権利とプライバシーを守ってください。問題があればブロックや通報ができます。特典とグッズの条件は全文をご確認ください。',
      '年满 19 周岁的客人可到店注册。发布照片、使用公开聊天室或发送私信时，请尊重他人的权利与隐私。遇到问题可以屏蔽或举报。奖励和周边商品的条件请阅读全文。'
    ],
    privacyTitle: ['개인정보 수집·이용', 'Use of personal information'],
    policyPending: ['확인이 필요한 항목이 {count}개 남아 있어요.', '{count} items are still under review.'],
    policyAnnouncement: ['공지일 · {date}', 'Notice date · {date}'],
    policyEffective: ['시행일 · {date}', 'Effective date · {date}'],
    privacyBody: [
      '가입·계정 관리에는 닉네임, 번호 확인값과 뒤 네 자리, 비밀번호 확인값을 써요. 글·대화·메시지·보상·굿즈 정보는 해당 기능을 쓸 때 처리합니다. 선택한 층은 매장 층 정보이며 GPS 위치는 수집하지 않아요. 번역을 누르면 선택한 글과 대상 언어를 Cloudflare Workers AI에 보내요. 보관기간과 탈퇴 안내는 전문을 확인해 주세요.',
      'We use your nickname, a phone verifier and its last four digits, and a password verifier to manage your account. We handle posts, chats, messages, rewards and merchandise data when you use those features. The selected floor is inside the club. These features do not collect GPS location. When you request a translation, we send the selected text and language to Cloudflare Workers AI. Read the full notice for retention and deletion details.',
      'アカウント管理にはニックネーム、電話番号の照合値と下4桁、パスワードの検証値を使います。投稿、チャット、メッセージ、特典、グッズの情報は各機能の利用時に処理します。選択するフロアは店内の階を示し、GPS位置情報は収集しません。翻訳を依頼すると、選んだ文章と対象言語を Cloudflare Workers AI に送ります。保存期間と退会の詳細は全文をご確認ください。',
      '账号管理会使用昵称、号码验证值及末四位和密码验证值。在使用帖子、聊天、私信、奖励或周边功能时，我们会处理对应信息。所选楼层指店内楼层，这些功能不收集 GPS 位置。请求翻译时，所选文字和目标语言会发送给 Cloudflare Workers AI。保存期限和注销详情请阅读全文。'
    ],
    'error.qr': ['가입·비밀번호 변경 QR이 잘못되었거나 시간이 지났어요. 매장에서 새 QR을 받아 주세요.', 'This QR is invalid or expired. Ask staff for a new QR.'],
    'error.nick': [
      '한글(가~힣), 영문, 숫자, 점(.), 밑줄(_)로 2~12자를 써 주세요. 일부 단어는 쓸 수 없어요.',
      'Use 2–12 Hangul syllables, English letters, digits, periods (.) or underscores (_). Some words are unavailable.'
    ],
    'error.nickAllowed': [
      '허용 문자({chars})로 {min}~{max}자를 써 주세요. 일부 단어는 쓸 수 없어요.',
      'Use {min}–{max} characters from the allowed set ({chars}). Some words are unavailable.'
    ],
    'error.nick_taken': ['이미 쓰는 닉네임이에요.', 'That nickname is taken.'],
    'error.nick_staff': ['직원으로 보일 수 있는 닉네임은 쓸 수 없어요.', 'Nicknames that look like GROOVE staff can’t be used.'],
    'error.phone': ['휴대폰 번호를 확인해 주세요.', 'Check your phone number.'],
    'error.phone_taken': ['이미 가입한 번호예요. 로그인해 주세요.', 'This number is registered. Please log in.'],
    'error.pw': ['비밀번호를 확인해 주세요. 새 비밀번호는 8자 이상이어야 해요.', 'Check your password. New passwords need at least 8 characters.'],
    'error.agree': ['필수 항목에 모두 동의해 주세요.', 'Check all required boxes.'],
    'error.bad': ['휴대폰 번호나 비밀번호를 확인해 주세요.', 'Check your phone number or password.'],
    'error.badLeft': ['번호나 비밀번호를 확인해 주세요. 남은 시도: {left}번', 'Check your number or password. Attempts left: {left}.'],
    'error.locked': ['로그인 시도가 너무 많아요. 10분 뒤 다시 시도해 주세요.', 'Too many attempts. Try again in 10 minutes.'],
    'error.staff_bad': ['이름이나 비밀번호를 확인해 주세요 (직원 앱과 같아요).', 'Check your staff name or password.'],
    'error.staff_denied': ['아직 승인되지 않은 직원 계정이에요.', 'This staff account is not approved yet.'],
    'error.ticket': ['시간이 지났어요. 직원 계정으로 다시 로그인해 주세요.', 'This took too long. Log in with your staff account again.'],
    'error.code': ['체크인 QR이 잘못되었거나 시간이 지났어요. 입구에서 새 QR을 찍어 주세요.', 'This check-in QR is invalid or expired. Scan a new code at the entrance.'],
    'error.dup': ['오늘은 이미 체크인했어요.', 'You’ve already checked in today.'],
    'error.auth': ['다시 로그인해 주세요.', 'Please log in again.'],
    'error.busy': ['잠시 뒤 다시 시도해 주세요.', 'Wait a moment and try again.'],
    'error.network': ['연결을 확인하고 다시 시도해 주세요.', 'Check your connection and try again.'],
    'error.suspended': ['계정 이용이 잠시 정지됐어요.', 'Your account is temporarily suspended.'],
    'error.banned': ['계정 이용이 제한됐어요.', 'Your account is restricted.'],
    'error.photo': ['사진을 올릴 수 없어요. 다른 사진으로 다시 시도해 주세요.', 'Could not upload the photo. Try another image.'],
    'error.floor': ['층을 다시 골라 주세요.', 'Choose a valid floor.'],
    'error.bio': ['소개를 60자까지 써 주세요.', 'Keep your bio to 60 characters.'],
    'error.generic': ['지금은 처리할 수 없어요. 잠시 뒤 다시 시도해 주세요.', 'Could not complete this right now. Try again later.']
  };
  L.i18n(Object.fromEntries(['ko', 'en', 'ja', 'zh'].map((lang, i) =>
    [lang, Object.fromEntries(Object.entries(copy).filter(([, variants]) => variants[i])
      .map(([key, variants]) => ['auth.' + key, variants[i]]))]
  )));
  L.promoConsentVersion = promoConsentVersion;
  const t = (key, vars) => L.esc(L.t('auth.' + key, vars));
  const nickCharacters = {
    hangul: ['한글(가~힣)', 'Hangul syllables', 'ハングルの音節（가〜힣）', '韩文音节（가～힣）'],
    latin_ascii: ['영문', 'English letters', '半角英字', '半角英文字母'],
    digits_ascii: ['숫자', 'digits', '半角数字', '半角数字'],
    dot: ['점(.)', 'periods (.)', 'ピリオド（.）', '点（.）'],
    underscore: ['밑줄(_)', 'underscores (_)', 'アンダースコア（_）', '下划线（_）']
  };
  const localeIndex = () => Math.max(0, policyLocales.indexOf(L.lang));

  const errorText = (result) => {
    if (result.error === 'preview') return L.t('core.previewReadOnly');
    if (result.error === 'bad' && Number.isInteger(result.left)) {
      return L.t('auth.error.badLeft', { left: result.left });
    }
    if (result.error === 'nick') {
      const { allowed, min, max } = result.nickRules || {};
      if (Number.isSafeInteger(min) && min > 0 && Number.isSafeInteger(max) && max >= min &&
          Array.isArray(allowed) && allowed.length > 0 && allowed.length <= Object.keys(nickCharacters).length &&
          allowed.every(key => typeof key === 'string' && Object.hasOwn(nickCharacters, key))) {
        const chars = [...new Set(allowed)].map(key => nickCharacters[key][localeIndex()]).join(', ');
        return L.t('auth.error.nickAllowed', { chars, min, max });
      }
    }
    const key = 'auth.error.' + result.error;
    return Object.hasOwn(copy, 'error.' + result.error) ? L.t(key) : L.t('auth.error.generic');
  };
  L.errorText = errorText;

  function input(name, type, autocomplete, hint = '') {
    const min = name === 'pw' && autocomplete === 'new-password' ? ' minlength="8"' : '';
    return '<label class="shell-field">' + t(name) + hint +
      '<input name="' + name + '" type="' + type + '" autocomplete="' + autocomplete + '" required' + min + '></label>';
  }

  const policyLink = ['전문 보기 (새 탭)', 'Read the full text (new tab)', '全文を読む（新しいタブ）', '阅读全文（新标签页）'];
  const socialPolicy = {
    terms: {
      follow2: [
        '비공개 계정을 팔로우하려면 요청을 보내고 승인을 받아야 해요.',
        'Following a private account requires an approved request.',
        '非公開アカウントをフォローするには、リクエストの承認が必要です。',
        '关注私密账号需要发送请求并获得同意。'
      ],
      share: [
        '외부 링크는 공개 계정의 공개 글에만 제공해요. 비공개 글을 메시지로 전달해도 승인된 팔로워만 열 수 있어요.',
        'Only public posts from public accounts have external links. Only followers approved by the author can open a private post sent in a direct message.',
        '外部リンクは公開アカウントの公開投稿に限ります。個別メッセージで送られた非公開投稿も、投稿者が承認したフォロワーだけが開けます。',
        '只有公开账号的公开帖子提供外部链接。私密帖子即使通过私信转发，也只有作者批准的关注者可以打开。'
      ]
    },
    privacy: {
      profile2: [
        '새 계정은 공개로 시작하고 프로필 편집에서 비공개로 바꿀 수 있어요. 게시물 태그는 태그된 회원이 승인한 뒤 그 회원의 프로필에 표시돼요.',
        'New accounts start public and can switch to private in Edit profile. Tags appear on the tagged member’s profile after they approve them.',
        '新規アカウントは公開で始まり、プロフィール編集で非公開に変更できます。タグは、タグ付けされた会員が承認するとプロフィールに表示されます。',
        '新账号默认为公开，可在编辑个人主页时改为私密。标记经被标记会员同意后才会显示在其个人主页上。'
      ],
      follow2: [
        '팔로워·팔로잉 목록은 로그인한 회원에게 보이며, 비공개 계정의 목록은 본인과 승인된 팔로워만 볼 수 있어요.',
        'Signed-in members can see follower and following lists. Only the owner and approved followers can see a private account’s lists.',
        'フォロワーとフォロー中の一覧はログインした会員に表示され、非公開アカウントの一覧は本人と承認されたフォロワーだけが閲覧できます。',
        '已登录的会员可查看粉丝和关注列表；私密账号的列表仅账号本人及获准关注者可见。'
      ],
      share: [
        '저장한 글은 본인만 볼 수 있어요.',
        'Only you can see your saved posts.',
        '保存した投稿は本人だけが閲覧できます。',
        '收藏列表仅本人可见。'
      ]
    }
  };
  const consentDetails = [
    '동의하기 전에 사진 글·오픈 대화방·메시지·보상·굿즈·번역의 이용과 개인정보 안내를 확인해 주세요.',
    'Before agreeing, review how photo posts, Open Chat, messages, rewards, merchandise and translation work and how we handle your data.',
    '同意の前に、写真投稿、オープンチャット、メッセージ、特典、グッズ、翻訳の利用と個人情報の案内をご確認ください。',
    '请先阅读照片帖子、公开聊天室、私信、奖励、周边及翻译的使用规则和个人信息说明，再选择是否同意。'
  ];
  function policyDates(lang) {
    const announced = t('policyAnnouncement', { date: policyReview.announcementText(lang) });
    const effective = decisionText('effectiveDate', lang);
    const status = effective ? t('policyEffective', { date: effective }) :
      t('policyPending', { count: policyReview.pending });
    return '<p class="muted">' + announced + '<br>' + status + '</p>';
  }

  function policy(key, isOpen = feature => L.open(feature)) {
    const locale = localeIndex();
    const lang = policyLocales[locale];
    const path = '/lounge/policy.html#' + lang + '-' + key;
    const items = Object.entries(socialPolicy[key]).filter(([feature]) => isOpen(feature))
      .map(([, lines]) => '<li>' + L.esc(lines[locale]) + '</li>').join('');
    const signup = isOpen('l26_open_signup') ? '<p>' + signupText(
      key === 'terms' ? '셀프 가입은 임시 계정으로 시작하며 경호팀의 실제 신분증 확인과 입장 인증 이후 기능이 열려요.' :
        '문자 인증과 생년월일의 처리 목적, 발송 제한 기록과 수탁사 고지는 아래 전문에서 확인할 수 있어요.',
      key === 'terms' ? 'Self-signup starts with a limited account. A door guard checks your ID and verifies entry to unlock features.' :
        'The full notice explains SMS verification, how we use your date of birth, rate-limit records, and processors.') + '</p>' : '';
    const kakao = '<p>' + (key === 'terms' ? signupText(
      '카카오 가입은 19세 이상(올해 19세가 되는 분 포함)만 할 수 있어요. 경호팀의 신분증 확인과 입장 인증 후 커뮤니티 기능이 열려요.',
      'Kakao signup requires a difference of at least 19 between the current year in Korea and your birth year. Community features unlock after a door guard checks your ID and verifies entry.',
      'Kakao登録には、韓国時間の今年から出生年を引いた数が19以上であることが必要です。身分証の確認と入場認証後にコミュニティを利用できます。',
      '通过 Kakao 注册时，按韩国时间计算的当年年份减去出生年份须达到 19。入口查验证件并完成入场验证后，才可使用社区功能。') : signupText(
      '카카오 가입에 필요한 출생연도와 선택 항목인 닉네임·양력 생일의 사용, 계정 연결 해제 및 탈퇴 방법은 아래 전문에서 확인할 수 있어요.',
      'The full policy explains how we use your birth year and optional nickname and solar birthday, and how to disconnect or delete your account.',
      '出生年と任意のニックネーム・新暦の誕生日の利用、連携解除や退会については、下の全文をご覧ください。',
      '完整政策说明如何处理出生年份及可选提供的昵称和公历生日，以及如何解除连接或注销账号。')) + '</p>';
    return '<h2>' + t(key + 'Title') + '</h2><p>' + L.esc(copy[key + 'Body'][locale]) + '</p>' + signup + kakao + (items ? '<ul>' + items + '</ul>' : '') + policyDates(lang) +
      '<a class="shell-link" style="display:inline-flex;align-items:center;min-height:44px" href="' + path + '" target="_blank" rel="noopener noreferrer">' +
      L.esc(policyLink[locale]) + '</a>';
  }

  function consent(selfSignup = false) {
    const fields = ['age19', 'terms', 'privacy', 'ads', 'night'];
    const notice = selfSignup ? signupText(
      '셀프 가입 추가 고지 · 2026년 11월 28일 · 셀프 가입 공개 시 적용',
      'Self-signup notice · November 28, 2026 · Applies when self-signup opens',
      'セルフ登録のお知らせ · 2026年11月28日 · 公開時から適用',
      '自助注册补充公告 · 2026年11月28日 · 开放时生效') : policyDates(policyLocales[localeIndex()]);
    return '<fieldset class="shell-consent"><legend class="sr-only">' + t('agree') + '</legend>' +
      '<p class="muted">' + L.esc(consentDetails[localeIndex()]) + '</p>' +
      (selfSignup ? '<p class="muted">' + notice + '</p>' : notice) +
      '<label class="shell-choice"><input type="checkbox" name="all">' + t('all') + '</label>' +
      fields.map(name => '<div class="shell-consent-row"><label class="shell-choice"><input type="checkbox" name="' +
        name + '">' + t(name) + '</label>' +
        (name === 'terms' || name === 'privacy'
          ? '<button type="button" class="shell-link" data-policy="' + name + '" aria-label="' + t(name + 'Title') + '">' + t('view') + '</button>'
          : '') + '</div>').join('') + '<p class="muted">' + t('promoHelp') + '</p></fieldset>';
  }

  const home = () => L.open('l26_shell') ? 'l26_home' : 'me';
  // 로그인·가입 화면의 '← 둘러보기' (앱에는 주소창·뒤로 버튼이 없어서 화면 안에 출구를 둔다)
  const browseBack = () => '<a class="shell-link l26-auth-back" href="#/tonight">← ' +
    L.esc(signupText('둘러보기', 'Browse', '閲覧に戻る', '返回浏览')) + '</a>';
  const goHome = () => L.go(home());
  // 언어 고르기 — 직원 QR·링크로 가입 화면에 바로 온 손님도 여기서 바꿀 수 있게 (고르면 화면을 그 언어로 다시 그림)
  const LANGS = { ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文' };
  const langPicker = () => '<label class="l26-auth-lang"><span class="sr-only">Language</span><select data-auth-lang>' +
    Object.entries(LANGS).map(([code, name]) => '<option value="' + code + '"' + (L.lang === code ? ' selected' : '') + '>' + name + '</option>').join('') +
    '</select></label>';
  document.addEventListener('change', event => {
    if (!event.target.matches?.('[data-auth-lang]')) return;
    L.setLang(event.target.value, true);
    L.route();
  });
  const hint = key => '<small class="muted">' + t(key) + '</small>';
  // 생년월일: 만 19세가 되는 날까지만 고를 수 있게 — 아이폰 날짜 휠이 오늘이 아니라 그 근처에서 시작한다 (서버 판정과 같은 기준, 한국 날짜)
  const birthField = () => {
    const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    return '<input type="date" name="birth_date" min="1900-01-01" max="' + (Number(today.slice(0, 4)) - 19) + today.slice(4) +
      '" autocomplete="bday" required>';
  };

  function activation(root) {
    const owner = L.me.id;
    const current = node => node.isConnected && L.me?.id === owner;
    const select = (name, label, options) => '<label class="shell-field">' + t(label) +
      '<select name="' + name + '"><option value="">' + t('none') + '</option>' + options + '</select></label>';
    root.innerHTML = '<section class="shell-auth"><h1 tabindex="-1">' + t('preferences') + '</h1><form class="shell-form">' +
      select('dj', 'favoriteDj', '') + select('floor', 'favoriteFloor', '<option>2F</option><option>3F</option>') +
      '<p class="shell-error" role="alert" hidden></p><div class="shell-actions"><button type="submit" class="btn btn-hot">' +
      t('continue') + '</button><button type="button" class="btn" data-skip>' + t('skip') + '</button></div></form></section>';
    root.querySelector('h1').focus();
    const form = root.querySelector('form');
    let djs = [];
    let previewDj;
    L.api('djs').then(result => {
      if (!current(root) || !Array.isArray(result.djs)) return;
      djs = result.djs;
      if (form.isConnected) {
        for (const { key, name } of djs) form.elements.dj.add(new Option(name, key));
      }
      previewDj?.();
    });

    function tryActivity({ floor, dj } = {}) {
      if (!L.open('l26_shell')) return goHome();
      const floors = floor ? [floor, floor === '2F' ? '3F' : '2F'] : ['2F', '3F'];
      const retryIds = new Map();
      root.innerHTML = '<section class="shell-auth"><h1 tabindex="-1">' + t('tryActivity') + '</h1>' +
        '<div class="shell-actions" data-dj><a class="btn" href="#/lineup">' + t('browseDjs') + '</a></div>' +
        (L.open('l26_floor') ? '<div class="shell-actions">' + floors.map(f => '<button type="button" class="btn" data-vote="' +
          f + '">' + t('voteFloor', { floor: f }) + '</button>').join('') + '</div>' : '') +
        '<p role="status" hidden></p><a class="shell-link" data-entry hidden href="#/l26_live">' + t('entryLink') + '</a>' +
        '<a class="btn" href="#/l26_home">' + L.esc(L.t('nav.l26_home')) + '</a></section>';
      const screen = root.firstElementChild;
      const status = screen.querySelector('[role=status]');
      const entry = screen.querySelector('[data-entry]');
      let busy = false;
      async function attempt(button, action, fields, success) {
        if (busy) return;
        busy = true;
        status.hidden = true;
        entry.hidden = true;
        button.disabled = true;
        const result = await L.api(action, fields);
        if (!current(screen)) return;
        button.disabled = false;
        busy = false;
        if (result.ok) {
          L.toast(L.t('auth.' + success));
          goHome();
          return;
        }
        const key = { entry_required: 'entryNeeded', voting_closed: 'voteClosed', closed: 'voteClosed', already_voted: 'voteDone' }[result.error];
        status.textContent = key ? L.t('auth.' + key) : errorText(result);
        status.hidden = false;
        entry.hidden = result.error !== 'entry_required' || !L.open('l26_entry');
      }
      previewDj = () => {
        const favorite = djs.find(item => item.key === dj) || djs[0];
        if (!current(screen) || !favorite) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-hot';
        button.textContent = L.t('auth.followDj', { name: favorite.name });
        button.onclick = () => attempt(button, 'l26_activation_follow', { key: favorite.key }, 'followDone');
        screen.querySelector('[data-dj]').replaceChildren(button);
      };
      previewDj();
      for (const button of screen.querySelectorAll('[data-vote]')) {
        button.onclick = () => {
          const selected = button.dataset.vote;
          if (!retryIds.has(selected)) retryIds.set(selected, crypto.randomUUID());
          return attempt(button, 'l26_floor_vote', { floor: selected, request_id: retryIds.get(selected) }, 'voteDone');
        };
      }
      screen.querySelector('h1').focus();
    }

    form.querySelector('[data-skip]').onclick = () => tryActivity();
    form.onsubmit = async event => {
      event.preventDefault();
      const fields = { dj: form.elements.dj.value, floor: form.elements.floor.value };
      if (!fields.dj && !fields.floor) return tryActivity();
      const button = form.querySelector('[type=submit]');
      const error = form.querySelector('[role=alert]');
      button.disabled = true;
      error.hidden = true;
      const result = await L.api('l26_activation_prefs', fields);
      if (!current(form)) return;
      button.disabled = false;
      if (result.ok) return tryActivity(fields);
      if (result.error === 'closed') return goHome();
      error.textContent = errorText(result);
      error.hidden = false;
    };
  }

  // 잠긴 회원(셀프·소셜 가입 후 인증 전)이 직원 가입 QR(#/join?q=) 이나 직원 가입 링크(#/signup?i=)를 열면
  // 새 가입 폼 대신 이 계정의 잠금을 푼다 (서버 l26_access_unlock {q} | {invite}).
  async function unlockScreen(root, body) {
    const label = signupText;
    const heading = label('계정 인증', 'Account verification', 'アカウント認証', '账号验证');
    root.innerHTML = '<section class="shell-auth"><header class="shell-brand">GROOVE</header><h1>' + heading +
      '</h1><p role="status">' + label('직원 QR을 확인하고 있어요…', 'Checking the staff QR…', 'スタッフQRを確認しています…', '正在确认员工二维码…') + '</p></section>';
    const result = await L.api('l26_access_unlock', body);
    if (!root.isConnected) return;
    const panel = root.firstElementChild;
    if (result.ok) {
      if (result.access) L.me = { ...L.me, access: result.access };
      panel.innerHTML = '<header class="shell-brand">GROOVE</header><h1>' + heading + '</h1><p>' +
        label('인증됐어요. 이제 글쓰기·HYPE·메시지 등 모든 기능을 쓸 수 있어요.', 'Verified. You can now post, send HYPE, message and use every feature.',
          '認証されました。投稿・HYPE・メッセージなどすべての機能が使えます。', '验证成功。现在可以发帖、HYPE、发消息并使用全部功能。') +
        '</p><a class="btn btn-hot" href="#/' + home() + '">' + label('라운지 열기', 'Open the Lounge', 'ラウンジを開く', '打开 Lounge') + '</a>';
      L.paintNav?.(home());
      return;
    }
    if (result.error === 'auth') return L.needLogin();
    const reason = result.error === 'qr' || result.error === 'code' || result.error === 'invite_invalid'
      ? label('QR이 만료됐거나 올바르지 않아요. 직원에게 새 QR을 요청해 주세요.', 'This QR is expired or invalid. Ask staff for a new one.',
        'QRの期限切れか無効です。スタッフに新しいQRを頼んでください。', '二维码已过期或无效。请向工作人员索取新的二维码。')
      : errorText(result);
    panel.innerHTML = '<header class="shell-brand">GROOVE</header><h1>' + heading + '</h1><p role="alert">' + L.esc(reason) +
      '</p><a class="btn" href="#/l26_access">' + L.esc(L.t('nav.me')) + '</a>';
  }

  function formScreen(action, params, root) {
    const joining = action === 'join';
    if (joining && L.me?.access?.locked && (params.q || params.r)) return unlockScreen(root, { q: params.q || params.r });
    const loggingIn = action === 'login';
    const title = joining ? 'join' : loggingIn ? 'login' : 'reset';
    const qr = params.q || params.r || '';
    // 이미 로그인된 상태(뒤로가기로 돌아온 경우 등): 폼을 다시 보여 주지 않고 내 화면으로
    // (잠긴 계정의 QR 잠금 풀기는 위에서 먼저 처리 — 이미 풀린 계정이 같은 QR을 다시 열어도 새 가입 폼을 보이지 않음)
    if (L.me) return L.go(L.me.access?.locked ? 'l26_access' : home(), { replace: true });
    root.innerHTML = '<section class="shell-auth"><header class="shell-brand">GROOVE</header>' + langPicker() + browseBack() + '<h1>' + t(title) + '</h1>' +
      (joining && qr ? '<p class="muted" data-inviter hidden></p>' : '') +
      (!loggingIn && !qr ? '<p role="alert">' + t('scan') + '</p>' +
        (joining ? (L.canScan?.() ? '<button type="button" class="btn btn-hot" data-scan-qr>' + L.esc(L.t('core.scan')) + '</button>' : '') +
          '<div class="l26-kakao-login" data-kakao-login-options></div>' +   // 소셜로 바로 가입
          '<a class="btn" data-self-signup href="#/signup" hidden>' + signupText('전화번호로 가입하기', 'Sign up with phone number', '電話番号で登録', '用手机号注册') + '</a>' +
          '<a class="shell-link" href="#/login">' + t('login') + '</a>' : '') + '</section>' :
        '<form class="shell-form">' +
        (joining ? input('nick', 'text', 'nickname', hint('nickHint')) : '') +
        input('phone', 'tel', loggingIn ? 'username' : 'tel', joining ? hint('phoneHint') : '') +
        input('pw', 'password', loggingIn ? 'current-password' : 'new-password', loggingIn ? '' : hint('pwHint')) +
        (joining ? consent() : '') +
        '<p class="shell-error" role="alert" hidden></p><button type="submit" class="btn btn-hot">' +
        t(joining ? 'start' : loggingIn ? 'login' : 'savePw') + '</button></form>' +
        (loggingIn ? '<div class="l26-kakao-login" data-kakao-login-options></div><a class="btn" data-self-signup href="#/signup" hidden>' + signupText('셀프 가입', 'Sign up', 'セルフ登録', '自助注册') + '</a><p class="muted">' + t('resetHelp') + '</p><a class="shell-link" href="#/staff-login">' + t('staffLogin') + '</a>' : '<a class="shell-link" href="#/login">' + t('login') + '</a>') +
        '</section>');
    const form = root.querySelector('form');
    if (!form) {
      // 직원 QR 없이 #/join 으로 온 경우: (앱) QR 스캔 · 셀프 가입이 열려 있으면 가입 버튼
      const scan = root.querySelector('[data-scan-qr]');
      if (scan) scan.onclick = () => L.scanQr();
      const social = root.querySelector('[data-kakao-login-options]');
      if (social) L.kakaoLogin?.(social, params);
      if (joining) L.api('l26_signup_status').then(result => {
        const link = root.querySelector('[data-self-signup]');
        if (link?.isConnected) link.hidden = result.enabled !== true || !!L.me;
      });
      return;
    }
    if (loggingIn) L.kakaoLogin?.(root.querySelector('[data-kakao-login-options]'), params);
    if (loggingIn) L.api('l26_signup_status').then(result => {
      const link = root.querySelector('[data-self-signup]');
      if (link?.isConnected) link.hidden = result.enabled !== true || !!L.me;
    });
    if (joining) {
      const byline = root.querySelector('[data-inviter]');
      L.api('join_inviter', { q: qr }).then(({ inviter }) => {
        if (!byline?.isConnected || !inviter) return;
        byline.innerHTML = t('invite').replace('{name}', () => L.whoTag(inviter));
        byline.hidden = false;
      });
      wireConsent(form);
    }
    form.onsubmit = async event => {
      event.preventDefault();
      const data = new FormData(form);
      const button = form.querySelector('[type=submit]');
      const error = form.querySelector('[role=alert]');
      const body = { phone: data.get('phone').trim(), pw: data.get('pw') };
      if (!loggingIn) { if (params.r) body.r = params.r; else body.q = qr; }   // 재설정 QR(r) 우선
      if (joining) {
        body.nick = data.get('nick').trim();
        body.lang = L.lang;
        body.consent_version = promoConsentVersion;
        for (const field of ['age19', 'terms', 'privacy', 'ads', 'night']) body[field] = data.has(field);
        if (!(body.age19 && body.terms && body.privacy)) {
          error.textContent = errorText({ error: 'agree' });
          error.hidden = false;
          return;
        }
      }
      error.hidden = true;
      button.disabled = true;
      const result = await L.api(action, body);
      button.disabled = false;
      if (!root.isConnected) return;
      if (!result.token || !result.me) {
        error.textContent = errorText(result);
        error.hidden = false;
        return;
      }
      L.setToken(result.token);
      L.me = result.me;
      if (result.me.lang) L.setLang(result.me.lang);
      if (result.me.access?.locked) return L.go('l26_access', { replace: true });
      if (joining && L.open('l26_shell')) { history.replaceState(history.state, '', '#/' + home()); return activation(root); }
      const next = loggingIn && /^#\/(?!login(?:[/?]|$))/.test(params.next || '') ? params.next : home();
      L.go(next, { replace: true });
      if (joining) window.addEventListener('hashchange', () => L.showInstall(true), { once: true });
    };
  }

  const signupText = (ko, en, ja = en, zh = en) => ({ ko, en, ja, zh }[L.lang] || en);
  let turnstileLoading;
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    return turnstileLoading ||= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = () => window.turnstile ? resolve(window.turnstile) : reject();
      script.onerror = reject;
      document.head.append(script);
    }).catch(error => { turnstileLoading = null; throw error; });
  }

  async function selfSignup(root, params) {
    const label = signupText;
    const heading = label('셀프 가입', 'Sign up', 'セルフ登録', '自助注册');
    const unavailable = label('지금은 셀프 가입을 이용할 수 없어요. 매장에서 직원 가입 QR을 요청해 주세요.',
      'Sign-up is unavailable. Ask staff for a guest sign-up QR at the club.', 'セルフ登録は現在ご利用いただけません。店内でスタッフに登録用QRをお尋ねください。', '自助注册暂未开放。请在店内向工作人员索取注册二维码。');
    const login = '<a class="shell-link" href="#/login">' + t('login') + '</a>';
    if (params.f) L.friendInvite(params.f);
    // 직원 가입 링크: 5분은 '링크를 연 시각' 기준 — 열자마자 서버에 알려 두면 그 뒤 30분 안에 가입을 마치면 됨 (대표 결정 2026-12-11)
    if (params.i && (!L.me || L.me.access?.locked)) L.api('l26_signup_invite_open', { invite: params.i }).catch(() => {});
    if (L.me?.access?.locked && params.i) return unlockScreen(root, { invite: params.i });
    if (L.me) {
      const next = L.me.access?.locked ? 'l26_access' : home();
      root.innerHTML = '<section class="shell-auth l26-signup"><h1>' + t('join') + '</h1><p>' +
        L.t('auth.signupSignedIn') + '</p><a class="btn" href="#/' + next + '">' + L.t('nav.me') + '</a></section>';
      return;
    }

    root.innerHTML = '<section class="shell-auth l26-signup">' + langPicker() + '<h1>' + heading +
      '</h1><p role="status">' + L.t('core.loading') + '</p>' + login + '</section>';
    const status = await L.api('l26_signup_status');
    if (!root.isConnected) return;
    const panel = root.firstElementChild;
    if (!status.enabled) {
      panel.querySelector('[role=status]').textContent = unavailable;
      return;
    }
    if (status.sms === false) return quickSignup(panel, status, params, heading, unavailable, login);
    panel.innerHTML = langPicker() + '<h1>' + heading + '</h1><p class="muted">' +
      label('휴대폰 인증 후 임시 계정으로 시작해요. 만 19세 이상 이용 가능하며, 경호팀이 신분증을 확인하고 입장을 인증하면 기능이 열려요.',
        'Verify your phone to create a limited account. You must be 19 or older. A door guard checks your ID and verifies entry to unlock features.', '携帯電話を認証して仮アカウントを作成します。満19歳以上が対象です。入口で警備担当者が身分証と入場を確認すると機能が開放されます。', '验证手机后可创建临时账号。仅限年满19岁的用户，入口安保核验证件并完成入场验证后即可解锁功能。') +
      '</p><form class="shell-form"><div class="l26-signup-phone">' +
      input('phone', 'tel', 'tel') +
      '<div class="l26-signup-captcha" data-captcha></div><button type="button" class="btn" data-send disabled>' +
      label('문자 인증번호 받기', 'Send verification code', '認証コードを送信', '获取验证码') + '</button><p class="muted" data-sms-status role="status"></p></div>' +
      '<fieldset class="l26-signup-details" hidden disabled><label class="shell-field">' +
      label('인증번호', 'Verification code', '認証コード', '验证码') +
      '<input name="code" autocomplete="one-time-code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required></label>' +
      input('nick', 'text', 'nickname', hint('nickHint')) + input('pw', 'password', 'new-password', hint('pwHint')) +
      '<label class="shell-field">' + label('생년월일', 'Date of birth', '生年月日', '出生日期') +
      birthField() + '</label>' + consent(true) +
      '<button type="submit" class="btn btn-hot">' + label('임시 계정 만들기', 'Create account', '仮アカウントを作成', '创建临时账号') + '</button></fieldset>' +
      '<p role="alert" class="shell-error" hidden></p><p data-recovery hidden>' + t('resetHelp') + '</p></form>' + login;
    void L.friendNote(panel);
    const form = panel.querySelector('form');
    const send = form.querySelector('[data-send]');
    const smsStatus = form.querySelector('[data-sms-status]');
    const details = form.querySelector('fieldset.l26-signup-details');
    const submit = details.querySelector('[type=submit]');
    const alert = form.querySelector('[role=alert]');
    const phone = form.elements.phone;
    const messages = {
      signup_unavailable: unavailable,
      captcha: label('보안 확인을 다시 완료해 주세요.', 'Complete the security check again.'),
      age: label('올바른 생년월일을 입력해 주세요. 만 19세 이상만 가입할 수 있어요.', 'Check your date of birth. You must be 19 or older.'),
      otp: label('인증번호를 확인해 주세요. 만료되었거나 5회 틀렸다면 새 번호를 요청하세요.', 'Check the code. Request a new one if it expired or after five incorrect attempts.'),
      otp_resend: label('문자 발송 후 60초가 지나면 다시 요청할 수 있어요.', 'Wait 60 seconds before requesting another code.'),
      otp_limit: label('오늘 보낼 수 있는 인증 문자를 모두 사용했어요. 내일 다시 시도해 주세요.', 'You have reached the SMS limit. Try again tomorrow.'),
      sms: label('문자를 보내지 못했어요. 잠시 후 다시 시도해 주세요.', 'The SMS could not be sent. Try again shortly.'),
      invite_invalid: label('직원 초대 링크가 유효하지 않아요. 새 링크를 요청하거나 로그인 화면에서 가입해 주세요.', 'The staff invitation is invalid. Ask for a new link or start from the login screen.')
    };
    let widget, captcha = '', challenge, timer, waiting = false, resendAt = 0;
    const recovery = form.querySelector('[data-recovery]');
    function showError(result) {
      alert.textContent = messages[result.error] || errorText(result);
      alert.hidden = false;
      recovery.hidden = result.error !== 'phone_taken';
    }
    function updateSend() {
      if (!panel.isConnected) { clearInterval(timer); return; }
      const seconds = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
      send.disabled = waiting || !captcha || seconds > 0;
      send.textContent = seconds ? label('다시 받기', 'Resend', '再送信', '重新发送') + ' (' + seconds + ')' :
        challenge ? label('문자 다시 받기', 'Resend code', 'コードを再送信', '重新获取验证码') : label('문자 인증번호 받기', 'Send verification code', '認証コードを送信', '获取验证码');
    }
    wireConsent(form);
    phone.oninput = () => {
      challenge = null;
      details.hidden = details.disabled = true;
      form.elements.code.value = '';
      smsStatus.textContent = '';
    };
    let turnstile;
    try {
      turnstile = await loadTurnstile();
      if (!panel.isConnected) return;
      widget = turnstile.render(form.querySelector('[data-captcha]'), {
        sitekey: status.captcha_site_key,
        action: 'l26_signup',
        size: 'flexible',
        callback: token => { captcha = token; updateSend(); },
        'expired-callback': () => { captcha = ''; updateSend(); },
        'error-callback': () => { captcha = ''; updateSend(); showError({ error: 'captcha' }); }
      });
    } catch {
      showError({ error: 'captcha' });
    }
    const observer = new MutationObserver(() => {
      if (panel.isConnected) return;
      observer.disconnect();
      clearInterval(timer);
      if (widget !== undefined) turnstile.remove(widget);
    });
    observer.observe(root.parentElement, { childList: true });
    send.onclick = async () => {
      if (waiting || !captcha || !phone.reportValidity()) return;
      alert.hidden = recovery.hidden = true;
      waiting = true;
      phone.readOnly = true;
      updateSend();
      const result = await L.api('l26_signup_otp', { phone: phone.value, captcha });
      waiting = false;
      captcha = '';
      phone.readOnly = false;
      if (!panel.isConnected) return;
      turnstile.reset(widget);
      if (result.challenge) {
        challenge = result.challenge;
        resendAt = result.resend_at;
        details.hidden = details.disabled = false;
        form.elements.code.value = '';
        smsStatus.textContent = label('인증번호를 보냈어요. 5분 안에 입력해 주세요.', 'Code sent. Enter it within five minutes.', '認証コードを送信しました。5分以内に入力してください。', '验证码已发送，请在5分钟内输入。');
        form.elements.code.focus();
        clearInterval(timer);
        timer = setInterval(() => {
          updateSend();
          if (Date.now() >= resendAt) clearInterval(timer);
        }, 1000);
      } else showError(result);
      updateSend();
    };
    form.onsubmit = async event => {
      event.preventDefault();
      if (!challenge) return;
      const data = new FormData(form);
      const body = { challenge, lang: L.lang, terms_version: status.terms_version, consent_version: status.promo_version };
      if (params.i !== undefined) body.invite = params.i;
      else if (L.friendInvite()) body.friend = L.friendInvite();
      for (const field of ['phone', 'code', 'nick', 'pw', 'birth_date']) body[field] = data.get(field);
      for (const field of ['age19', 'terms', 'privacy', 'ads', 'night']) body[field] = data.has(field);
      if (!body.age19 || !body.terms || !body.privacy) return showError({ error: 'agree' });
      submit.disabled = true;
      send.disabled = true;
      waiting = true;
      phone.readOnly = true;
      alert.hidden = recovery.hidden = true;
      const result = await L.api('l26_signup_complete', body);
      if (!panel.isConnected) return;
      submit.disabled = false;
      waiting = false;
      phone.readOnly = false;
      updateSend();
      if (!result.token || !result.me) return showError(result);
      L.friendInviteDone();
      L.setToken(result.token);
      L.me = result.me;
      if (result.me.lang) L.setLang(result.me.lang);
      L.go('l26_access', { replace: true });
    };
  }

  // 문자 인증 없이 가입 (서버 l26_signup_status 가 sms:false 를 줄 때, 대표 결정 2026-12-03)
  // 전화번호 + 닉네임 + 비밀번호 + 생년월일(만 19세) + 약관 → 잠긴 계정으로 시작, 매장에서 직원 QR로 인증하면 열림.
  async function quickSignup(panel, status, params, heading, unavailable, login) {
    const label = signupText;
    panel.innerHTML = langPicker() + browseBack() + '<h1>' + heading + '</h1><p class="muted">' +
      label('전화번호로 가입하면 바로 둘러볼 수 있어요. 만 19세 이상 이용 가능하며, 매장에서 직원 QR로 인증하면 글쓰기·HYPE 등 모든 기능이 열려요.',
        'Sign up with your phone number to start browsing. You must be 19 or older. Verify with a staff QR at the club to unlock posting, HYPE and more.',
        '電話番号で登録するとすぐに閲覧できます。満19歳以上が対象です。店内でスタッフのQR認証を受けると投稿やHYPEなどすべての機能が使えます。',
        '用手机号注册即可浏览。仅限年满19岁的用户。在店内通过工作人员二维码验证后，可使用发帖、HYPE 等全部功能。') +
      '</p><div class="l26-kakao-login" data-kakao-login-options></div>' +   // 소셜(카카오·네이버·애플)로 바로 가입
      '<p class="muted" data-social-or hidden>' + label('또는 전화번호로 가입', 'Or sign up with your phone number', 'または電話番号で登録', '或使用手机号注册') + '</p>' +
      '<form class="shell-form">' + input('phone', 'tel', 'tel') + input('nick', 'text', 'nickname', hint('nickHint')) + input('pw', 'password', 'new-password', hint('pwHint')) +
      '<label class="shell-field">' + label('생년월일', 'Date of birth', '生年月日', '出生日期') +
      birthField() + '</label>' + consent(true) +
      (status.captcha_site_key ? '<div class="l26-signup-captcha" data-captcha></div>' : '') +
      '<button type="submit" class="btn btn-hot">' + label('가입하기', 'Sign up', '登録する', '注册') + '</button>' +
      '<p role="alert" class="shell-error" hidden></p><p data-recovery hidden>' + t('resetHelp') + '</p></form>' + login;
    void L.friendNote(panel);
    const social = panel.querySelector('[data-kakao-login-options]');
    Promise.resolve(L.kakaoLogin?.(social, params)).then(() => {
      const or = panel.querySelector('[data-social-or]');
      if (or?.isConnected) or.hidden = !social.querySelector('button');
    }).catch(() => {});
    const form = panel.querySelector('form');
    const submit = form.querySelector('[type=submit]');
    const alert = form.querySelector('[role=alert]');
    const recovery = form.querySelector('[data-recovery]');
    const messages = {
      signup_unavailable: unavailable,
      captcha: label('보안 확인을 다시 완료해 주세요.', 'Complete the security check again.'),
      age: label('올바른 생년월일을 입력해 주세요. 만 19세 이상만 가입할 수 있어요.', 'Check your date of birth. You must be 19 or older.'),
      invite_invalid: label('직원 초대 링크가 유효하지 않아요. 새 링크를 요청하거나 로그인 화면에서 가입해 주세요.', 'The staff invitation is invalid. Ask for a new link or start from the login screen.')
    };
    function showError(result) {
      alert.textContent = messages[result.error] || errorText(result);
      alert.hidden = false;
      recovery.hidden = result.error !== 'phone_taken';
    }
    wireConsent(form);
    let turnstile, widget, captcha = '';
    if (status.captcha_site_key) {
      try {
        turnstile = await loadTurnstile();
        if (!panel.isConnected) return;
        widget = turnstile.render(form.querySelector('[data-captcha]'), {
          sitekey: status.captcha_site_key, action: 'l26_signup', size: 'flexible',
          callback: token => { captcha = token; },
          'expired-callback': () => { captcha = ''; },
          'error-callback': () => { captcha = ''; showError({ error: 'captcha' }); }
        });
        const observer = new MutationObserver(() => {
          if (panel.isConnected) return;
          observer.disconnect();
          turnstile.remove(widget);
        });
        observer.observe(panel.parentElement, { childList: true });
      } catch {
        showError({ error: 'captcha' });
      }
    }
    form.onsubmit = async event => {
      event.preventDefault();
      const data = new FormData(form);
      const body = { lang: L.lang, terms_version: status.terms_version, consent_version: status.promo_version };
      if (params.i !== undefined) body.invite = params.i;
      else if (L.friendInvite()) body.friend = L.friendInvite();
      for (const field of ['phone', 'nick', 'pw', 'birth_date']) body[field] = data.get(field);
      for (const field of ['age19', 'terms', 'privacy', 'ads', 'night']) body[field] = data.has(field);
      if (!body.age19 || !body.terms || !body.privacy) return showError({ error: 'agree' });
      if (status.captcha_site_key) {
        if (!captcha) return showError({ error: 'captcha' });
        body.captcha = captcha;
      }
      submit.disabled = true;
      alert.hidden = recovery.hidden = true;
      const result = await L.api('l26_signup_complete', body);
      if (!panel.isConnected) return;
      submit.disabled = false;
      if (widget !== undefined) { captcha = ''; turnstile.reset(widget); }
      if (!result.token || !result.me) return showError(result);
      L.friendInviteDone();
      L.setToken(result.token);
      L.me = result.me;
      if (result.me.lang) L.setLang(result.me.lang);
      L.go(result.me.access?.locked ? 'l26_access' : home(), { replace: true });
    };
  }

  L.i18n({
    ko: { 'auth.signupSignedIn': '이미 로그인했어요.' },
    en: { 'auth.signupSignedIn': 'You’re already signed in.' },
    ja: { 'auth.signupSignedIn': 'ログイン済みです。' },
    zh: { 'auth.signupSignedIn': '你已登录。' }
  });
  L.screen('signup', { title: 'auth.join', render: selfSignup });

  const tClose = () => L.esc(L.t('core.close'));
  L.screen('join', { title: 'auth.join', render: (root, params) => formScreen('join', params, root) });
  L.screen('login', { title: 'auth.login', render: (root, params) => formScreen('login', params, root) });
  L.screen('reset', { title: 'auth.reset', render: (root, params) => formScreen('reset_pw', params, root) });
  for (const key of ['terms', 'privacy']) {
    L.screen(key, { title: 'auth.' + key + 'Title', async render(root) {
      const initial = policy(key);
      root.innerHTML = initial;
      const { open } = await L.api('config');
      if (!root.isConnected || !open) return;
      const updated = policy(key, feature => open[feature] === true);
      if (updated !== initial) root.innerHTML = updated;
    } });
  }

  // 직원 계정으로 로그인 (2026-11-20): 직원 앱 이름·비밀번호 → 처음이면 닉네임·동의
  function wireConsent(form) {
    const { all } = form.elements;
    const boxes = ['age19', 'terms', 'privacy'].map(name => form.elements[name]);
    all.onchange = () => boxes.forEach(box => { box.checked = all.checked; });
    for (const box of boxes) box.onchange = () => { all.checked = boxes.every(item => item.checked); all.indeterminate = !all.checked && boxes.some(item => item.checked); };
    for (const button of form.querySelectorAll('[data-policy]')) {
      button.onclick = () => { const panel = L.sheet(policy(button.dataset.policy) + '<button type="button" class="btn">' + tClose() + '</button>'); panel.querySelector('button').onclick = L.closeSheet; };
    }
  }
  async function signedIn(result, params) {
    L.setToken(result.token);
    L.me = result.me;
    if (result.me.lang) L.setLang(result.me.lang);
    await L.refreshConfig?.();
    L.go(/^#\/(?!login|staff-login)/.test(params.next || '') ? params.next : home(), { replace: true });
  }
  function staffScreen(root, params) {
    if (L.me) return L.go(home(), { replace: true });
    root.innerHTML = '<section class="shell-auth"><header class="shell-brand">GROOVE</header><h1>' + t('staffLogin') + '</h1>' +
      '<p class="muted">' + t('staffHelp') + '</p><form class="shell-form">' +
      '<label class="shell-field">' + t('staffId') + '<input name="id" type="text" autocomplete="username" required maxlength="20"></label>' +
      input('pw', 'password', 'current-password') +
      '<p class="shell-error" role="alert" hidden></p><button type="submit" class="btn btn-hot">' + t('login') + '</button></form>' +
      '<a class="shell-link" href="#/login">' + t('login') + '</a></section>';
    const form = root.querySelector('form');
    const error = form.querySelector('[role=alert]');
    form.onsubmit = async event => {
      event.preventDefault();
      const data = new FormData(form), button = form.querySelector('[type=submit]');
      error.hidden = true; button.disabled = true;
      const result = await L.api('staff_login', { id: data.get('id').trim(), pw: data.get('pw') });
      button.disabled = false;
      if (!root.isConnected) return;
      if (result.token && result.me) return signedIn(result, params);
      if (result.need === 'profile' && result.ticket) return profileStep(root, params, result.ticket);
      error.textContent = errorText(result); error.hidden = false;
    };
  }
  function profileStep(root, params, ticket) {
    root.innerHTML = '<section class="shell-auth"><header class="shell-brand">GROOVE</header><h1>' + t('staffProfile') + '</h1>' +
      '<p class="muted">' + t('staffProfileHint') + '</p><form class="shell-form">' +
      input('nick', 'text', 'nickname', '<small class="muted">' + t('nickHint') + '</small>') + consent() +
      '<p class="shell-error" role="alert" hidden></p><button type="submit" class="btn btn-hot">' + t('staffStart') + '</button></form></section>';
    const form = root.querySelector('form');
    const error = form.querySelector('[role=alert]');
    wireConsent(form);
    form.onsubmit = async event => {
      event.preventDefault();
      const data = new FormData(form), button = form.querySelector('[type=submit]');
      const body = { ticket, nick: data.get('nick').trim(), lang: L.lang, consent_version: promoConsentVersion };
      for (const field of ['age19', 'terms', 'privacy', 'ads', 'night']) body[field] = data.has(field);
      if (!(body.age19 && body.terms && body.privacy)) { error.textContent = errorText({ error: 'agree' }); error.hidden = false; return; }
      error.hidden = true; button.disabled = true;
      const result = await L.api('staff_join', body);
      button.disabled = false;
      if (!root.isConnected) return;
      if (result.token && result.me) return signedIn(result, params);
      if (result.error === 'ticket') return staffScreen(root, params);
      error.textContent = errorText(result); error.hidden = false;
    };
  }
  L.screen('staff-login', { title: 'auth.staffLogin', render: (root, params) => staffScreen(root, params) });

  L.screen('checkin', {
    title: 'auth.checkin',
    async render(root, { c }) {
      root.innerHTML = '<h1>' + t('checkin') + '</h1><p role="status">' + t('pending') + '</p>';
      if (!c) {
        root.querySelector('[role=status]').textContent = errorText({ error: 'code' });
        return;
      }
      if (!L.me) {
        root.innerHTML = '<h1>' + t('checkin') + '</h1><button class="btn btn-hot">' + t('login') + '</button>';
        root.querySelector('button').onclick = L.needLogin;
        L.needLogin();
        return;
      }
      const result = await L.api('checkin', { c });
      if (!root.isConnected) return;
      if (result.error) {
        root.querySelector('[role=status]').textContent = errorText(result);
        if (result.error === 'auth') L.needLogin();
        if (['network', 'busy', 'auth'].includes(result.error)) {
          const retry = document.createElement('button');
          retry.className = 'btn';
          retry.textContent = L.t('auth.retry');
          retry.onclick = L.route;
          root.append(retry);
        }
        return;
      }
      const badges = Array.isArray(result.badges) ? result.badges : [];
      root.innerHTML = '<section class="shell-card"><h1>' + t('checked') + '</h1><p class="shell-score">' + t('stamp') +
        '</p><p>' + t('points', { gained: result.gained ?? 0, points: result.points ?? 0 }) + '</p>' +
        (badges.length ? '<h2>' + t('badges') + '</h2><ul>' +
          badges.map(badge => '<li>' + L.esc(badge.label || badge.key || badge) + '</li>').join('') + '</ul>' : '') +
        '<a href="#/me" class="btn btn-hot">' + L.esc(L.t('nav.me')) + '</a></section>';
      await L.refreshMe();
    }
  });
})(window.Lounge);
