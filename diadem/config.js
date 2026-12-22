// Contact details shown on index.html, privacy.html and terms.html. Edit them here only.
const SITE = {
  publisher: 'Nguyen Van Hung',
  email: 'hungnguyen.dev99@gmail.com',
  address: 'Cau Giay, Ha Noi, Vietnam',
  // Date of the last change to the legal pages, as YYYY-MM-DD. Each language writes it in its own way.
  updated: '2026-12-22',
};

// No need to edit below. Fills every element marked data-fill="<name>". The text already in the pages is only a
// fallback for readers without JavaScript.
for (const element of document.querySelectorAll('[data-fill]')) {
  const name = element.dataset.fill;
  element.textContent = SITE[name];
  if (name === 'email') element.href = `mailto:${SITE.email}`;
  if (name === 'updated') {
    const vietnamese = element.closest('[lang]').lang === 'vi';
    element.dateTime = SITE.updated;
    element.textContent = new Date(SITE.updated).toLocaleDateString(vietnamese ? 'vi-VN' : 'en-US', {
      day: 'numeric',
      month: vietnamese ? 'numeric' : 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  }
}
