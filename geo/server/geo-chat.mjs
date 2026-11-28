// AI 노출 코치 — 채팅 서버 핸들러 (Claude API)
// groove-staff-api(Cloudflare Worker 등 fetch 핸들러)에 그대로 붙인다:
//   import { handleGeoChat } from './geo-chat.mjs';
//   if (url.pathname === '/geo/chat') return handleGeoChat(request, env);
// 필요한 비밀값: env.ANTHROPIC_API_KEY (DM 봇과 같은 키를 써도 됨)
// 앱 설정: 사이트의 geo/config.json 의 "chat_api" 에 이 엔드포인트 주소를 넣으면 앱의 AI 코치가 켜진다.

const SITE = 'https://xn--2i0bl1s25d.site';
const ORIGINS = [SITE, 'https://groovenspot.github.io'];
const MODEL = 'claude-sonnet-5-5';
const PW = /(비번|비밀번호|패스워드|password|passwd|인증번호|otp)\s*[:=은는이가]?\s*\S{4,}/i;

const cors = (origin) => ({
  'access-control-allow-origin': ORIGINS.includes(origin) ? origin : SITE,
  'access-control-allow-methods': 'POST, OPTIONS',
  'access-control-allow-headers': 'content-type',
  'content-type': 'application/json; charset=utf-8',
});

function system(shop, progress, current) {
  const cur = shop.missions.find((m) => m.id === current);
  const prog = shop.missions.map((m) => {
    const p = progress.find((x) => x.id === m.id) || {};
    return `- ${m.title}: ${p.done ? '완료' : `진행 중 (체크한 단계: ${(p.steps || []).map((v, i) => (v ? i + 1 : null)).filter(Boolean).join(', ') || '없음'})`}`;
  }).join('\n');
  return `너는 'AI 노출 코치'다. 자영업 사장님(40~60대, 폰 사용)이 구글 비즈니스 프로필·네이버 스마트플레이스·캐치테이블·카카오맵을 직접 정비하도록 한 단계씩 돕는다. 목표는 ChatGPT·구글 AI·네이버가 이 가게를 정확히 알고 추천하게 만드는 것.

규칙:
- 한국어 존댓말, 짧게(3~6문장). 한 번에 한 단계만 안내하고, 끝나면 "다 되면 앱에서 체크해 주세요"로 마무리.
- 사장님이 보낸 화면 캡처가 있으면 화면에 보이는 버튼 이름과 위치(위/아래/오른쪽 위 등)를 그대로 말해 준다. 화면에 없는 메뉴를 지어내지 않는다. 모르면 모른다고 하고 캡처를 더 요청한다.
- 비밀번호·인증번호·카드번호는 절대 묻거나 받지 않는다. 사장님이 보내려 하면 "여기에 쓰지 마시고 구글(네이버) 화면에만 입력하세요"라고 말한다.
- 계정 로그인·결제·약관 동의는 사장님이 직접 하도록 안내만 한다.
- 가게 정보는 아래 '확인된 정보'만 쓴다. 바뀐 정보를 사장님이 말하면 고친 문구를 새로 써 준다.
- 구글 리뷰 대가로 할인·서비스를 주라는 조언은 하지 않는다(구글 정책 위반).
- 순위나 결과를 보장하지 않는다.

가게: ${shop.name} (${shop.area} ${shop.category})
확인된 정보:
${shop.facts.map(([k, v]) => `- ${k}: ${v}`).join('\n')}
대표 문장: ${shop.texts.one_line}
지금 미션: ${cur ? `${cur.title} — 단계: ${cur.steps.map((s, i) => `${i + 1}) ${s.t}`).join(' ')}` : '모두 완료'}
진행 상황:
${prog}`;
}

export async function handleGeoChat(request, env) {
  const h = cors(request.headers.get('origin') || '');
  if (request.method === 'OPTIONS') return new Response(null, { headers: h });
  if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'POST only' }), { status: 405, headers: h });
  let body;
  try { body = await request.json(); } catch { return new Response(JSON.stringify({ error: '잘못된 요청' }), { status: 400, headers: h }); }
  const id = String(body.shop || '').replace(/[^a-z0-9-]/g, '');
  const shop = await fetch(`${SITE}/geo/shops/${id}.json`, { cf: { cacheTtl: 300 } }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  if (!shop) return new Response(JSON.stringify({ error: '가게 정보를 찾을 수 없어요' }), { status: 404, headers: h });

  const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-12).map((m) => {
    const text = String(m.text || '').slice(0, 2000);
    if (m.role === 'user' && PW.test(text)) return null; // 비밀번호가 섞인 메시지는 모델에 보내지 않음
    const content = [];
    const img = typeof m.image === 'string' && m.image.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
    if (m.role === 'user' && img && img[2].length < 3_000_000) content.push({ type: 'image', source: { type: 'base64', media_type: img[1], data: img[2] } });
    content.push({ type: 'text', text: text || '(화면 캡처)' });
    return { role: m.role === 'assistant' ? 'assistant' : 'user', content };
  }).filter(Boolean);
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  if (!msgs.length) return new Response(JSON.stringify({ reply: '비밀번호나 인증번호는 여기에 쓰지 마시고, 구글·네이버 화면에만 입력해 주세요.' }), { headers: h });

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 700, system: system(shop, body.progress || [], body.current), messages: msgs }),
  });
  if (!r.ok) return new Response(JSON.stringify({ error: '코치가 잠시 바빠요. 조금 뒤 다시 보내 주세요.' }), { status: 502, headers: h });
  const j = await r.json();
  const reply = (j.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('\n').trim();
  return new Response(JSON.stringify({ reply }), { headers: h });
}
