const AudioEngine = globalThis.AudioContext ?? globalThis.webkitAudioContext;

export class CaseAudio {
  constructor() {
    this.enabled = true;
    this.context = null;
  }

  unlock() {
    if (!this.enabled || !AudioEngine) return;
    try {
      this.context ??= new AudioEngine();
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
    } catch {
      this.enabled = false;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.unlock();
    else if (this.context?.state === 'running') this.context.suspend().catch(() => {});
  }

  tone(frequency, endFrequency, delay, length, volume, wave = 'sine') {
    const c = this.context;
    const start = c.currentTime + delay;
    const oscillator = c.createOscillator();
    const envelope = c.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + length);
    envelope.gain.setValueAtTime(.001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + Math.min(.025, length * .28));
    envelope.gain.exponentialRampToValueAtTime(.001, start + length);
    oscillator.connect(envelope).connect(c.destination);
    oscillator.start(start);
    oscillator.stop(start + length + .01);
  }

  play(event, value) {
    if (!this.enabled || !this.context) return;
    if (event === 'find') {
      const pitch = 440 * 1.122 ** (value - 1);
      this.tone(pitch, pitch, 0, .24, .11, 'triangle');
      this.tone(pitch * 1.5, pitch * 1.5, .083, .31, .085);
    } else if (event === 'hint') {
      this.tone(580, 380, 0, .42, .1);
      this.tone(930, 580, .18, .37, .05);
    } else if (event === 'miss') {
      this.tone(118, 49, 0, .19, .14, 'triangle');
    } else if (event === 'tick') {
      this.tone(value <= 5 ? 220 : 162, 78, 0, .115, .075, 'triangle');
      this.tone(112, 64, .17, .105, .05, 'sine');
    } else if (event === 'clear') {
      [392, 494, 587, 784, 988].forEach((pitch, index) => {
        this.tone(pitch, pitch, .2 + index * .11, .42, .085, 'triangle');
      });
    }
  }
}
