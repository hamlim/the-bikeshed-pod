const video = document.querySelector<HTMLVideoElement>(
  "#discussion video[data-playlist]",
);
if (video?.dataset.playlist) {
  const playlist = video.dataset.playlist;
  if (video.canPlayType("application/vnd.apple.mpegurl")) {
    video.src = playlist;
  } else {
    const { default: Hls } = await import("hls.js");
    if (Hls.isSupported()) {
      const player = new Hls();
      player.loadSource(playlist);
      player.attachMedia(video);
    }
  }
}
export {};
