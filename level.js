class Level extends AudioWorkletProcessor {
  sum = 0;
  n = 0;
  process(inputs) {
    const data = inputs[0]?.[0];
    if (data) {
      for (const v of data) this.sum += v * v;
      this.n += data.length;
      if (this.n >= sampleRate * 0.02) {
        this.port.postMessage({
          audioMs: (1000 * (currentFrame + data.length - this.n)) / sampleRate,
          rms: Math.sqrt(this.sum / this.n),
          sampleRate,
        });
        this.sum = this.n = 0;
      }
    }
    return true;
  }
}
registerProcessor("level", Level);
