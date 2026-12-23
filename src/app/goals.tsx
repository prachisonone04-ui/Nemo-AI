
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type Goal = {
  id: string;
  name: string;
  target: number;
  saved: number;
};

export default function GoalsScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [saved, setSaved] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);

  const addGoal = () => {
    const targetAmount = Number(target);
    const savedAmount = Number(saved || "0");

    if (!name.trim() || !Number.isFinite(targetAmount) || targetAmount <= 0) {
      Alert.alert("Missing Details", "Enter a goal name and valid target amount.");
      return;
    }

    if (
      !Number.isFinite(savedAmount) ||
      savedAmount < 0 ||
      savedAmount > targetAmount
    ) {
      Alert.alert("Invalid Amount", "Saved amount must be between 0 and target amount.");
      return;
    }

    const newGoal: Goal = {
      id: Date.now().toString(),
      name: name.trim(),
      target: targetAmount,
      saved: savedAmount,
    };

    setGoals((previous) => [newGoal, ...previous]);
    setName("");
    setTarget("");
    setSaved("");
    Alert.alert("Success", "Your savings goal has been added!");
  };

  const updateSavings = (id: string) => {
    const amountText = goals.find((goal) => goal.id === id);
    if (!amountText) return;

    Alert.prompt?.(
      "Update Savings",
      "Enter your new total saved amount",
      (value) => {
        const newAmount = Number(value);

        if (
          !Number.isFinite(newAmount) ||
          newAmount < 0 ||
          newAmount > amountText.target
        ) {
          Alert.alert("Invalid Amount", "Enter an amount within your target.");
          return;
        }

        setGoals((previous) =>
          previous.map((goal) =>
            goal.id === id ? { ...goal, saved: newAmount } : goal
          )
        );
      },
      "plain-text"
    );
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Savings Goals 🎯</Text>
      <Text style={styles.subtitle}>
        Save today, achieve your dreams tomorrow.
      </Text>

      <View style={styles.form}>
        <Text style={styles.heading}>Create a New Goal</Text>

        <Text style={styles.label}>Goal Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Example: Buy a Laptop"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Target Amount (₹)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter target amount"
          keyboardType="decimal-pad"
          value={target}
          onChangeText={setTarget}
        />

        <Text style={styles.label}>Already Saved (₹)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter saved amount (optional)"
          keyboardType="decimal-pad"
          value={saved}
          onChangeText={setSaved}
        />

        <TouchableOpacity style={styles.addButton} onPress={addGoal}>
          <Text style={styles.addText}>+ Add Savings Goal</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>Your Goals</Text>

      {goals.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🌱</Text>
          <Text style={styles.emptyText}>No savings goals yet.</Text>
          <Text style={styles.emptySubtext}>
            Create your first goal and start saving!
          </Text>
        </View>
      ) : (
        goals.map((goal) => {
          const progress = Math.min((goal.saved / goal.target) * 100, 100);

          return (
            <View key={goal.id} style={styles.goalCard}>
              <Text style={styles.goalName}>🎯 {goal.name}</Text>

              <Text style={styles.goalAmount}>
                ₹{goal.saved.toFixed(2)} / ₹{goal.target.toFixed(2)}
              </Text>

              <View style={styles.progressBackground}>
                <View
                  style={[styles.progressFill, { width: `${progress}%` }]}
                />
              </View>

              <Text style={styles.progressText}>
                {progress.toFixed(0)}% completed
              </Text>

              <TouchableOpacity
                style={styles.updateButton}
                onPress={() => updateSavings(goal.id)}
              >
                <Text style={styles.updateText}>Update Savings</Text>
              </TouchableOpacity>
            </View>
          );
        })
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F8FF",
    padding: 20,
  },
  back: {
    color: "#208AEF",
    fontSize: 16,
    marginTop: 35,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#173B67",
    marginTop: 20,
  },
  subtitle: {
    color: "#718096",
    marginTop: 7,
    marginBottom: 20,
  },
  form: {
    backgroundColor: "white",
    borderRadius: 18,
    padding: 18,
    marginBottom: 25,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#173B67",
    marginBottom: 15,
  },
  label: {
    fontWeight: "600",
    color: "#173B67",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#DCE7F5",
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
  },
  addButton: {
    backgroundColor: "#208AEF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },
  addText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  empty: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyText: {
    color: "#173B67",
    fontWeight: "bold",
    marginTop: 10,
  },
  emptySubtext: {
    color: "#718096",
    marginTop: 5,
    textAlign: "center",
  },
  goalCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 15,
    marginBottom: 14,
  },
  goalName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#173B67",
  },
  goalAmount: {
    color: "#718096",
    marginTop: 12,
  },
  progressBackground: {
    height: 10,
    backgroundColor: "#E5EDF7",
    borderRadius: 10,
    marginTop: 12,
    overflow: "hidden",
  },
  progressFill: {
    height: 10,
    backgroundColor: "#16A36A",
    borderRadius: 10,
  },
  progressText: {
    color: "#16A36A",
    fontWeight: "bold",
    marginTop: 8,
  },
  updateButton: {
    backgroundColor: "#E1F0FF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 15,
  },
  updateText: {
    color: "#208AEF",
    fontWeight: "bold",
  },
});
