(() => {
  const nav = document.getElementById('nav'), story = document.getElementById('story'), solid = () => nav.classList.toggle('solid', story.getBoundingClientRect().bottom < 20);
  addEventListener('scroll', solid, { passive: true }); document.addEventListener('ronna:theme', solid);
  const go = () => { RonnaBody.mount(document.getElementById('body')); RonnaYangi.qur(); if (window.RonnaChang) { RonnaChang.qur(document.getElementById('body')); } solid(); };
  if (window.RonnaBody) go(); else document.addEventListener('DOMContentLoaded', go);
})();
