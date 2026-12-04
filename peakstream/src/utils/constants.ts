// PeakStream — Stream infrastructure constants
// Glasses push WebRTC (WHIP) to MediaMTX; viewers pull HLS from the same server.

export const STREAM_CONFIG = {
  // Your existing MediaMTX server
  MEDIAMTX_HOST: 'live.xsen.fun:8443',

  // WHIP ingest — glasses push to this HTTPS endpoint
  // MediaMTX path: /whip/{streamKey}
  whipUrl: (streamKey: string) =>
    `https://live.xsen.fun:8443/whip/${streamKey}`,

  // HLS playback — viewers watch from this URL
  hlsUrl: (streamKey: string) =>
    `https://live.xsen.fun:8443/hls/${streamKey}/index.m3u8`,

  // RTMP fallback ingest
  rtmpUrl: (streamKey: string) =>
    `rtmp://157.245.208.49:1935/live/${streamKey}`,

  // Keep-alive interval (ms) — glasses require ping every ~15s
  KEEP_ALIVE_INTERVAL_MS: 12000,

  // Scan timeout
  SCAN_TIMEOUT_MS: 15000,
} as const;

export const APP_CONFIG = {
  name: 'PeakStream',
  tagline: 'Purpose-Built Streaming for Mission-Driven People',
  version: '1.0.0',
  supportedModels: ['Mentra Live'],
} as const;

// Stream quality presets
export const STREAM_PRESETS = [
  { label: 'WebRTC (Low Latency)', protocol: 'whip' as const, recommended: true },
  { label: 'RTMP (Stable)', protocol: 'rtmp' as const, recommended: false },
  { label: 'SRT (Reliable)', protocol: 'srt' as const, recommended: false },
] as const;

export type StreamProtocol = 'whip' | 'rtmp' | 'srt';

// Video quality sent to the glasses at stream start (720p; bitrate in bits per second).
// Lower = holds up better on a weak hotspot or venue Wi-Fi.
export type StreamQuality = 'low' | 'normal' | 'high';
export const QUALITY_PRESETS: { id: StreamQuality; label: string; note: string; bitrate: number; fps: number }[] = [
  { id: 'low', label: 'LOW', note: '1.5 Mbps · weak signal', bitrate: 1_500_000, fps: 30 },
  { id: 'normal', label: 'NORMAL', note: '2.5 Mbps', bitrate: 2_500_000, fps: 30 },
  { id: 'high', label: 'HIGH', note: '4 Mbps · strong Wi-Fi', bitrate: 4_000_000, fps: 30 },
];
export const STREAM_WIDTH = 1280;
export const STREAM_HEIGHT = 720;
