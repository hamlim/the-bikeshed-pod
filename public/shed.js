const shuffle = document.querySelector("#shuffle");
if (shuffle) {
  shuffle.hidden = false;
  shuffle.onclick = () => {
    const paths = JSON.parse(shuffle.dataset.paths);
    location.assign(paths[Math.floor(Math.random() * paths.length)]);
  };
}
const play = document.querySelector("[data-audio]");
if (play) {
  const button = document.createElement("button");
  button.className = play.className;
  button.innerHTML = play.innerHTML;
  play.replaceWith(button);
  button.onclick = () => {
    const audio = new Audio(play.dataset.audio);
    audio.controls = true;
    audio.setAttribute("aria-label", "Latest episode");
    button.replaceWith(audio);
    audio.focus();
    audio.play().catch(() => {
      audio.replaceWith(play);
      play.textContent = "Open latest episode";
      play.focus();
    });
  };
}
