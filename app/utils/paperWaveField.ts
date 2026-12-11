export interface RefractionSample {
  ox: number;
  oy: number;
  mag: number;
}

const COLS = 96;
const WAVE_C2 = 0.095;
const VEL_DAMPING = 0.932;
const HEIGHT_DECAY = 0.9985;
const CELL_CLAMP = 1.65;
const MAX_DISP = 8.5;
const REFRACT_GAIN = 11.5;

export const WAVE_STEP_MS = 22;
export const WAVE_SLEEP_THRESHOLD = 0.003;

export class PaperWaveField {
  private rows = 54;
  private prevBuf = new Float32Array(COLS * 54);
  private currBuf = new Float32Array(COLS * 54);
  private vw = 0;
  private vh = 0;

  maxEnergy = 0;
  renderAlpha = 1;

  resize(vw: number, vh: number) {
    this.vw = vw;
    this.vh = vh;
    this.rows = Math.max(48, Math.round(COLS * (vh / Math.max(vw, 1))));
    this.prevBuf = new Float32Array(COLS * this.rows);
    this.currBuf = new Float32Array(COLS * this.rows);
    this.maxEnergy = 0;
    this.renderAlpha = 1;
  }

  reset() {
    this.prevBuf.fill(0);
    this.currBuf.fill(0);
    this.maxEnergy = 0;
    this.renderAlpha = 1;
  }

  get isActive() {
    return this.maxEnergy >= WAVE_SLEEP_THRESHOLD;
  }

  injectImpulse(px: number, py: number, radiusCells: number, strength: number) {
    if (this.vw <= 0 || this.vh <= 0) return;

    const cx = (px / this.vw) * (COLS - 1);
    const cy = (py / this.vh) * (this.rows - 1);
    const rCeil = Math.ceil(radiusCells);
    const xMin = Math.max(1, Math.floor(cx - rCeil));
    const xMax = Math.min(COLS - 2, Math.ceil(cx + rCeil));
    const yMin = Math.max(1, Math.floor(cy - rCeil));
    const yMax = Math.min(this.rows - 2, Math.ceil(cy + rCeil));
    const r2 = radiusCells * radiusCells;

    const headroom = Math.max(0.18, 1 - this.maxEnergy * 0.55);
    const effectiveStrength = strength * headroom;

    for (let y = yMin; y <= yMax; y++) {
      const dy = y - cy;
      for (let x = xMin; x <= xMax; x++) {
        const dx = x - cx;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const w = Math.cos((Math.sqrt(d2) / radiusCells) * (Math.PI * 0.5));
          const idx = y * COLS + x;
          const delta = effectiveStrength * w * w;
          const nextCurr = Math.max(-CELL_CLAMP, Math.min(CELL_CLAMP, this.currBuf[idx]! + delta));
          const nextPrev = Math.max(-CELL_CLAMP, Math.min(CELL_CLAMP, this.prevBuf[idx]! + delta * 0.5));
          this.currBuf[idx] = nextCurr;
          this.prevBuf[idx] = nextPrev;
          const absNext = nextCurr < 0 ? -nextCurr : nextCurr;
          if (absNext > this.maxEnergy) this.maxEnergy = absNext;
        }
      }
    }
  }

  step() {
    const { rows, prevBuf, currBuf } = this;
    let peak = 0;

    for (let y = 1; y < rows - 1; y++) {
      const rowOff = y * COLS;
      for (let x = 1; x < COLS - 1; x++) {
        const i = rowOff + x;
        const c = currBuf[i]!;
        const p = prevBuf[i]!;
        const laplacian =
          currBuf[i - 1]! + currBuf[i + 1]! + currBuf[i - COLS]! + currBuf[i + COLS]! - 4 * c;
        let val = c * HEIGHT_DECAY + (c - p) * VEL_DAMPING + WAVE_C2 * laplacian;
        if (val > CELL_CLAMP) val = CELL_CLAMP;
        else if (val < -CELL_CLAMP) val = -CELL_CLAMP;
        prevBuf[i] = val;

        const absVal = val < 0 ? -val : val;
        const absVel = val > c ? val - c : c - val;
        const energy = absVal > absVel ? absVal : absVel;
        if (energy > peak) peak = energy;
      }
    }

    for (let x = 0; x < COLS; x++) {
      prevBuf[x] = 0;
      prevBuf[(rows - 1) * COLS + x] = 0;
    }
    for (let y = 0; y < rows; y++) {
      prevBuf[y * COLS] = 0;
      prevBuf[y * COLS + (COLS - 1)] = 0;
    }

    this.prevBuf = currBuf;
    this.currBuf = prevBuf;
    this.maxEnergy = peak;
  }

  private heightAt(idx: number): number {
    const p = this.prevBuf[idx]!;
    return p + (this.currBuf[idx]! - p) * this.renderAlpha;
  }

  sampleRefraction(x: number, y: number, out: RefractionSample) {
    if (!this.isActive || this.vw <= 0 || this.vh <= 0) {
      out.ox = 0;
      out.oy = 0;
      out.mag = 0;
      return;
    }

    const gx = Math.max(1, Math.min(COLS - 2.001, (x / this.vw) * (COLS - 1)));
    const gy = Math.max(1, Math.min(this.rows - 2.001, (y / this.vh) * (this.rows - 1)));
    const ix = Math.floor(gx);
    const iy = Math.floor(gy);
    const fx = gx - ix;
    const fy = gy - iy;

    const i00 = iy * COLS + ix;
    const i10 = i00 + 1;
    const i01 = i00 + COLS;
    const i11 = i01 + 1;

    const sx00 = (this.heightAt(i00 + 1) - this.heightAt(i00 - 1)) * 0.5;
    const sy00 = (this.heightAt(i00 + COLS) - this.heightAt(i00 - COLS)) * 0.5;
    const sx10 = (this.heightAt(i10 + 1) - this.heightAt(i10 - 1)) * 0.5;
    const sy10 = (this.heightAt(i10 + COLS) - this.heightAt(i10 - COLS)) * 0.5;
    const sx01 = (this.heightAt(i01 + 1) - this.heightAt(i01 - 1)) * 0.5;
    const sy01 = (this.heightAt(i01 + COLS) - this.heightAt(i01 - COLS)) * 0.5;
    const sx11 = (this.heightAt(i11 + 1) - this.heightAt(i11 - 1)) * 0.5;
    const sy11 = (this.heightAt(i11 + COLS) - this.heightAt(i11 - COLS)) * 0.5;

    const invFx = 1 - fx;
    const invFy = 1 - fy;
    const w00 = invFx * invFy;
    const w10 = fx * invFy;
    const w01 = invFx * fy;
    const w11 = fx * fy;

    const dhdx = sx00 * w00 + sx10 * w10 + sx01 * w01 + sx11 * w11;
    const dhdy = sy00 * w00 + sy10 * w10 + sy01 * w01 + sy11 * w11;

    out.ox = Math.tanh((dhdx * REFRACT_GAIN) / MAX_DISP) * MAX_DISP;
    out.oy = Math.tanh((dhdy * REFRACT_GAIN) / MAX_DISP) * MAX_DISP;
    out.mag = Math.sqrt(dhdx * dhdx + dhdy * dhdy);
  }
}
