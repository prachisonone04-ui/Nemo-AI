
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

type Transaction = {
  id: string;
  type: "Income" | "Expense";
  amount: number;
  category: string;
  description: string;
};

export default function TransactionsScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [type, setType] = useState<"Income" | "Expense">("Expense");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const totalIncome = transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const saveTransaction = () => {
    const value = Number(amount);

    if (!amount || !category.trim() || !Number.isFinite(value) || value <= 0) {
      Alert.alert("Invalid Details", "Enter a valid amount and category.");
      return;
    }

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type,
      amount: value,
      category: category.trim(),
      description: description.trim(),
    };

    setTransactions((previous) => [newTransaction, ...previous]);

    setAmount("");
    setCategory("");
    setDescription("");

    Alert.alert("Success", `${type} added successfully!`);
  };

  const deleteTransaction = (id: string) => {
    setTransactions((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Money Tracker 💰</Text>
      <Text style={styles.subtitle}>Manage your income and expenses</Text>

      <View style={styles.summary}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Income</Text>
          <Text style={styles.income}>₹{totalIncome.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Expenses</Text>
          <Text style={styles.expense}>₹{totalExpense.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.heading}>Add Transaction</Text>

        <View style={styles.typeRow}>
          <TouchableOpacity
            style={[styles.typeButton, type === "Income" && styles.selectedIncome]}
            onPress={() => setType("Income")}
          >
            <Text style={styles.typeText}>+ Income</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.typeButton, type === "Expense" && styles.selectedExpense]}
            onPress={() => setType("Expense")}
          >
            <Text style={styles.typeText}>- Expense</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Amount (₹)"
          keyboardType="decimal-pad"
          value={amount}
          onChangeText={setAmount}
        />

        <TextInput
          style={styles.input}
          placeholder="Category (Food, Salary, Shopping...)"
          value={category}
          onChangeText={setCategory}
        />

        <TextInput
          style={styles.input}
          placeholder="Description (Optional)"
          value={description}
          onChangeText={setDescription}
        />

        <TouchableOpacity style={styles.saveButton} onPress={saveTransaction}>
          <Text style={styles.saveText}>Save Transaction</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.history}>
        <Text style={styles.heading}>Recent Transactions</Text>

        {transactions.length === 0 ? (
          <Text style={styles.empty}>No transactions added yet.</Text>
        ) : (
          transactions.map((item) => (
            <View style={styles.transaction} key={item.id}>
              <View style={{ flex: 1 }}>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.description}>
                  {item.description || item.type}
                </Text>
              </View>

              <Text
                style={item.type === "Income" ? styles.income : styles.expense}
              >
                {item.type === "Income" ? "+" : "-"}₹{item.amount.toFixed(2)}
              </Text>

              <TouchableOpacity onPress={() => deleteTransaction(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Available Balance</Text>
        <Text style={styles.balance}>
          ₹{(totalIncome - totalExpense).toFixed(2)}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EFF8FF",
    padding: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#075985",
    marginTop: 35,
  },
  subtitle: {
    color: "#64748B",
    marginTop: 5,
    marginBottom: 20,
  },
  summary: {
    flexDirection: "row",
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "white",
    padding: 18,
    borderRadius: 15,
  },
  summaryLabel: {
    color: "#64748B",
  },
  income: {
    color: "#059669",
    fontSize: 18,
    fontWeight: "bold",
  },
  expense: {
    color: "#DC2626",
    fontSize: 18,
    fontWeight: "bold",
  },
  form: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 18,
    marginTop: 22,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 15,
  },
  typeRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  typeButton: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
  },
  selectedIncome: {
    backgroundColor: "#A7F3D0",
  },
  selectedExpense: {
    backgroundColor: "#FECACA",
  },
  typeText: {
    fontWeight: "bold",
    color: "#0F172A",
  },
  input: {
    backgroundColor: "#F1F5F9",
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    color: "#0F172A",
  },
  saveButton: {
    backgroundColor: "#0284C7",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  saveText: {
    color: "white",
    fontWeight: "bold",
  },
  history: {
    marginTop: 25,
  },
  empty: {
    color: "#64748B",
    padding: 15,
  },
  transaction: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  category: {
    fontWeight: "bold",
    color: "#0F172A",
  },
  description: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 4,
  },
  delete: {
    color: "#DC2626",
    fontSize: 12,
  },
  balanceCard: {
    backgroundColor: "#075985",
    padding: 22,
    borderRadius: 16,
    marginVertical: 25,
  },
  balanceLabel: {
    color: "#DBEAFE",
  },
  balance: {
    color: "white",
    fontSize: 27,
    fontWeight: "bold",
    marginTop: 5,
  },
});
