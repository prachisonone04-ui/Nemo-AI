
import { useRouter } from "expo-router";
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.mascot}>
        <Text style={styles.mascotEmoji}>🐬</Text>
      </View>

      <Text style={styles.logo}>NEMO</Text>
      <Text style={styles.tagline}>
        YOUR AI MONEY COMPANION
      </Text>

      <Text style={styles.heading}>
        Your money,{"\n"}your future.
      </Text>

      <Text style={styles.description}>
        Make smarter financial decisions with Nemo.
        Let's build a better financial future together.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/login")}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>
          Get Started →
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Smart money. Stress-free life. 💙
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071B35",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 28,
  },
  mascot: {
    width: 125,
    height: 125,
    borderRadius: 65,
    backgroundColor: "#123D62",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  mascotEmoji: {
    fontSize: 75,
  },
  logo: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
    letterSpacing: 8,
  },
  tagline: {
    color: "#64D9E8",
    fontSize: 12,
    letterSpacing: 2,
    marginTop: 8,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 38,
    fontWeight: "bold",
    textAlign: "center",
    lineHeight: 46,
    marginTop: 50,
  },
  description: {
    color: "#B7C9D9",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
    marginTop: 18,
  },
  button: {
    backgroundColor: "#4DD5D0",
    paddingVertical: 18,
    width: "100%",
    borderRadius: 16,
    alignItems: "center",
    marginTop: 35,
  },
  buttonText: {
    color: "#071B35",
    fontSize: 17,
    fontWeight: "bold",
  },
  footer: {
    color: "#8198AE",
    fontSize: 12,
    marginTop: 35,
  },
});