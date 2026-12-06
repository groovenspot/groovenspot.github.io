(() => {
  const L = Lounge, U = LoungeScreenUI, P = LoungePostUI;
  const t = U.words('photos', {
    title: ['어젯밤 사진', 'Last night’s photos'], back: ['앨범 목록', 'All albums'],
    take: ['내려 주세요', 'Take this down'], photo: ['사진 {n} 크게 보기', 'Enlarge photo {n}'],
    empty: ['아직 올라온 앨범이 없어요.', 'No albums have been posted yet.'],
    noPhotos: ['이 앨범에 볼 수 있는 사진이 없어요.', 'There are no visible photos in this album.'],
    missing: ['이 앨범을 볼 수 없어요.', 'This album is unavailable.'],
    findDay: ['날짜로 찾기', 'Find by date'], allDays: ['전체 보기', 'Show all'],
    noneByDay: ['이 날짜나 그 전에 올라온 앨범이 없어요.', 'No albums on or before this date.']
  });

  function render(root, { id } = {}) {
    // 4차: 위 막대 1줄(뒤로 + 제목) — 앨범 안에서는 앨범 목록으로, 목록에서는 피드로 돌아간다
    const view = P.page(root, { title: L.t('photos.title'), back: id ? 'photos' : 'feed' });
    const waiting = () => id ? '<div class="post-album-grid" data-post-layout>' +
      P.skeleton('square') + P.skeleton('square') + '</div>' : P.skeleton('cover');
    view.innerHTML = waiting();

    // 앨범 목록은 '더 보기'로 펼친 만큼 맡겨 둔다 — 앨범을 보고 뒤로 오면 그대로 다시 그리고 보던 자리로 간다.
    const kept = id ? null : L.unstash('photos');
    const list = kept || { html: '', ids: [], before: null, day: '' };
    if (!id) L.stash('photos', list);
    let albumIds = new Set(list.ids);
    // 날짜로 찾기: 고른 날(또는 그 전 가장 가까운 날)의 앨범부터 보여 준다.
    function dayBar() {
      const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
      return '<div class="post-day-find"><label><span>' + L.esc(t('findDay')) + '</span><input type="date" data-album-day max="' +
        today + '" value="' + L.esc(list.day || '') + '"></label>' +
        (list.day ? '<button type="button" class="post-day-all" data-album-all>' + L.esc(t('allDays')) + '</button>' : '') + '</div>';
    }
    function pickDay(day) {
      if (day === (list.day || '')) return;
      list.html = ''; list.ids = []; list.before = null; list.day = day;
      albumIds = new Set();
      view.innerHTML = dayBar() + waiting();
      bindDay();
      load();
    }
    function bindDay() {
      const input = view.querySelector('[data-album-day]'), all = view.querySelector('[data-album-all]');
      if (input) input.onchange = () => { if (!input.value || /^\d{4}-\d{2}-\d{2}$/.test(input.value)) pickDay(input.value); };
      if (all) all.onclick = () => pickDay('');
    }
    function moreButton(before) {
      const page = view.querySelector('[data-page]');
      page.innerHTML = before ? U.button(L.esc(L.t('feed.more')), 'data-more-albums') : '';
      const button = page.querySelector('button');
      if (button) button.onclick = () => {
        button.disabled = true;
        load(before);
      };
    }
    async function load(before) {
      const data = await L.api(id ? 'album_get' : 'albums', id ? { id } : before ? { before } : list.day ? { day: list.day } : {});
      if (!view.isConnected) return;
      if (data?.error) {
        if (before) {
          const button = view.querySelector('[data-more-albums]');
          if (button) button.disabled = false;
          U.error(data);
          return;
        }
        if (data.error === 'action' || data.error === 'missing') view.innerHTML = P.state(t(data.error === 'action' ? 'empty' : 'missing'));
        else {
          view.innerHTML = P.state(U.t('error')) + U.button(L.esc(L.t('auth.retry')), 'data-photos-retry');
          view.querySelector('[data-photos-retry]').onclick = () => { view.innerHTML = waiting(); load(); };
        }
        return;
      }
      if (!id) {
        const albums = (data?.albums || []).filter(album => {
          if (albumIds.has(album.id)) return false;
          albumIds.add(album.id);
          return true;
        }).map(album => {
          const cover = P.photo(album.cover || album.photos?.[0]);
          const title = L.esc(album.title ?? album.text) || t('title');
          return '<article class="post-card">' + (cover.thumb ? '<div class="post-album-cover">' +
            P.image(cover.thumb, '', true, cover) + '</div>' : '') +
            '<div class="post-pad"><h2>' + title + '</h2><p class="muted">' + L.esc(album.day) + '</p>' +
            U.link('#/photos/' + encodeURIComponent(album.id), title) + '</div></article>';
        }).join('');
        if (!before) {
          view.innerHTML = dayBar() + (albumIds.size ? '<div class="post-album-list"></div><div data-page></div>' :
            P.state(t(list.day ? 'noneByDay' : 'empty')));
          bindDay();
        }
        if (albumIds.size) {
          view.querySelector('.post-album-list').insertAdjacentHTML('beforeend', albums);
          list.html += albums;
          list.ids = [...albumIds];
          list.before = data.before && data.before !== before ? data.before : null;
          moreButton(list.before);
        }
        return;
      }
      const photos = (data?.photos || data?.album?.photos || []).map(item => ({
        ...P.photo(item), key: item?.src ?? item?.key ?? item?.photo ?? item?.id ?? item
      })).filter(photo => photo.src);
      view.innerHTML = '<h2 class="post-section">' + L.esc(data?.album?.title ?? data?.album?.text ?? data?.title) + '</h2>' +
        (photos.length ? '<div class="post-album-grid" data-post-layout>' +
          photos.map((photo, i) => '<button type="button" class="post-photo-button" data-photo="' + i + '">' +
            P.image(photo.thumb, t('photo', { n: i + 1 }), false, photo) + '</button>').join('') + '</div>' : P.state(t('noPhotos')));
      if (data.album && window.LoungeShare) L.api('config').then(async settings => {
        if (!view.isConnected || settings.open?.share !== true) return;
        const album = { ...data.album, id: data.album.id || id };
        if (L.me && typeof album.saved !== 'boolean') {
          const { post } = await L.api('post_get', { id: album.id });
          if (!view.isConnected) return;
          album.saved = post?.saved === true;
        }
        const actions = document.createElement('div');
        actions.className = 'post-bar post-actions';
        view.append(actions);
        window.LoungeShare.actions(actions, album, settings);
      });
      view.querySelectorAll('[data-photo]').forEach(button => {
        button.onclick = () => {
          const buttons = [...view.querySelectorAll('[data-photo]')];
          const start = buttons.indexOf(button);
          const el = U.sheet('<figure style="margin:12px 0" data-zoom-photos></figure>' + U.button(t('take'), 'data-takedown'));
          const preview = el.querySelector('[data-zoom-photos]');
          const slides = buttons.map(item => {
            const index = Number(item.dataset.photo), photo = photos[index];
            return P.zoomImage(photo.src, t('photo', { n: index + 1 }), photo);
          });
          let active = start;
          if (slides.length > 1) P.carousel(preview, slides, { start, onIndex: index => { active = index; } });
          else preview.innerHTML = slides[0];
          el.querySelector('[data-takedown]').onclick = () => {
            const selected = buttons[active], photo = photos[Number(selected.dataset.photo)];
            U.reason({
              title: t('take'), reasons: ['me', 'sexual', 'abuse', 'illegal', 'etc'],
              submit: why => L.api('takedown', { photo: photo.key, why }),
              done: () => {
                const grid = selected.parentElement;
                selected.remove();
                if (grid && !grid.querySelector('[data-photo]')) grid.outerHTML = P.state(t('noPhotos'));
              }
            });
          };
        };
      });
    }
    if (kept?.html) {
      view.innerHTML = dayBar() + '<div class="post-album-list">' + kept.html + '</div><div data-page></div>';
      bindDay();
      moreButton(kept.before);
      L.restoreScroll();
      return;
    }
    const hash = location.hash;
    load().then(() => { if (location.hash === hash) L.restoreScroll(); });
  }
  L.screen('photos', { nav: 'feed', auth: false, title: 'photos.title', bar: 'own', keepScroll: true, render });
})();
