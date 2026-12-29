const featured = projects.find(project => project.featuredPhotos);
const detail = document.querySelector('#detail');
const player = document.querySelector('#player');
const chapters = document.querySelector('#chapters');
const album = document.querySelector('#album');
const about = document.querySelector('#about');
const sceneImage = document.querySelector('.feature-image img');
const scenes = document.querySelector('#scenes');
const collection = document.querySelector('#projects');
const categories = document.querySelector('#categories');
const repositories = document.querySelector('.repositories');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#nav');

function displayName(project) {
  return project.name || project.title.split('——')[0].trim();
}

function repositoryLink(link, project) {
  link.href = project.repo;
  link.setAttribute('aria-label', '在 GitHub 查看' + displayName(project) + '的代码');
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  if (!open) repositories.open = false;
}

menuButton.onclick = () => setMenu(!nav.classList.contains('open'));

document.addEventListener('click', event => {
  if (!repositories.contains(event.target)) repositories.open = false;
  if (event.target.closest('nav a, nav button, .brand') || !event.target.closest('.masthead')) {
    setMenu(false);
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  if (repositories.open) {
    repositories.open = false;
    repositories.querySelector('summary').focus();
  } else if (nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});

const works = document.querySelector('#works');
const navigationLinks = nav.querySelectorAll(':scope > a');
function updateNavigation() {
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const inCollection = works.getBoundingClientRect().top < 200 || (atEnd && window.scrollY > 0);
  const current = inCollection ? '#works' : '#home';
  for (const link of navigationLinks) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);

document.querySelector('#about-button').onclick = () => about.showModal();
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close-button').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

// 首页五个场景和大图浏览使用相同的照片编号，从 1 开始。
function photoPath(project, number) {
  if (project.featuredPhotos) return 'images/islands/' + String(number).padStart(2, '0') + '.webp';
  return 'images/' + project.id + '-' + number + '.webp';
}

let sceneNumber = featured.featuredPhotos[0];
function chooseScene(number) {
  sceneNumber = number;
  sceneImage.src = photoPath(featured, number);
  sceneImage.alt = featured.photos[number - 1];
  document.querySelector('.atmosphere').style.backgroundImage = 'url("' + sceneImage.src + '")';
  for (const button of scenes.children) {
    button.setAttribute('aria-pressed', Number(button.value) === number);
  }
}

for (const number of featured.featuredPhotos) {
  const button = document.createElement('button');
  button.value = number;
  button.className = 'scene';
  button.title = featured.photos[number - 1];
  button.setAttribute('aria-label', '切换到' + button.title);
  button.setAttribute('aria-pressed', number === sceneNumber);
  const thumbnail = new Image();
  thumbnail.src = photoPath(featured, number).replace('.webp', '-sm.webp');
  thumbnail.alt = '';
  button.append(thumbnail);
  button.onclick = () => chooseScene(number);
  scenes.append(button);
}

function directionKeys(container, step) {
  container.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
}

directionKeys(scenes, delta => {
  const total = scenes.childElementCount;
  const index = featured.featuredPhotos.indexOf(sceneNumber);
  const button = scenes.children[(index + delta + total) % total];
  button.focus();
  button.click();
});

document.querySelector('#featured-members').textContent = featured.members.join('　');
document.querySelector('#all-scenes span').textContent = featured.photos.length;
document.querySelector('#all-scenes').onclick = () => openAlbum(featured, sceneNumber);
document.querySelector('.feature-image').onclick = () => openAlbum(featured, sceneNumber);
document.querySelector('#feature-play').onclick = () => openProject(featured);
repositoryLink(document.querySelector('#feature-repo'), featured);

let albumProject;
let photoNumber;
const photoStrip = document.querySelector('#photo-strip');
function showPhoto(delta) {
  const count = albumProject.photos.length;
  photoNumber = (photoNumber - 1 + delta + count) % count + 1;
  const name = albumProject.photos[photoNumber - 1];
  const photo = document.querySelector('#album-image');
  photo.src = photoPath(albumProject, photoNumber);
  photo.alt = name;
  document.querySelector('#photo-name').textContent = name;
  document.querySelector('#photo-index').textContent = photoNumber + ' / ' + count;
  photoStrip.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const current = photoStrip.children[photoNumber - 1];
  current.setAttribute('aria-current', 'true');
  current.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });
}

function openAlbum(project, number = 1) {
  albumProject = project;
  photoNumber = number;
  player.pause();
  document.querySelector('#album-title').textContent = displayName(project) + ' · 实机图集';
  photoStrip.replaceChildren();
  project.photos.forEach((label, index) => {
    const button = document.createElement('button');
    button.title = label;
    const preview = new Image();
    preview.src = photoPath(project, index + 1).replace('.webp', '-sm.webp');
    preview.alt = label;
    button.append(preview);
    button.onclick = () => showPhoto(index + 1 - photoNumber);
    photoStrip.append(button);
  });
  album.showModal();
  showPhoto(0);
}

document.querySelector('#prev-photo').onclick = () => showPhoto(-1);
document.querySelector('#next-photo').onclick = () => showPhoto(1);
directionKeys(album, showPhoto);
let touchStart;
const albumImage = document.querySelector('#album-image');
albumImage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? event.touches[0] : null;
}, {passive: true});
albumImage.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.clientX;
  const dy = event.changedTouches[0].clientY - touchStart.clientY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showPhoto(dx < 0 ? 1 : -1);
  touchStart = null;
});

function setMetadata(container, project) {
  container.querySelector('.group').textContent = '第 ' + project.group + ' 组';
  container.querySelector('.members').textContent = project.members.join('　');
}

function playDemo() {
  player.play().catch(() => { /* 浏览器限制自动播放时，可使用原生播放键。 */ });
}

function setChapters(items = []) {
  chapters.hidden = items.length === 0;
  const placeholder = new Option('视频章节', '');
  placeholder.disabled = true;
  chapters.replaceChildren(placeholder);
  for (const [time, title] of items) {
    const [minutes, seconds] = time.split(':').map(Number);
    chapters.add(new Option(time + '　' + title, minutes * 60 + seconds));
  }
  chapters.selectedIndex = 0;
}

chapters.onchange = () => {
  player.currentTime = Number(chapters.value);
  chapters.selectedIndex = 0;
  detail.scrollTop = 0;
  playDemo();
};

function openProject(project) {
  stopPreview();
  const name = displayName(project);
  document.querySelector('#detail-name').textContent = name;
  document.querySelector('#detail-subject').textContent = project.name ? project.title : project.title.slice(name.length);
  setMetadata(detail, project);
  setChapters(project.chapters);
  document.querySelector('#description').textContent = project.description;
  const repo = document.querySelector('#detail-repo');
  repo.hidden = !project.repo;
  if (project.repo) repositoryLink(repo, project);
  else repo.removeAttribute('href');
  const gallery = document.querySelector('#detail-photos');
  gallery.hidden = !project.photos;
  gallery.onclick = () => openAlbum(project);
  document.querySelector('#video-error').hidden = true;
  player.poster = project.poster;
  player.src = 'videos/' + project.id + '.mp4';
  player.setAttribute('aria-label', project.title + '完整演示');
  detail.showModal();
  detail.scrollTop = 0;
  playDemo();
}

player.onerror = () => {
  if (player.hasAttribute('src')) document.querySelector('#video-error').hidden = false;
};
detail.onclose = () => {
  player.pause();
  player.removeAttribute('src');
  player.load();
};

// 只有指针停留时才请求预览视频，所有卡片共用一个静音播放器。
const canPreview = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const preview = document.createElement('video');
preview.playsInline = true;
preview.muted = true;
preview.loop = true;
preview.setAttribute('aria-hidden', 'true');
let previewTimer;
function stopPreview() {
  clearTimeout(previewTimer);
  if (!preview.isConnected) return;
  preview.pause();
  preview.remove();
  preview.removeAttribute('src');
  preview.load();
}

function attachPreview(poster, id) {
  poster.onpointerenter = event => {
    if (!canPreview.matches || event.pointerType === 'touch' || navigator.connection?.saveData) return;
    stopPreview();
    previewTimer = setTimeout(() => {
      preview.src = 'previews/' + id + '.mp4';
      poster.append(preview);
      preview.play().catch(() => {});
    }, 220);
  };
  poster.onpointerleave = stopPreview;
}

document.addEventListener('visibilitychange', stopPreview);

function projectCard(project) {
  const card = document.querySelector('#project-card').content.firstElementChild.cloneNode(true);
  card.dataset.project = project.id;
  const open = card.querySelector('.project-open');
  open.setAttribute('aria-label', '观看第 ' + project.group + ' 组《' + project.title + '》演示，作者 ' + project.members.join('、'));
  open.onclick = () => openProject(project);
  card.querySelector('img').src = project.poster;
  card.querySelector('.duration span').textContent = project.duration;
  card.querySelector('strong').textContent = displayName(project);
  const subtitle = project.title.split('——')[1];
  card.querySelector('.topic').textContent = project.topic || subtitle?.trim() || project.title;
  setMetadata(card, project);
  const photosButton = card.querySelector('.card-photos');
  photosButton.hidden = !project.photos;
  if (project.photos) {
    photosButton.querySelector('span').textContent = project.photos.length + ' 张';
    photosButton.setAttribute('aria-label', '查看' + displayName(project) + '的 ' + project.photos.length + ' 张截图');
    photosButton.onclick = () => openAlbum(project);
  }
  attachPreview(card.querySelector('.poster'), project.id);
  if (project === featured) {
    card.querySelector('.poster').insertAdjacentHTML('beforeend', '<span class="ribbon"><i class="icon trophy-icon" aria-hidden="true"></i>最佳作品</span>');
  }
  if (project.repo) {
    const link = document.createElement('a');
    link.className = 'icon-button card-repo';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = '查看 GitHub 仓库';
    link.innerHTML = '<i class="icon github-icon" aria-hidden="true"></i>';
    repositoryLink(link, project);
    card.append(link);
  }
  return card;
}

function pendingProject(project) {
  const row = document.createElement('article');
  row.className = 'pending';
  row.innerHTML = '<div><strong></strong><p class="project-meta"><span class="group"></span><span class="members"></span></p></div><span>演示待补充</span>';
  setMetadata(row, project);
  row.querySelector('strong').textContent = project.title;
  return row;
}

const cards = new Map();
for (const project of projects) {
  const item = project.id ? projectCard(project) : pendingProject(project);
  item.id = 'group-' + project.group;
  item.dataset.category = project.category;
  item.dataset.group = project.group;
  cards.set(project, item);
  collection.append(item);
}

const byGroup = [...projects].sort((a, b) => a.group - b.group);
for (const project of byGroup.filter(project => project.repo)) {
  const link = document.createElement('a');
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  repositoryLink(link, project);
  link.innerHTML = '<span></span><strong></strong><i class="icon external-icon" aria-hidden="true"></i>';
  link.firstElementChild.textContent = '第 ' + project.group + ' 组';
  link.querySelector('strong').textContent = displayName(project);
  document.querySelector('#repository-list').append(link);
}

for (const name of ['全部', ...new Set(projects.map(project => project.category))]) {
  const filter = document.createElement('button');
  filter.textContent = name;
  filter.setAttribute('aria-pressed', name === '全部');
  filter.onclick = () => {
    stopPreview();
    for (const button of categories.children) button.setAttribute('aria-pressed', button === filter);
    for (const card of collection.children) card.hidden = name !== '全部' && name !== card.dataset.category;
    updateNavigation();
  };
  categories.append(filter);
}

const layouts = document.querySelectorAll('.layouts button');
for (const button of layouts) {
  button.onclick = () => {
    stopPreview();
    const layout = button.dataset.layout;
    for (const option of layouts) option.setAttribute('aria-pressed', option === button);
    collection.dataset.layout = layout;
    const ordered = layout === 'list' ? byGroup : projects;
    collection.replaceChildren(...ordered.map(project => cards.get(project)));
    updateNavigation();
  };
}
updateNavigation();
