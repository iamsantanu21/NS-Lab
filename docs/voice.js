// "Listen": plays the recorded explanation of each step, labs/NN/audio/<language>/<clip>.mp3
// Clips are i1, i2... for the "understand first" scenes and s1, s2... for the steps. A lab with clips has audio: true.
const CLIPS = 6;   // raise this after making clips again, so browsers do not play the old ones
const voice = {
  on: false, el: new Audio(), failed: false, held: false,
  busy() { return this.on && !this.failed && !this.el.paused && !this.el.ended; },
  // How long the clip is at normal speed, in milliseconds. 0 when the voice is off or the length is not known yet.
  time() { return this.on && !this.failed && this.el.duration > 0 && isFinite(this.el.duration) ? this.el.duration * 1000 + 500 : 0; },
  say() {   // start the clip of the step on screen
    if (!this.on || !lab?.audio || step === null) return;
    this.failed = this.held = false;
    this.draw();
    this.el.src = `${dir}audio/${pref.lang}/${step < 0 ? "i" + (step + ideas() + 1) : "s" + (step + 1)}.mp3?${CLIPS}`;
    this.el.playbackRate = this.el.defaultPlaybackRate = speed;
    this.go();
  },
  go() { this.el.play().catch(e => { if (e.name !== "AbortError") { this.failed = true; this.draw(); } }); },
  stop() { this.held = false; this.el.pause(); },
  set(on) {
    this.on = on; this.failed = false;
    if (on) { clock = 0; this.say(); } else this.stop();
    this.draw();
  },
  draw() {
    const b = $("#listen"); if (!b) return;
    b.innerHTML = (this.on ? icon.hush : icon.voice) + `<span>${this.failed ? T.noVoice : this.on ? T.hush : T.listen}</span>`;
    b.setAttribute("aria-pressed", this.on);
  },
  // An open window on the page holds the voice until it is closed.
  hold(shut) {
    if (shut && this.busy()) { this.el.pause(); this.held = true; }
    else if (!shut && this.held) { this.held = false; if (this.on && lab) this.go(); }
  }
};
voice.el.preload = "auto"; voice.el.preservesPitch = true;
voice.el.addEventListener("error", () => { if (voice.on) { voice.failed = true; voice.draw(); } });
