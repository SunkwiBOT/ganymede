import type { ComponentProps } from 'react';

import { AudioTrackMenu } from '@/components/videojs/ui/audio-track-menu';
import { PlaybackRateSubmenu } from '@/components/videojs/ui/playback-rate-submenu';
import { QualityMenu } from '@/components/videojs/ui/quality-menu';
import { SettingsMenu } from '@/components/videojs/ui/settings-menu';

export interface LiveVideoSettingsMenuProps extends Omit<NonNullable<ComponentProps<typeof SettingsMenu>>, 'children'> {
  dvr?: boolean;
}

// Live settings; speed needs the player's playbackRate feature.
export function LiveVideoSettingsMenu({ dvr = true, ...props }: LiveVideoSettingsMenuProps = {}) {
  return (
    <SettingsMenu {...props}>
      <QualityMenu />
      <AudioTrackMenu />
      {dvr && <PlaybackRateSubmenu />}
    </SettingsMenu>
  );
}
