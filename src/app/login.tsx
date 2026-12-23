
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("prachisonone04@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing Details", "Enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        Alert.alert("Login Failed", error.message);
        return;
      }

      if (data.session) {
        router.replace("/dashboard");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!email.trim() || password.length < 6) {
      Alert.alert(
        "Invalid Details",
        "Enter a valid email and password with at least 6 characters."
      );
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (error) {
        Alert.alert("Signup Failed", error.message);
        return;
      }

      if (data.session) {
        router.replace("/dashboard");
      } else {
        Alert.alert("Verify Email", "Check your email for confirmation.");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email.trim()) {
      Alert.alert("Email Required", "Please enter your email address first.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: "nemoai://reset-password",
        }
      );

      if (error) {
        Alert.alert("Reset Failed", error.message);
        return;
      }

      Alert.alert(
        "Reset Email Sent",
        "Please check your email and open the password reset link on your device."
      );
    } catch (error: any) {
      Alert.alert("Error", error.message || "Unable to send reset email.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = () => {
    router.replace("/dashboard");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.mascot}>🐬</Text>

        <Text style={styles.title}>Welcome to Nemo</Text>
        <Text style={styles.subtitle}>
          Your Personal AI Finance Companion
        </Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Login to your account</Text>

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Enter email"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            secureTextEntry
          />

          <TouchableOpacity
            onPress={handleForgotPassword}
            disabled={loading}
          >
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signupButton}
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.signupText}>Create New Account</Text>
          </TouchableOpacity>

          <View style={styles.separator}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity
            style={styles.demoButton}
            onPress={handleDemo}
            activeOpacity={0.8}
          >
            <Text style={styles.demoText}>🐬 Continue as Demo</Text>
          </TouchableOpacity>

          <Text style={styles.demoNote}>
            Demo Mode · No account required
          </Text>
        </View>

        <Text style={styles.footer}>
          Manage your money smarter with Nemo AI.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF7FF",
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  mascot: {
    fontSize: 65,
    textAlign: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#075985",
    textAlign: "center",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 22,
    elevation: 4,
  },
  heading: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F1F5F9",
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    marginBottom: 18,
    color: "#0F172A",
  },
  forgot: {
    color: "#0284C7",
    textAlign: "right",
    fontWeight: "600",
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: "#0284C7",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupButton: {
    borderWidth: 1,
    borderColor: "#0284C7",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 14,
  },
  signupText: {
    color: "#0284C7",
    fontWeight: "bold",
  },
  separator: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#CBD5E1",
  },
  orText: {
    marginHorizontal: 12,
    color: "#64748B",
  },
  demoButton: {
    backgroundColor: "#0F766E",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  demoText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
  demoNote: {
    color: "#64748B",
    fontSize: 12,
    textAlign: "center",
    marginTop: 10,
  },
  footer: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 25,
    fontSize: 13,
  },
});
