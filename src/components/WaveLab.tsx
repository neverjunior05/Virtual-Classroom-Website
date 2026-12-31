import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

interface WaveLabProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

export function WaveLab({ theme = 'dark', compact = false }: WaveLabProps) {
  const [freq1, setFreq1] = useState(2.0);
  const [freq2, setFreq2] = useState(2.0);
  const [phaseDeg, setPhaseDeg] = useState(60);
  const [amp, setAmp] = useState(0.8);
  const [playing, setPlaying] = useState(true);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      setTime((prev) => prev + dt * 1.6);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  const width = 680;
  const height = compact ? 220 : 250;
  const midY = height / 2;
  const scaleY = compact ? 42 : 48;

  const { path1, path2, pathSum, peakRatio } = useMemo(() => {
    const samples = 180;
    const phaseRad = (phaseDeg * Math.PI) / 180;
    let maxSum = 0;

    const pts1: string[] = [];
    const pts2: string[] = [];
    const ptsSum: string[] = [];

    for (let i = 0; i <= samples; i++) {
      const xRatio = i / samples;
      const x = xRatio * width;
      const angle = xRatio * Math.PI * 2;
      const y1 = Math.sin(angle * freq1 - time) * amp;
      const y2 = Math.sin(angle * freq2 - time + phaseRad) * amp;
      const ySum = y1 + y2;

      if (Math.abs(ySum) > maxSum) maxSum = Math.abs(ySum);

      pts1.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(midY - y1 * scaleY).toFixed(1)}`);
      pts2.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(midY - y2 * scaleY).toFixed(1)}`);
      ptsSum.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(midY - ySum * scaleY * 0.56).toFixed(1)}`);
    }

    const ratio = amp > 0 ? Math.min(100, Math.round((maxSum / (amp * 2)) * 100)) : 0;
    return {
      path1: pts1.join(' '),
      path2: pts2.join(' '),
      pathSum: ptsSum.join(' '),
      peakRatio: ratio,
    };
  }, [amp, freq1, freq2, midY, phaseDeg, scaleY, time]);

  const handleReset = () => {
    setFreq1(2.0);
    setFreq2(2.0);
    setPhaseDeg(60);
    setAmp(0.8);
    setTime(0);
    setPlaying(true);
  };

  const interferenceLabel =
    Math.abs(freq1 - freq2) > 0.15
      ? 'Beat Modulation Active'
      : peakRatio >= 85
      ? 'Constructive Interference'
      : peakRatio <= 25
      ? 'Destructive Cancellation'
      : 'Partial Superposition';

  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col h-full ${
        isDark ? 'text-white' : 'text-[#111726]'
      }`}
    >
      {/* Top Status & Playback Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-current/10">
        <div>
          <p className="text-xs font-mono tracking-tight opacity-70 mb-0.5">
            y(x, t) = A sin(k₁x − ωt) + A sin(k₂x − ωt + φ)
          </p>
          <p className="text-sm font-medium flex items-center gap-2">
            <span>{interferenceLabel}</span>
            <span aria-hidden="true" className="opacity-40">·</span>
            <span className="font-mono tabular-nums opacity-80">
              {peakRatio}% peak sum
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-white'
                : 'bg-[#ECEFF3] hover:bg-[#DFE5ED] text-[#111726]'
            }`}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDark
                ? 'bg-white/10 hover:bg-white/15 text-white'
                : 'bg-[#ECEFF3] hover:bg-[#DFE5ED] text-[#111726]'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live SVG Wave Coordinate Canvas */}
      <div
        className={`relative mt-4 rounded-lg overflow-hidden border ${
          isDark
            ? 'bg-[#090D16] border-white/10 stage-dot-bg'
            : 'bg-[#F8FAFC] border-[#E0E5EC] studio-grid-bg'
        }`}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block"
          aria-label="Live dual wave interference graph"
        >
          {/* Equilibrium axis */}
          <line
            x1={0}
            y1={midY}
            x2={width}
            y2={midY}
            stroke={isDark ? 'rgba(255,255,255,0.16)' : 'rgba(17,23,38,0.15)'}
            strokeWidth={1}
            strokeDasharray="4 4"
          />

          {/* Component wave 1 */}
          <path
            d={path1}
            fill="none"
            stroke={isDark ? '#60A5FA' : '#1D4ED8'}
            strokeOpacity={0.55}
            strokeWidth={1.75}
          />

          {/* Component wave 2 */}
          <path
            d={path2}
            fill="none"
            stroke={isDark ? '#F59E0B' : '#D97706'}
            strokeOpacity={0.65}
            strokeWidth={1.75}
          />

          {/* Resultant superposition wave */}
          <path
            d={pathSum}
            fill="none"
            stroke={isDark ? '#FFFFFF' : '#111726'}
            strokeWidth={2.5}
          />
        </svg>

        <div className="flex flex-wrap items-center gap-4 px-4 py-2.5 text-xs border-t border-current/10">
          <span className="inline-flex items-center gap-1.5">
            <span className={`w-3 h-[2px] inline-block ${isDark ? 'bg-[#60A5FA]' : 'bg-[#1D4ED8]'}`} />
            <span className="opacity-80">Wave 1</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={`w-3 h-[2px] inline-block ${isDark ? 'bg-[#F59E0B]' : 'bg-[#D97706]'}`} />
            <span className="opacity-80">Wave 2</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className={`w-3 h-[2.5px] inline-block ${isDark ? 'bg-white' : 'bg-[#111726]'}`} />
            <span className="opacity-95 font-medium">Resultant Sum</span>
          </span>
        </div>
      </div>

      {/* Parameter Control Sliders */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
        <label className="block">
          <div className="flex justify-between text-xs mb-2">
            <span className="opacity-75">Frequency 1</span>
            <span className="font-mono tabular-nums font-medium">{freq1.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={4.0}
            step={0.1}
            value={freq1}
            onChange={(e) => setFreq1(parseFloat(e.target.value))}
            className={`w-full ${isDark ? 'cadence-slider-dark' : 'cadence-slider'}`}
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-2">
            <span className="opacity-75">Frequency 2</span>
            <span className="font-mono tabular-nums font-medium">{freq2.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={4.0}
            step={0.1}
            value={freq2}
            onChange={(e) => setFreq2(parseFloat(e.target.value))}
            className={`w-full ${isDark ? 'cadence-slider-dark' : 'cadence-slider'}`}
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-2">
            <span className="opacity-75">Phase Shift</span>
            <span className="font-mono tabular-nums font-medium">{phaseDeg}°</span>
          </div>
          <input
            type="range"
            min={0}
            max={360}
            step={5}
            value={phaseDeg}
            onChange={(e) => setPhaseDeg(parseInt(e.target.value, 10))}
            className={`w-full ${isDark ? 'cadence-slider-dark' : 'cadence-slider'}`}
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-2">
            <span className="opacity-75">Amplitude</span>
            <span className="font-mono tabular-nums font-medium">{amp.toFixed(2)} m</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.2}
            step={0.05}
            value={amp}
            onChange={(e) => setAmp(parseFloat(e.target.value))}
            className={`w-full ${isDark ? 'cadence-slider-dark' : 'cadence-slider'}`}
          />
        </label>
      </div>
    </div>
  );
}
