
import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { supabase } from "../lib/supabase";

export default function RootLayout() {
  const router = useRouter();
  const processedCode = useRef<string | null>(null);

  useEffect(() => {
    const handleDeepLink = async (url: string) => {
      try {
        const parsedUrl = Linking.parse(url);
        const code = parsedUrl.queryParams?.code;

        if (typeof code !== "string") {
          return;
        }

        if (processedCode.current === code) {
          return;
        }

        processedCode.current = code;

        const { error } =
          await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          processedCode.current = null;
          console.log("Recovery Error:", error.message);
          return;
        }

        router.replace("/reset-password");
      } catch (error) {
        console.log("Deep Link Error:", error);
      }
    };

    const subscription = Linking.addEventListener(
      "url",
      ({ url }) => {
        handleDeepLink(url);
      }
    );

    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => subscription.remove();
  }, [router]);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
