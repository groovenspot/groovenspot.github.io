# 실시간 스토리 v1 (2026-12-01): 기존 @groovenspot 실시간 스토리 형식 그대로 자동 편집 — GitHub Actions 러너용
#   원본: 맥미니 ~/Downloads/groove_edit/templates/story/story.py (11/30 HARIN·ROAD·ZET 스토리 분석)
#   형식: 1080×1920, 30fps, 7~8초, 위 Groove & Spot 로고 → ●LIVE / '3F Spot · 1:57' / @DJ핸들 → 가운데 영상(가로=폭 맞춤, 세로=높이 1000)
#   → 아래 DJ 로고(흰색, 없으면 DJ 이름 글자) → 'Music · Drink · Dance' · 배경 = 같은 영상 흐림+어둡게 · 소리 = 원음
#   편집점: 저음(150Hz 이하) 에너지가 가장 크게 올라가는 순간 0.5초 전부터 8초, 뚜렷한 드롭이 없으면 가장 큰 8초
# 러너용 변경: 폰트를 저장소에 포함(fonts/Poppins-Bold.ttf, OFL) · ●는 그림(live_dot.png) · 글자는 textfile 로(이스케이프 문제 없음)
#   · 폰 영상 회전값 반영 · HDR(HLG/PQ) → BT.709 톤매핑 · 30fps · --meta 로 편집점 기록
# 사용: python3 story.py IN OUT.mp4 --floor "3F Spot" --time 1:57 [--handle @harin_vibe] [--logo logos/harin.png] [--dj HARIN] [--meta m.json]
#   --floor 가 비면 층·DJ 줄 없이 'GROOVE & SPOT'
import argparse, json, subprocess, os, sys, tempfile, numpy as np
H = os.path.dirname(os.path.abspath(__file__))
FB = os.path.join(H, 'fonts', 'Poppins-Bold.ttf')

def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries',
                        'format=duration:stream=codec_type,width,height,color_transfer,duration:stream_tags=rotate:stream_side_data=rotation',
                        '-of', 'json', path], capture_output=True, text=True)
    if r.returncode != 0: raise RuntimeError('ffprobe 실패: ' + r.stderr.strip()[-300:])
    return json.loads(r.stdout)

def main(argv=None):
    a = argparse.ArgumentParser()
    a.add_argument('inp'); a.add_argument('out')
    a.add_argument('--floor', default=''); a.add_argument('--time', default='')
    a.add_argument('--handle', default=''); a.add_argument('--logo', default=''); a.add_argument('--dj', default='')
    a.add_argument('--len', type=float, default=8.0); a.add_argument('--meta', default='')
    a = a.parse_args(argv)

    pr = probe(a.inp)
    vss = [s for s in pr.get('streams', []) if s.get('codec_type') == 'video']
    if not vss: raise RuntimeError('영상 트랙 없음')
    vs = vss[0]
    W, Hh = int(vs['width']), int(vs['height'])
    rot = 0
    for sd in vs.get('side_data_list', []) or []:
        if 'rotation' in sd: rot = int(float(sd['rotation']))
    if not rot and vs.get('tags', {}).get('rotate'): rot = int(vs['tags']['rotate'])
    if abs(rot) % 180 == 90: W, Hh = Hh, W          # ffmpeg 가 디코딩 때 자동 회전 → 보이는 크기
    dur = float(pr.get('format', {}).get('duration') or vs.get('duration') or 0)
    if dur <= 0.3: raise RuntimeError(f'영상이 너무 짧음({dur:.2f}s)')
    has_a = any(s.get('codec_type') == 'audio' for s in pr['streams'])
    hdr = vs.get('color_transfer') in ('arib-std-b67', 'smpte2084')
    L = round(min(a.len, dur - 0.05 if dur < a.len else a.len), 3)

    # ── 편집점 ──
    st = 0.0
    if has_a and dur > L + 0.5:
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', a.inp, '-vn', '-af', 'lowpass=f=150', '-ac', '1', '-ar', '4000', '-f', 's16le', '-'],
                             capture_output=True).stdout
        x = np.frombuffer(raw[:len(raw) // 2 * 2], np.int16).astype(float); hop = 200   # 50ms
        if len(x) > hop * 100:
            e = np.log(np.sqrt(np.array([np.mean(x[i:i + hop] ** 2) for i in range(0, len(x) - hop, hop)]) + 1))
            k = 40   # 2초
            best, bi = -1e9, 0
            for i in range(k, len(e) - k):
                t = i * 0.05
                if t - 0.5 < 0 or t - 0.5 + L > dur: continue
                sc = e[i:i + k].mean() - e[i - k:i].mean()
                if sc > best: best, bi = sc, i
            if best > 0.15: st = max(0, bi * 0.05 - 0.5)
            else:   # 뚜렷한 드롭이 없으면 가장 큰 8초
                n = int(L / 0.05)
                if len(e) > n:
                    c = np.convolve(e, np.ones(n), 'valid'); st = int(np.argmax(c)) * 0.05
            st = round(min(max(0.0, st), max(0.0, dur - L)), 3)
    print(f'clip {dur:.1f}s {W}x{Hh} rot={rot} hdr={hdr} audio={has_a} -> start {st:.2f}s len {L:.2f}s', flush=True)

    # ── 화면 ──
    land = W >= Hh * 1.2
    if land:
        fgw, fgh = 1080, int(round(1080 * Hh / W / 2)) * 2
    else:
        fgh = 1000; fgw = int(round(1000 * W / Hh / 2)) * 2
        if fgw > 1080: fgw, fgh = 1080, int(round(1080 * Hh / W / 2)) * 2
    FG_Y = 640 if land else 470
    below = FG_Y + fgh
    tmp = tempfile.mkdtemp(prefix='story_')
    def tf(s):
        p = os.path.join(tmp, f't{len(os.listdir(tmp))}.txt')
        open(p, 'w', encoding='utf-8').write(s); return p.replace('\\', '/').replace(':', '\\:')
    fontq = FB.replace('\\', '/').replace(':', '\\:')

    tonemap = ('zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,'
               'zscale=t=bt709:m=bt709:r=tv,format=yuv420p,') if hdr else ''
    floor = a.floor.strip()
    line1 = (floor + ' · ' + a.time).strip(' ·') if floor else ('GROOVE & SPOT · ' + a.time).strip(' ·')
    show_dj = bool(floor)
    logo = a.logo if (show_dj and a.logo and os.path.exists(a.logo)) else ''

    layers = [f"[0:v]{tonemap}trim=start={st:.3f}:duration={L:.3f},setpts=PTS-STARTPTS,fps=30,format=yuv420p,split=2[b][c]",
              "[b]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=40:3,eq=brightness=-0.22:saturation=1.2[bg]",
              f"[c]scale={fgw}:{fgh}[fg]", f"[bg][fg]overlay=(W-w)/2:{FG_Y}[m0]",
              "[1:v]scale=600:-1[gl]", "[m0][gl]overlay=(W-w)/2:250[m1]",
              f"[2:v]format=rgba[dot]", f"[m1][dot]overlay=18:{FG_Y - 58 + 9}[m2]"]
    cur = 'm2'
    ty = min(below + (380 if land else 300), 1920 - 150)   # 'Music · Drink · Dance' 줄
    if logo:   # DJ 로고: 폭 620·(로고 위 ~ 글자 줄 위) 칸 안에 맞춰 가운데
        lp = probe(logo)['streams'][0]; lw, lh = int(lp['width']), int(lp['height'])
        top = below + (90 if land else 50); boxh = max(120, ty - 30 - top)
        k = min(620 / lw, boxh / lh, 1.0); dw, dh = int(lw * k / 2) * 2, int(lh * k / 2) * 2
        layers += [f"[3:v]scale={dw}:{dh}[dl]", f"[{cur}][dl]overlay=(W-w)/2:{top + (boxh - dh) // 2}[m3]"]; cur = 'm3'
    y0 = FG_Y - 58
    sh = 'shadowcolor=black@0.8:shadowx=2:shadowy=2'
    dt = [f"drawtext=fontfile='{fontq}':textfile='{tf('LIVE')}':fontsize=44:fontcolor=white:x=58:y={y0}",
          f"drawtext=fontfile='{fontq}':textfile='{tf(line1)}':fontsize=34:fontcolor=white:{sh}:x=24:y={FG_Y + 14}"]
    if show_dj and a.handle:   # 인스타그램 로고(흰색) + '@' 뺀 아이디 (2026-12-01, 맥미니 템플릿과 같음). 합동은 'aaa · bbb'
        hs = ' · '.join(h.lstrip('@') for h in a.handle.split() if h.strip('@'))
        dt.append(f"drawtext=fontfile='{fontq}':textfile='{tf(hs)}':fontsize=32:fontcolor=white:{sh}:x=72:y={FG_Y + 56}")
    if show_dj and not logo and a.dj:
        fs = 130 if len(a.dj) <= 8 else max(60, int(130 * 8 / len(a.dj)))
        dt.append(f"drawtext=fontfile='{fontq}':textfile='{tf(a.dj)}':fontsize={fs}:fontcolor=white:x=(w-tw)/2:y={(below + (90 if land else 50) + ty - 30) // 2}-th/2")
    mdd = tf('Music · Drink · Dance')
    dt += [f"drawtext=fontfile='{fontq}':textfile='{mdd}':fontsize=58:fontcolor=0xFFB0A0@0.55:x=(w-tw)/2-2:y={ty}-2:borderw=10:bordercolor=0xFF5A3C@0.25",
           f"drawtext=fontfile='{fontq}':textfile='{mdd}':fontsize=58:fontcolor=white:x=(w-tw)/2:y={ty}"]
    if show_dj and a.handle:
        layers += [f"[{4 if logo else 3}:v]format=rgba[ig]", f"[{cur}][ig]overlay=24:{FG_Y + 54}[m4]"]; cur = 'm4'
    layers.append(f"[{cur}]" + ','.join(dt) + f",fade=t=in:st=0:d=0.15,fade=t=out:st={max(0, L - 0.3):.3f}:d=0.3,format=yuv420p[v]")

    inp = ['-i', a.inp, '-loop', '1', '-i', os.path.join(H, 'groove_logo_600.png'), '-loop', '1', '-i', os.path.join(H, 'live_dot.png')]
    if logo: inp += ['-loop', '1', '-i', logo]
    if show_dj and a.handle: inp += ['-loop', '1', '-i', os.path.join(H, 'ig_glyph.png')]
    if has_a:
        am = ['-map', '0:a:0', '-af', f'atrim=start={st:.3f}:duration={L:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.1,afade=t=out:st={max(0, L - 0.3):.3f}:d=0.3',
              '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2']
    else:   # 소리 없는 영상 → 무음 트랙(인스타 호환)
        n_in = 3 + (1 if logo else 0) + (1 if (show_dj and a.handle) else 0)   # 입력: 0 원본, 1 그루브 로고, 2 LIVE 점, (DJ 로고), (인스타 로고), 마지막 무음
        inp += ['-f', 'lavfi', '-t', f'{L:.3f}', '-i', 'anullsrc=r=48000:cl=stereo']
        am = ['-map', f'{n_in}:a', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000']
    cmd = ['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(layers), '-map', '[v]', *am, '-t', f'{L:.3f}',
           '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-maxrate', '12M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-r', '30',
           '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', a.out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0 and hdr:   # 톤매핑(zscale) 없는 ffmpeg 면 톤매핑 없이 다시
        print('HDR 톤매핑 실패 → 없이 다시:', r.stderr.strip()[-200:], flush=True)
        cmd[cmd.index('-filter_complex') + 1] = cmd[cmd.index('-filter_complex') + 1].replace(tonemap, '')
        r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0: raise RuntimeError('ffmpeg 실패: ' + r.stderr.strip()[-400:])
    if a.meta:
        json.dump({'start': st, 'len': L, 'src_dur': round(dur, 3), 'w': W, 'h': Hh, 'audio': has_a, 'hdr': hdr}, open(a.meta, 'w'))
    print('ok', a.out, round(os.path.getsize(a.out) / 1e6, 1), 'MB', flush=True)

if __name__ == '__main__':
    try: main()
    except Exception as ex:
        print('ERROR', ex, file=sys.stderr); sys.exit(1)
