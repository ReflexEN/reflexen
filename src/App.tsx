import { useEffect } from "react";
import { SettingsProvider } from "./hooks/useSettings";
import { ProgressProvider } from "./hooks/useProgress";
import { RouterProvider, useRouter } from "./router";
import { primeVoices } from "./lib/speech";
import { track } from "./lib/analytics";
import { Home } from "./screens/Home";
import { ContextView } from "./screens/ContextView";
import { PhraseDetail } from "./screens/PhraseDetail";
import { Drill } from "./screens/Drill";
import { Progress } from "./screens/Progress";
import { Settings } from "./screens/Settings";

function Screen() {
  const { route } = useRouter();
  switch (route.name) {
    case "home":
      return <Home />;
    case "context":
      return <ContextView id={route.id} />;
    case "phrase":
      return <PhraseDetail id={route.id} />;
    case "drill":
      return <Drill />;
    case "progress":
      return <Progress />;
    case "settings":
      return <Settings />;
    default:
      return <Home />;
  }
}

export default function App() {
  // Warm up the speech synthesis voice list (loads async in some browsers)
  // and record one session_start event for demand analytics.
  useEffect(() => {
    primeVoices();
    track("session_start");
  }, []);

  return (
    <SettingsProvider>
      <ProgressProvider>
        <RouterProvider>
          <Screen />
        </RouterProvider>
      </ProgressProvider>
    </SettingsProvider>
  );
}
