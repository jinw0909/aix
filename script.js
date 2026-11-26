const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const desktopBreakpoint = window.matchMedia('(min-width: 1024px)');

let previousFocus;

function setMenu(open, restoreFocus = false) {
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);

  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute(
      'aria-label',
      open ? '메뉴 닫기' : '메뉴 열기'
  );

  document.querySelector('main').inert = open;
  document.querySelector('footer').inert = open;

  if (open) {
    previousFocus = document.activeElement;
    mobileMenu.querySelector('a').focus();
  } else if (restoreFocus) {
    previousFocus?.focus();
  }
}

// 햄버거 메뉴
menuButton.addEventListener('click', () => {
  setMenu(mobileMenu.hidden, !mobileMenu.hidden);
});

// 모바일 메뉴 클릭
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    setMenu(false);

    if (!link.hash) return;

    const target = document.getElementById(link.hash.slice(1));

    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  });
});

// DAKS 페이지의 지정된 섹션으로 이동
document.querySelectorAll('a[data-scroll-target]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return;

    event.preventDefault();

    sessionStorage.setItem(
        'pendingScrollTarget',
        link.dataset.scrollTarget
    );

    window.location.href = link.href;
  });
});

// 키보드 접근성
document.addEventListener('keydown', event => {
  if (mobileMenu.hidden) return;

  if (event.key === 'Escape') {
    setMenu(false, true);
    return;
  }

  if (event.key !== 'Tab') return;

  const focusable = [
    menuButton,
    ...mobileMenu.querySelectorAll('a')
  ];

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

// 데스크톱 전환 시 모바일 메뉴 닫기
desktopBreakpoint.addEventListener('change', event => {
  if (event.matches) setMenu(false);
});

// 지도 이동
document.querySelector('.map-link')?.addEventListener('click', () => {
  const map = document.querySelector('#coex-map');

  map?.focus({ preventScroll: true });

  document.querySelector('#venue-map')?.scrollIntoView({
    block: 'center',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth'
  });
});

document.addEventListener("click", event => {
  const link = event.target.closest("a[data-scroll-top]");

  if (!link || event.defaultPrevented) return;

  if (event.ctrlKey || event.metaKey ||
      event.shiftKey || event.altKey) return;

  event.preventDefault();

  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth"
  });
});