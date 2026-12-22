"use client";

import { useComputedColorScheme } from "@mantine/core";
import { useMounted } from "@/app/hooks/useMounted";
import classes from "./TwitchLiveChat.module.css";

interface TwitchLiveChatProps {
  login: string;
}

export default function TwitchLiveChat({ login }: TwitchLiveChatProps) {
  const mounted = useMounted();
  const computedColorScheme = useComputedColorScheme("dark", {
    getInitialValueInEffect: true,
  });

  // Twitch requires the embedding hostname, which only the browser knows.
  if (!mounted || !login) {
    return null;
  }

  const params = new URLSearchParams({ parent: window.location.hostname });
  if (computedColorScheme === "dark") {
    params.append("darkpopout", "");
  }

  return (
    <iframe
      className={classes.twitchChatEmbed}
      src={`https://www.twitch.tv/embed/${encodeURIComponent(login)}/chat?${params.toString()}`}
      title={`Twitch chat ${login}`}
    />
  );
}
