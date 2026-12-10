/* Preserve deep links into the service browser and reveal linked project notes. */
(() => {
  function openLinkedProject() {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.matches('details.fw-project, .fw-practices details')) {
      target.open = true;
    }
  }
  openLinkedProject();
  window.addEventListener('hashchange', openLinkedProject);
})();
