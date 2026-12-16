document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
      link.target === '_blank') {
    return;
  }

  const destination = new URL(link.href, window.location.href);
  if (destination.origin !== window.location.origin ||
      destination.pathname === window.location.pathname) {
    return;
  }

  event.preventDefault();
  document.body.classList.add('page-leaving');
  window.setTimeout(() => window.location.assign(destination.href), 260);
});
