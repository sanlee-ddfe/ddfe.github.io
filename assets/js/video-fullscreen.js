// "Full screen" button for YouTube Shorts (the embedded Shorts player has no fullscreen control).
// Enlarges the player where the browser allows it; otherwise (e.g. iPhone) the link opens the Short on YouTube.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('.video-fs');
  if (!a) return;
  var frame = a.closest('.video').querySelector('.video-frame');
  var req = frame.requestFullscreen || frame.webkitRequestFullscreen;
  if (!req || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) return;
  e.preventDefault();
  try {
    var p = req.call(frame);
    if (p && p.catch) p.catch(function () { window.open(a.href, '_blank', 'noopener'); });
  } catch (err) { window.open(a.href, '_blank', 'noopener'); }
});
