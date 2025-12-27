function filterVideos(type, btn) {
  document.querySelectorAll('.filters button')
    .forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.card').forEach(card => {
    card.classList.remove('hide');
    if (type !== 'all' && !card.classList.contains(type)) {
      card.classList.add('hide');
    }
  });
}
