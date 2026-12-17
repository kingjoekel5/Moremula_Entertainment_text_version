
/* Moremula Entertainment booking form — Tally + Google Sheets. */
const MOREMULA_TALLY_EMBED_URL = "https://tally.so/embed/db6Gaq?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

(() => {
  const notice = document.getElementById('booking-setup-notice');
  const frameWrap = document.getElementById('tally-frame-wrap');
  const frame = document.getElementById('tally-booking-frame');
  const fallback = document.getElementById('booking-form-fallback');
  const openLink = document.getElementById('tally-open-link');

  if (!frame || !frameWrap || !notice) return;

  const embedUrl = MOREMULA_TALLY_EMBED_URL.trim();
  const validTallyUrl = /^https:\/\/tally\.so\/(embed|r)\/[A-Za-z0-9]+(?:[/?#].*)?$/i.test(embedUrl);

  if (!validTallyUrl) return;

  frame.style.display = "block";
  frame.style.width = "100%";
  frame.style.maxWidth = "100%";
  frame.style.minWidth = "0";
  frame.style.border = "0";

  frameWrap.style.width = "100%";
  frameWrap.style.maxWidth = "100%";

  frame.src = embedUrl;
  frameWrap.hidden = false;
  notice.hidden = true;

  if (fallback && openLink) {
    openLink.href = "https://tally.so/r/db6Gaq";
    fallback.hidden = false;
  }
})();
