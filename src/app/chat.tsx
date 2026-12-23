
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

type Message = {
  id: string;
  text: string;
  sender: "user" | "nemo";
};

const API_URL = "http://10.148.221.89:5000/api/chat";
// Demo financial data for the current test
const FINANCIAL_DATA = {
  income: 10000,
  expenses: 2000,
  balance: 8000,
};

export default function ChatScreen() {
  const router = useRouter();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi Prachi! 👋 I'm Nemo, your personal finance companion. How can I help you today?",
      sender: "nemo",
    },
  ]);

  const sendMessage = async (suggestedText?: string) => {
    const text = (suggestedText ?? input).trim();

    if (!text || loading) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now().toString(),
        text,
        sender: "user",
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          financialData: FINANCIAL_DATA,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Nemo could not respond."
        );
      }

      if (!data.reply) {
        throw new Error("Empty response from Nemo.");
      }

      setMessages((previous) => [
        ...previous,
        {
          id: (Date.now() + 1).toString(),
          text: data.reply,
          sender: "nemo",
        },
      ]);

    } catch (error) {
      console.log("Nemo Chat Error:", error);

      Alert.alert(
        "Nemo Connection Error",
        error instanceof Error
          ? error.message
          : "Please check your backend connection."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <Text style={styles.mascot}>🐬</Text>
          <View>
            <Text style={styles.title}>Nemo AI</Text>
            <Text style={styles.online}>
              Your Finance Companion
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeEmoji}>🐬</Text>
          <Text style={styles.welcomeTitle}>
            Hello Prachi!
          </Text>
          <Text style={styles.welcomeText}>
            I'm here to help you understand and manage your money.
          </Text>
        </View>

        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageRow,
              message.sender === "user"
                ? styles.userRow
                : styles.nemoRow,
            ]}
          >
            {message.sender === "nemo" && (
              <Text style={styles.smallMascot}>🐬</Text>
            )}

            <View
              style={[
                styles.messageBubble,
                message.sender === "user"
                  ? styles.userBubble
                  : styles.nemoBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  message.sender === "user" &&
                    styles.userMessageText,
                ]}
              >
                {message.text}
              </Text>
            </View>
          </View>
        ))}

        {loading && (
          <View style={styles.loadingRow}>
            <Text style={styles.smallMascot}>🐬</Text>
            <View style={styles.loadingBubble}>
              <ActivityIndicator color="#173B67" />
              <Text style={styles.loadingText}>
                Nemo is thinking...
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.financeInfo}>
        <Text style={styles.financeText}>
          💰 Income ₹10,000
        </Text>
        <Text style={styles.financeText}>
          💸 Expenses ₹2,000
        </Text>
        <Text style={styles.financeText}>
          🏦 Balance ₹8,000
        </Text>
      </View>

      <View style={styles.suggestions}>
        <TouchableOpacity
          style={styles.suggestion}
          onPress={() =>
            sendMessage("How can I save money with my current balance?")
          }
          disabled={loading}
        >
          <Text style={styles.suggestionText}>
            💰 How can I save money?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.suggestion}
          onPress={() =>
            sendMessage("Analyze my income and expenses.")
          }
          disabled={loading}
        >
          <Text style={styles.suggestionText}>
            📊 Analyze my budget
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Ask Nemo anything..."
          placeholderTextColor="#91A0B5"
          value={input}
          onChangeText={setInput}
          multiline
          editable={!loading}
        />

        <TouchableOpacity
          style={[
            styles.sendButton,
            loading && styles.disabledButton,
          ]}
          onPress={() => sendMessage()}
          disabled={loading || !input.trim()}
        >
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F7FC",
  },
  header: {
    backgroundColor: "#173B67",
    paddingTop: 48,
    paddingBottom: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  back: {
    color: "#FFFFFF",
    fontSize: 30,
    marginRight: 16,
  },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  mascot: {
    fontSize: 36,
    marginRight: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  online: {
    color: "#D4E5F8",
    fontSize: 12,
    marginTop: 3,
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    paddingBottom: 20,
  },
  welcomeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    elevation: 2,
  },
  welcomeEmoji: {
    fontSize: 42,
    marginBottom: 8,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#173B67",
  },
  welcomeText: {
    color: "#68778D",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  userRow: {
    justifyContent: "flex-end",
  },
  nemoRow: {
    justifyContent: "flex-start",
  },
  smallMascot: {
    fontSize: 24,
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: "80%",
    padding: 13,
    borderRadius: 17,
  },
  userBubble: {
    backgroundColor: "#173B67",
    borderBottomRightRadius: 4,
  },
  nemoBubble: {
    backgroundColor: "#FFFFFF",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    color: "#26364A",
    fontSize: 15,
    lineHeight: 22,
  },
  userMessageText: {
    color: "#FFFFFF",
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  loadingBubble: {
    backgroundColor: "#FFFFFF",
    padding: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  loadingText: {
    color: "#68778D",
    marginLeft: 10,
    fontSize: 13,
  },
  financeInfo: {
    backgroundColor: "#E4EDF8",
    marginHorizontal: 12,
    padding: 12,
    borderRadius: 12,
    gap: 5,
  },
  financeText: {
    color: "#173B67",
    fontSize: 13,
    fontWeight: "600",
  },
  suggestions: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  suggestion: {
    backgroundColor: "#E4EDF8",
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  suggestionText: {
    color: "#173B67",
    fontSize: 12,
    fontWeight: "600",
  },
  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: "#E3EAF2",
  },
  input: {
    flex: 1,
    backgroundColor: "#F3F7FC",
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 100,
    color: "#26364A",
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: "#173B67",
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
  },
  disabledButton: {
    opacity: 0.5,
  },
  sendText: {
    color: "#FFFFFF",
    fontSize: 22,
  },
});
