
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Linking,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function ResetPasswordScreen() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const handleRecoveryLink = async (url: string) => {
      try {
        const hash = url.split("#")[1];
        const query = url.split("?")[1]?.split("#")[0];

        const params = new URLSearchParams(
          hash || query || ""
        );

        const accessToken = params.get("access_token");
        const refreshToken = params.get("refresh_token");
        const type = params.get("type");

        if (
          type === "recovery" &&
          accessToken &&
          refreshToken
        ) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) {
            Alert.alert("Recovery Error", error.message);
            return;
          }

          if (isMounted) setSessionReady(true);
        } else {
          const { data } = await supabase.auth.getSession();

          if (data.session && isMounted) {
            setSessionReady(true);
          }
        }
      } catch {
        Alert.alert("Error", "Unable to verify reset link.");
      }
    };

    const subscription = Linking.addEventListener(
      "url",
      ({ url }) => {
        handleRecoveryLink(url);
      }
    );

    Linking.getInitialURL().then((url) => {
      if (url) {
        handleRecoveryLink(url);
      } else {
        supabase.auth.getSession().then(({ data }) => {
          if (data.session && isMounted) {
            setSessionReady(true);
          }
        });
      }
    });

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);

  const handleUpdatePassword = async () => {
    if (!sessionReady) {
      Alert.alert(
        "Session Missing",
        "Please open the password reset link again."
      );
      return;
    }

    if (password.length < 6) {
      Alert.alert(
        "Weak Password",
        "Password must be at least 6 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password Mismatch",
        "Both passwords must match."
      );
      return;
    }

    try {
      setLoading(true);

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        Alert.alert("Error", error.message);
        return;
      }

      Alert.alert(
        "Success",
        "Password updated successfully!",
        [
          {
            text: "Login",
            onPress: () => router.replace("/login"),
          },
        ]
      );
    } catch {
      Alert.alert("Error", "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.mascot}>🐬</Text>

      <Text style={styles.title}>Reset Password</Text>

      <Text style={styles.subtitle}>
        Create a new password for your Nemo account.
      </Text>

      {!sessionReady && (
        <Text style={styles.warning}>
          Please open your password reset link to continue.
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="New Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm New Password"
        secureTextEntry
        value={confirmPassword}
        onChangeText={setConfirmPassword}
      />

      <TouchableOpacity
        style={[
          styles.button,
          (!sessionReady || loading) && styles.disabledButton,
        ]}
        onPress={handleUpdatePassword}
        disabled={!sessionReady || loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Updating..." : "Update Password"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F8FF",
    justifyContent: "center",
    padding: 25,
  },
  mascot: {
    fontSize: 65,
    textAlign: "center",
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#173B67",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#718096",
    textAlign: "center",
    marginVertical: 15,
  },
  warning: {
    color: "#C07820",
    textAlign: "center",
    marginTop: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE7F5",
    borderRadius: 12,
    padding: 15,
    marginTop: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#208AEF",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25,
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
