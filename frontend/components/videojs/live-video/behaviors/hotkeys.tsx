import { Hotkey } from '@videojs/react';

import { LivePlaybackHotkeys } from './live-playback-hotkeys';

export interface LiveVideoHotkeysProps {
  disabled?: boolean | undefined;
  dvr?: boolean;
}

export function LiveVideoHotkeys({ disabled = false, dvr = true }: LiveVideoHotkeysProps = {}) {
  return (
    <>
      <LivePlaybackHotkeys disabled={disabled} dvr={dvr} />
      <Hotkey disabled={disabled} keys="f" action="toggleFullscreen" />
      <Hotkey disabled={disabled} keys="c" action="toggleSubtitles" />
      <Hotkey disabled={disabled} keys="i" action="togglePictureInPicture" />
    </>
  );
}
