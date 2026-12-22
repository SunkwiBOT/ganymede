"use client";

import {
  Alert,
  Box,
  Button,
  Center,
  Stack,
  Text,
  useMantineTheme,
} from "@mantine/core";
import { useFullscreenDocument, useMediaQuery } from "@mantine/hooks";
import { IconAlertCircle, IconRefresh } from "@tabler/icons-react";
import { env } from "next-runtime-env";
import { useTranslations } from "next-intl";
import { useEffect } from "react";
import LiveStreamPlayer from "@/app/components/videos/LiveStreamPlayer";
import TemporaryLiveTitleBar from "@/app/components/videos/TemporaryLiveTitleBar";
import TwitchLiveChat from "@/app/components/videos/TwitchLiveChat";
import GanymedeLoadingText from "@/app/components/utils/GanymedeLoadingText";
import { useLivePlayback } from "@/app/hooks/useLivePlayback";
import useSettingsStore from "@/app/store/useSettingsStore";
import useTheaterModeStore from "@/app/store/useTheaterModeStore";
import classes from "./LivePage.module.css";

interface TwitchLivePageProps {
  login: string;
}

function resolvePlaybackURL(playbackURL: string): string {
  if (/^https?:\/\//i.test(playbackURL)) {
    return playbackURL;
  }

  const apiBase = (env("NEXT_PUBLIC_API_URL") ?? "").replace(/\/$/, "");
  const playbackPath = playbackURL.startsWith("/")
    ? playbackURL
    : `/${playbackURL}`;

  return `${apiBase}${playbackPath}`;
}

export default function TwitchLivePage({ login }: TwitchLivePageProps) {
  const t = useTranslations("LivePage");
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const { fullscreen } = useFullscreenDocument();
  const videoTheaterMode = useTheaterModeStore((state) => state.active);
  const setTheaterModeActive = useTheaterModeStore((state) => state.setActive);
  const hideChat = useSettingsStore((state) => state.hideChat);
  const chatOnLeft = useSettingsStore((state) => state.chatOnLeft);
  const { data, isPending, isError, refetch, isFetching } =
    useLivePlayback(login);

  const playerSrc = data?.playback_url
    ? resolvePlaybackURL(data.playback_url)
    : "";

  useEffect(() => {
    if (data?.title) {
      document.title = data.title;
    }
  }, [data?.title]);

  useEffect(() => {
    return () => setTheaterModeActive(false);
  }, [login, setTheaterModeActive]);

  if (isPending) {
    return <GanymedeLoadingText message={t("loadingPlayer")} />;
  }

  if (isError || !data || !playerSrc) {
    return (
      <Center className={classes.errorPage}>
        <Alert
          className={classes.error}
          color="red"
          icon={<IconAlertCircle size={20} />}
          title={t("unavailableTitle")}
        >
          <Stack gap="sm">
            <Text size="sm">{t("unavailableMessage")}</Text>
            <Button
              color="red"
              variant="light"
              loading={isFetching}
              leftSection={<IconRefresh size={16} />}
              onClick={() => refetch()}
            >
              {t("retry")}
            </Button>
          </Stack>
        </Alert>
      </Center>
    );
  }

  const showChat = !hideChat;

  return (
    <div>
      <Box
        className={
          isMobile
            ? classes.containerMobile
            : `${classes.container} ${
                chatOnLeft ? classes.containerChatOnLeft : ""
              }`
        }
      >
        <div
          className={
            isMobile
              ? undefined
              : showChat
                ? classes.leftColumn
                : classes.leftColumnNoChat
          }
        >
          <div
            className={
              isMobile
                ? undefined
                : videoTheaterMode || fullscreen
                  ? classes.videoPlayerTheaterMode
                  : classes.videoPlayer
            }
          >
            <LiveStreamPlayer login={data.login} src={playerSrc} />
          </div>
        </div>

        {showChat && (
          <div
            className={
              isMobile ? classes.chatColumnMobile : classes.rightColumn
            }
          >
            <div
              className={
                isMobile
                  ? undefined
                  : videoTheaterMode || fullscreen
                    ? classes.chatColumnTheaterMode
                    : classes.chatColumn
              }
            >
              <TwitchLiveChat login={data.login} />
            </div>
          </div>
        )}
      </Box>

      {!videoTheaterMode && (
        <TemporaryLiveTitleBar
          displayName={data.display_name || data.login}
          login={data.login}
          profileImageURL={data.profile_image_url}
          startedAt={data.started_at}
          title={data.title || data.display_name || data.login}
        />
      )}
    </div>
  );
}
