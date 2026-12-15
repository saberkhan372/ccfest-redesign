/* Host integration: page counts with GoatCounter (https://www.goatcounter.com). No cookies, no personal data kept.
   Every page loads this one file, including history/, which does not use the shared layout.
   CODE is the site code: the "ccfest" in https://ccfest.goatcounter.com. While it is empty nothing is loaded or sent.
   Only ccfest.rocks is counted, never a local or branch preview.
   To leave your own visits out, open https://ccfest.rocks/#toggle-goatcounter once in each browser you use. */
(() => {
  const CODE = 'ccfest';
  if (!CODE || location.hostname !== 'ccfest.rocks') return;
  const script = document.createElement('script');
  script.async = true;
  script.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`;
  // Pinned version: the browser refuses the file if it ever differs from the one checked on December 15, 2026.
  script.src = 'https://gc.zgo.at/count.v5.js';
  script.crossOrigin = 'anonymous';
  script.integrity = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
  document.head.append(script);
})();
