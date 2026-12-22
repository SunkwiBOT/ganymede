import { Hotkey } from '@videojs/react';

export interface LivePlaybackHotkeysProps {
  disabled?: boolean | undefined;
  dvr?: boolean;
}

export function LivePlaybackHotkeys({ disabled = false, dvr = true }: LivePlaybackHotkeysProps = {}) {
  const seekDisabled = disabled || !dvr;
  return (
    <>
      <Hotkey disabled={disabled} keys="Space" action="togglePaused" />
      <Hotkey disabled={disabled} keys="k" action="togglePaused" />
      <Hotkey disabled={disabled} keys="m" action="toggleMuted" />
      {/* Seek keys match the VOD player. */}
      <Hotkey disabled={seekDisabled} keys="ArrowRight" action="seekStep" />
      <Hotkey disabled={seekDisabled} keys="ArrowLeft" action="seekStep" />
      <Hotkey disabled={seekDisabled} keys="l" action="seekStep" />
      <Hotkey disabled={seekDisabled} keys="j" action="seekStep" />
      <Hotkey disabled={disabled} keys="ArrowUp" action="volumeStep" />
      <Hotkey disabled={disabled} keys="ArrowDown" action="volumeStep" />
      <Hotkey disabled={seekDisabled} keys="0-9" action="seekToPercent" />
      {/* No End key; LIVE returns to the live edge. */}
      <Hotkey disabled={seekDisabled} keys="Home" action="seekToPercent" value={0} />
      {/* Playback speed. */}
      <Hotkey disabled={seekDisabled} keys=">" action="speedUp" />
      <Hotkey disabled={seekDisabled} keys="<" action="speedDown" />
    </>
  );
}
