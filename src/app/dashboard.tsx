
import { useRouter } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { supabase } from "../lib/supabase";

export default function DashboardScreen() {
  const router = useRouter();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Prachi 👋</Text>
          <Text style={styles.subtitle}>Welcome to Nemo Finance</Text>
        </View>
        <Text style={styles.mascot}>🐬</Text>
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.cardLabel}>Total Balance</Text>
        <Text style={styles.balance}>₹0.00</Text>
        <Text style={styles.cardNote}>
          Your financial journey starts here
        </Text>
      </View>

      <View style={styles.row}>
        <View style={styles.smallCard}>
          <Text style={styles.icon}>📈</Text>
          <Text style={styles.cardLabel}>Income</Text>
          <Text style={styles.amount}>₹0</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.icon}>💸</Text>
          <Text style={styles.cardLabel}>Expenses</Text>
          <Text style={styles.amount}>₹0</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your Finance Tools</Text>

      <TouchableOpacity
        style={styles.featureCard}
        onPress={() => router.push("/transactions")}
      >
        <Text style={styles.featureIcon}>💰</Text>
        <View>
          <Text style={styles.featureTitle}>
            Track Income & Expenses
          </Text>
          <Text style={styles.featureSubtitle}>
            Manage your daily money
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.featureCard}
        onPress={() => router.push("/transactions")}
      >
        <Text style={styles.featureIcon}>🎯</Text>
        <View>
          <Text style={styles.featureTitle}>Savings Goals</Text>
          <Text style={styles.featureSubtitle}>
            Save for your dreams
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.featureCard}
    onPress={() => router.push("/chat")}
      >
        <Text style={styles.featureIcon}>🐬</Text>
        <View>
          <Text style={styles.featureTitle}>Ask Nemo AI</Text>
          <Text style={styles.featureSubtitle}>
            Your personal finance assistant
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F8FF",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
    marginBottom: 25,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#173B67",
  },
  subtitle: {
    color: "#718096",
    marginTop: 5,
  },
  mascot: {
    fontSize: 45,
  },
  balanceCard: {
    backgroundColor: "#208AEF",
    borderRadius: 20,
    padding: 25,
    marginBottom: 18,
  },
  cardLabel: {
    color: "#718096",
    fontSize: 14,
  },
  balance: {
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    marginVertical: 10,
  },
  cardNote: {
    color: "#EAF4FF",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  smallCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 16,
    padding: 18,
  },
  icon: {
    fontSize: 25,
    marginBottom: 10,
  },
  amount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#173B67",
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#173B67",
    marginTop: 28,
    marginBottom: 15,
  },
  featureCard: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  featureIcon: {
    fontSize: 30,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#173B67",
  },
  featureSubtitle: {
    fontSize: 12,
    color: "#718096",
    marginTop: 5,
  },
  logoutButton: {
    backgroundColor: "#173B67",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 40,
  },
  logoutText: {
    color: "white",
    fontWeight: "bold",
  },
});
