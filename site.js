const copy = document.querySelector('.command button');
const command = document.querySelector('.command code');
const status = document.querySelector('[role="status"]');

copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(command.textContent);
    status.textContent = 'Copied';
  } catch {
    window.getSelection().selectAllChildren(command);
    status.textContent = 'Copy the selected text';
  }
});

const download = document.querySelector('#download');
const installers = [...document.querySelectorAll('[data-os]')];
const platform = navigator.userAgentData?.platform || navigator.platform;
const os = /^Win/i.test(platform) ? 'Windows'
  : /^Mac/i.test(platform) ? 'macOS'
  : /^Linux/i.test(platform) && !/Android/i.test(navigator.userAgent) ? 'Linux'
  : '';

function matchesInstaller(name, { os, arch }) {
  if (os === 'Windows') return /_x64-setup\.exe$/i.test(name);
  const extension = os === 'macOS' ? '.dmg' : '.AppImage';
  return name.endsWith('_' + arch + extension);
}

async function loadRelease() {
  const response = await fetch('https://api.github.com/repos/mahdyarief/tyller/releases/latest', {
    credentials: 'omit',
    referrerPolicy: 'no-referrer'
  });
  if (!response.ok) return;
  const { tag_name, assets } = await response.json();
  if (!/^v\d+\.\d+\.\d+$/.test(tag_name) || !Array.isArray(assets)) return;

  const base = download.href + '/download/' + tag_name + '/';
  document.querySelector('#version').textContent = tag_name;
  for (const link of installers) {
    const asset = assets.find(item =>
      item?.name?.startsWith('Tyller_') &&
      matchesInstaller(item.name, link.dataset) &&
      item.browser_download_url === base + item.name
    );
    if (asset) link.href = asset.browser_download_url;
  }

  if (!os) return;
  const arm = /arm|aarch64/i.test(navigator.userAgent);
  const arch = os === 'macOS' ? 'aarch64' : arm ? 'aarch64' : 'amd64';
  const preferred = installers.find(link =>
    link.dataset.os === os && (!link.dataset.arch || link.dataset.arch === arch)
  );
  if (preferred && preferred.href !== download.href) {
    download.href = preferred.href;
    download.lastElementChild.textContent = 'Download for ' + os;
    download.title = os + ' · ' + preferred.querySelector('small').textContent;
  }
}

async function loadStars() {
  const response = await fetch('https://api.github.com/repos/mahdyarief/tyller', {
    credentials: 'omit',
    referrerPolicy: 'no-referrer'
  });
  if (!response.ok) return;
  const { stargazers_count } = await response.json();
  if (!Number.isInteger(stargazers_count) || stargazers_count < 1) return;
  const stars = document.querySelector('#stars');
  stars.textContent = new Intl.NumberFormat('en', { notation: 'compact' }).format(stargazers_count);
  stars.hidden = false;
}
loadStars().catch(() => {
  // The button works without the count.
});

const track = document.querySelector('.tyller-track');
track.hidden = false;
loadRelease().catch(() => {
  // The original links point to the release list when the API is unavailable.
}).finally(() => {
  track.hidden = true;
});

if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('main > section:not(.hero), #features article, figure')
    .forEach(element => observer.observe(element));
}
