#!/usr/bin/env python3
# 실시간 스토리 편집 러너 (2026-12-01) — .github/workflows/story.yml 에서 실행
# 약속(스태프 API 작업창과): 작업 받기 POST /story/next → 원본 GET /story/src/<id> → 편집(story.py)
#   → 결과 POST /story/done/<id>?dj=&start=&len= (mp4 바이트) / 실패 POST /story/fail/<id> {why}
# 인증: GitHub OIDC 토큰(audience=groove-staff-api)을 매 요청마다 새로 받아 Authorization: Bearer 로 보낸다. 시크릿 없음.
# 상주 모드(2026-12-03, STORY_POLL=1 — story.yml): 영업 시간(KST 21:30~06:00 = UTC 12:30~21:00) 동안 10초마다 /story/next 를 불러
#   업로드 즉시(최대 10초) 편집한다. 토큰 없이 자동 실행되게 하려고(예약 cron 은 GitHub 가 자주 건너뜀). 한 번 최대 5시간 40분 →
#   GITHUB_TOKEN 으로 story.yml 을 다시 실행(이어 달리기).
# 끊기지 않는 이어 달리기(2026-12-09): GitHub 예약이 밤새 한 번도 안 오거나 영업 끝 직전에만 와서(12/4~12/8) 러너가 영업 시간에 못 돌았다.
#   → 언제 켜지든(예약·main 반영·수동·스태프 API) 끄지 않고 이어 달린다. 영업 시간 밖에는 60초마다만 확인(늦게 올라온 영상 처리)하며
#   다음 영업 시작을 기다리고, 시간 한도가 되면 영업 시간과 상관없이 다음 실행에 넘긴다. 예약 cron 은 사슬이 끊겼을 때 다시 켜는 비상용.
# 단발 모드(STORY_POLL 없음): 한 번 실행 최대 8분 — 작업이 없으면 바로 끝.
# 로컬 시험: STORY_API=http://127.0.0.1:8787 STORY_TOKEN=test python3 story/run.py
import json, os, re, subprocess, sys, tempfile, time, urllib.parse, urllib.request, urllib.error

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
API = os.environ.get('STORY_API', 'https://groove-staff-api.groovenspotbusan.workers.dev').rstrip('/')
AUD = 'groove-staff-api'
MAX_RUN = float(os.environ.get('STORY_MAX_RUN', 8 * 60))
NEW_JOB_UNTIL = float(os.environ.get('STORY_NEW_JOB_UNTIL', 6 * 60))
EDIT_TIMEOUT = 240
POLL = os.environ.get('STORY_POLL') == '1'
POLL_SEC = float(os.environ.get('STORY_POLL_SEC', 10))
IDLE_SEC = float(os.environ.get('STORY_IDLE_SEC', 60))   # 영업 시간 밖 확인 간격
POLL_MAX = float(os.environ.get('STORY_POLL_MAX', 5 * 3600 + 40 * 60))   # 잡 한도 6시간 안에서
# 영업 시간 = KST 21:30 ~ 06:00 (대표 결정 2026-12-03) = UTC 12:30 ~ 21:00. 'HH:MM-HH:MM'(UTC, 시작 포함·끝 미포함)
WIN = [tuple(int(y) for y in x.split(':')) for x in os.environ.get('STORY_WINDOW_UTC', '12:30-21:00').split('-')]
T0 = time.time()
_TOK = {'v': '', 'at': 0}


def in_window():
    t = time.gmtime(); m = t.tm_hour * 60 + t.tm_min
    a, b = WIN[0][0] * 60 + WIN[0][1], WIN[1][0] * 60 + WIN[1][1]
    return a <= m < b if a <= b else (m >= a or m < b)
FLOOR_NAME = {'2F': '2F Groove', '3F': '3F Spot'}
HOUSE = {'GROOVE DJ', 'SPOT DJ'}


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


# ── 인증 ──
def token():
    if os.environ.get('STORY_TOKEN'):
        return os.environ['STORY_TOKEN']
    url, rt = os.environ.get('ACTIONS_ID_TOKEN_REQUEST_URL'), os.environ.get('ACTIONS_ID_TOKEN_REQUEST_TOKEN')
    if not url or not rt:
        raise SystemExit('OIDC 환경변수가 없음 — 워크플로에 permissions: id-token: write 필요')
    if _TOK['v'] and time.time() - _TOK['at'] < 240:   # OIDC 토큰은 5분 넘게 유효 — 상주 모드에서 10초마다 새로 받지 않게 4분 재사용
        return _TOK['v']
    sep = '&' if '?' in url else '?'
    req = urllib.request.Request(url + sep + 'audience=' + urllib.parse.quote(AUD), headers={'Authorization': 'Bearer ' + rt})
    with urllib.request.urlopen(req, timeout=20) as r:
        _TOK['v'], _TOK['at'] = json.load(r)['value'], time.time()
        return _TOK['v']


def call(method, path, body=None, ctype=None, timeout=60, raw=False):
    h = {'Authorization': 'Bearer ' + token(), 'User-Agent': 'groove-story-runner'}
    if body is not None:
        if not isinstance(body, (bytes, bytearray)):
            body, ctype = json.dumps(body).encode(), 'application/json'
        h['Content-Type'] = ctype or 'application/octet-stream'
    req = urllib.request.Request(API + path, data=body, method=method, headers=h)
    last = None
    for i in range(3):   # 네트워크·5xx 는 짧게 재시도
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                data = r.read()
                return (data, r.headers.get('Content-Type', '')) if raw else json.loads(data or b'{}')
        except urllib.error.HTTPError as e:
            if e.code < 500: raise
            last = e
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            last = e
        time.sleep(2 + 3 * i)
    raise last


# ── 타임테이블 → DJ ──
def load_timetable():
    # checkout 이후 바뀐 타임테이블도 쓰도록 origin/main 의 최신 파일을 먼저 시도, 안 되면 checkout 된 파일
    try:
        subprocess.run(['git', '-C', ROOT, 'fetch', '-q', '--depth=1', 'origin', 'main'], timeout=30, check=True, capture_output=True)
        out = subprocess.run(['git', '-C', ROOT, 'show', 'FETCH_HEAD:data/timetable.json'], timeout=15, check=True, capture_output=True).stdout
        return json.loads(out)
    except Exception as e:
        log('타임테이블 최신 받기 실패 → checkout 파일 사용:', str(e)[:120])
    with open(os.path.join(ROOT, 'data', 'timetable.json'), encoding='utf-8') as f:
        return json.load(f)


def mins(hhmm):
    """영업일 기준 분 — 정오 이전(00~11시)은 자정 넘은 새벽이라 +24시간."""
    h, m = (int(x) for x in hhmm.strip().split(':')[:2])
    return (h + 24 if h < 12 else h) * 60 + m


def find_dj(tt, day, floor, at):
    slots = ((tt or {}).get(day) or {}).get(floor) or []
    try:
        now = mins(at.split(' ')[1][:5])
    except Exception:
        return ''
    cur = ''
    for s in sorted(slots, key=lambda s: mins(s.get('t', '0:00'))):
        if mins(s.get('t', '0:00')) <= now:
            cur = (s.get('n') or '').strip()
    return cur


def dj_info(name, djs):
    """(handle, logo 경로) — 'GROOVE DJ'·'SPOT DJ' 는 둘 다 없음. 'UZI × KUPA' 같은 합동은 로고 없이 핸들만 이어서."""
    if not name or name.upper() in HOUSE: return '', ''
    d = djs.get(name) or djs.get(name.upper())
    if d:
        logo = os.path.join(HERE, d['logo']) if d.get('logo') else ''
        return d.get('handle', ''), (logo if logo and os.path.exists(logo) else '')
    parts = [p for p in re.split(r'\s*(?:×|\bx\b|\bX\b)\s*|\s+', name) if p]
    hs = [(djs.get(p) or {}).get('handle', '') for p in parts]
    return ' '.join(h for h in hs if h), ''


def clock(at):
    try:
        h, m = at.split(' ')[1].split(':')[:2]
        return f'{int(h)}:{m}'
    except Exception:
        return ''


# ── 작업 하나 ──
def do_job(job, tt, djs):
    jid = job['id']
    floor = (job.get('floor') or '').strip()
    at = job.get('at') or ''
    day = job.get('day') or ''
    dj = find_dj(tt, day, floor, at) if floor else ''
    handle, logo = dj_info(dj, djs)
    log(f'작업 {jid} 층={floor or "-"} 시각={at} 영업일={day} DJ={dj or "-"} 핸들={handle or "-"} 로고={"있음" if logo else "없음"}')
    with tempfile.TemporaryDirectory(prefix='story_') as tmp:
        data, ctype = call('GET', job.get('src') or f'/story/src/{jid}', raw=True, timeout=120)
        if len(data) < 1000: raise RuntimeError(f'원본이 비었거나 너무 작음({len(data)}B, {ctype})')
        ext = '.mov' if 'quicktime' in ctype else '.webm' if 'webm' in ctype else '.mp4'
        src, out, meta = os.path.join(tmp, 'src' + ext), os.path.join(tmp, 'out.mp4'), os.path.join(tmp, 'meta.json')
        open(src, 'wb').write(data)
        log(f'원본 {len(data) / 1e6:.1f}MB {ctype}')
        cmd = [sys.executable, os.path.join(HERE, 'story.py'), src, out, '--floor', FLOOR_NAME.get(floor, floor), '--time', clock(at), '--meta', meta]
        if floor:
            cmd += ['--dj', dj, '--handle', handle] + (['--logo', logo] if logo else [])
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=EDIT_TIMEOUT)
        sys.stdout.write(r.stdout)
        if r.returncode != 0 or not os.path.exists(out):
            raise RuntimeError('편집 실패: ' + (r.stderr or r.stdout).strip()[-300:])
        m = json.load(open(meta))
        body = open(out, 'rb').read()
        if len(body) > 50 * 1024 * 1024: raise RuntimeError(f'결과가 50MB 초과({len(body) / 1e6:.0f}MB)')
        q = urllib.parse.urlencode({'dj': dj, 'start': f"{m['start']:.2f}", 'len': f"{m['len']:.2f}"})
        res = call('POST', f'/story/done/{jid}?{q}', body, 'video/mp4', timeout=120)
        if not res.get('ok'): raise RuntimeError('done 거부: ' + json.dumps(res, ensure_ascii=False)[:200])
        log(f'완료 {jid} {len(body) / 1e6:.1f}MB start={m["start"]} len={m["len"]}')


def main():
    djs = json.load(open(os.path.join(HERE, 'djs.json'), encoding='utf-8'))
    tt = None
    n = fails = 0
    while time.time() - T0 < NEW_JOB_UNTIL:
        try:
            res = call('POST', '/story/next', {})
        except urllib.error.HTTPError as e:
            if e.code == 404 and n == 0:
                log('스태프 API 에 /story/next 가 아직 없음(404) — 끝'); return 0
            log('작업 받기 실패', e.code, e.read()[:200]); return 1
        job = res.get('job') if res.get('ok') else None
        if not res.get('ok'):
            log('작업 받기 거부', json.dumps(res, ensure_ascii=False)[:200]); return 1
        if not job:
            log(f'남은 작업 없음 — 끝 (처리 {n}개, 실패 {fails}개)'); return 0
        if tt is None: tt = load_timetable()
        n += 1
        try:
            do_job(job, tt, djs)
        except Exception as e:
            fails += 1
            why = f'{type(e).__name__}: {e}'[:500]
            log('실패', job.get('id'), why)
            try: call('POST', f"/story/fail/{job['id']}", {'why': why})
            except Exception as e2: log('fail 보고도 실패', e2)
    log(f'시간 한도 — 끝 (처리 {n}개, 실패 {fails}개, 남은 작업은 다음 실행에서)')
    return 0


def chain():
    """상주 러너 이어 달리기: 같은 워크플로를 다시 실행 (GITHUB_TOKEN 의 workflow_dispatch 는 새 실행을 만든다). 실패하면 3번까지."""
    rid = os.environ.get('GITHUB_RUN_ID', '')
    for i in range(3):
        try:
            r = subprocess.run(['gh', 'workflow', 'run', 'story.yml', '--ref', 'main', '-f', 'prev=' + rid], capture_output=True, text=True, timeout=60)
            if r.returncode == 0:
                log('이어 달리기 요청 OK'); return True
            log('이어 달리기 요청 FAIL', (r.stderr or r.stdout)[-200:])
        except Exception as e:
            log('이어 달리기 요청 실패', e)
        time.sleep(10 * (i + 1))
    return False


def poll_main():
    djs = json.load(open(os.path.join(HERE, 'djs.json'), encoding='utf-8'))
    n = fails = errs = idle = 0
    was = chained = None
    log(f'상주 러너 시작 — 영업 시간 {POLL_SEC:.0f}초·밖 {IDLE_SEC:.0f}초마다 확인, 최대 {POLL_MAX / 3600:.1f}시간 뒤 이어 달리기, '
        f'영업 시간 UTC {os.environ.get("STORY_WINDOW_UTC", "12:30-21:00")} (KST 21:30~06:00)')
    while True:
        el = time.time() - T0
        if chained is None and el > POLL_MAX - 15 * 60:   # 다음 실행을 4분 먼저 불러 둠 — 새 러너가 뜨는 동안에도 끊기지 않게(잠깐 둘이 같이 돌아도 작업은 서버가 하나씩 나눠 줌)
            log('다음 실행 미리 요청')
            chained = chain()
        if el > POLL_MAX - 11 * 60:   # 꺼낸 작업은 10분 안에 끝내야 하므로 끝나기 11분 전부터 새 작업 안 받음
            log(f'시간 한도 (처리 {n}개, 실패 {fails}개) — 다음 실행에 넘김')
            return 0 if chained else 1
        win = in_window()
        if win != was:
            log(f'영업 시간 — {POLL_SEC:.0f}초마다 확인' if win else f'영업 시간 밖 — 다음 영업 시작까지 대기({IDLE_SEC:.0f}초마다 확인)')
            was = win
        wait = POLL_SEC if win else IDLE_SEC
        try:
            res = call('POST', '/story/next', {})
            errs = 0
        except Exception as e:
            errs += 1
            log('작업 받기 실패', getattr(e, 'code', ''), str(e)[:150])
            time.sleep(min(60, max(wait, POLL_SEC * errs))); continue   # 계속 실패해도 끝내지 않음 — 서버가 돌아오면 이어서
        job = res.get('job') if res.get('ok') else None
        if not job:
            idle += 1
            if win and idle % 180 == 0: log(f'대기 중… (처리 {n}개)')   # 30분에 한 줄
            time.sleep(wait); continue
        n += 1
        try:
            do_job(job, load_timetable(), djs)   # 타임테이블은 작업마다 최신으로
        except Exception as e:
            fails += 1
            why = f'{type(e).__name__}: {e}'[:500]
            log('실패', job.get('id'), why)
            try: call('POST', f"/story/fail/{job['id']}", {'why': why})
            except Exception as e2: log('fail 보고도 실패', e2)


if __name__ == '__main__':
    sys.exit(poll_main() if POLL else main())
