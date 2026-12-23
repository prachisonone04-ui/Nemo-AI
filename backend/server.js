
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Prototype data (resets when server restarts)
let profile = {
  name: "",
  monthlyIncome: 0,
  currency: "INR",
};

let transactions = [];
let budget = {
  monthlyLimit: 0,
  savingsGoal: 0,
};

// Health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Nemo Finance API is running!",
  });
});

// 1. Save or update user profile
app.post("/api/profile", (req, res) => {
  const { name, monthlyIncome, currency } = req.body;

  if (!name || monthlyIncome === undefined ||
      !Number.isFinite(Number(monthlyIncome)) ||
      Number(monthlyIncome) < 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid name and monthly income.",
    });
  }

  profile = {
    name,
    monthlyIncome: Number(monthlyIncome),
    currency: currency || "INR",
  };

  res.json({ success: true, profile });
});

// Get profile
app.get("/api/profile", (req, res) => {
  res.json({ success: true, profile });
});

// 2. Add income or expense transaction
app.post("/api/transactions", (req, res) => {
  const { title, amount, type, category, date } = req.body;

  if (
    !title ||
    !Number.isFinite(Number(amount)) ||
    Number(amount) <= 0 ||
    !["income", "expense"].includes(type)
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a title, positive amount and valid type.",
    });
  }

  const transaction = {
    id: randomUUID(),
    title,
    amount: Number(amount),
    type,
    category: category || "Other",
    date: date || new Date().toISOString(),
  };

  transactions.push(transaction);

  res.status(201).json({
    success: true,
    message: "Transaction added successfully.",
    transaction,
  });
});

// Get all transactions
app.get("/api/transactions", (req, res) => {
  res.json({
    success: true,
    transactions,
  });
});

// Delete a transaction
app.delete("/api/transactions/:id", (req, res) => {
  const oldLength = transactions.length;

  transactions = transactions.filter(
    (item) => item.id !== req.params.id
  );

  if (transactions.length === oldLength) {
    return res.status(404).json({
      success: false,
      message: "Transaction not found.",
    });
  }

  res.json({
    success: true,
    message: "Transaction deleted.",
  });
});

// 3. Set monthly budget and savings goal
app.post("/api/budget", (req, res) => {
  const { monthlyLimit, savingsGoal } = req.body;

  if (
    !Number.isFinite(Number(monthlyLimit)) ||
    !Number.isFinite(Number(savingsGoal)) ||
    Number(monthlyLimit) < 0 ||
    Number(savingsGoal) < 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter valid budget and savings amounts.",
    });
  }

  budget = {
    monthlyLimit: Number(monthlyLimit),
    savingsGoal: Number(savingsGoal),
  };

  res.json({ success: true, budget });
});

// Get budget
app.get("/api/budget", (req, res) => {
  res.json({ success: true, budget });
});

// 4. Financial summary
app.get("/api/summary", (req, res) => {
  const now = new Date();

  const currentMonthTransactions = transactions.filter((item) => {
    const date = new Date(item.date);

    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  });

  const totalIncome = currentMonthTransactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpenses = currentMonthTransactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const availableBalance =
    profile.monthlyIncome + totalIncome - totalExpenses;

  const remainingBudget = Math.max(
    0,
    budget.monthlyLimit - totalExpenses
  );

  res.json({
    success: true,
    summary: {
      monthlyIncome: profile.monthlyIncome,
      extraIncome: totalIncome,
      totalIncome: profile.monthlyIncome + totalIncome,
      totalExpenses,
      availableBalance,
      monthlyBudget: budget.monthlyLimit,
      remainingBudget,
      savingsGoal: budget.savingsGoal,
      estimatedSavings: availableBalance,
    },
  });
});

// 5. AI financial companion
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        success: false,
        message: "AI is not configured. Add GEMINI_API_KEY to .env.",
      });
    }

    const expenses = transactions
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);

    const income = profile.monthlyIncome;

    const prompt = `
You are Nemo, a friendly personal finance companion.
Help users understand budgeting, spending and saving.
Be supportive, simple and concise.
Do not claim to be a licensed financial advisor.
Do not guarantee investment returns.

User profile:
Name: ${profile.name || "User"}
Monthly income: ₹${income}
Recorded expenses: ₹${expenses}
Monthly budget: ₹${budget.monthlyLimit}
Savings goal: ₹${budget.savingsGoal}

User's question: ${message}
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" +
        encodeURIComponent(apiKey),
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({
        success: false,
        message: "AI service could not respond. Please try again.",
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "No AI response received. Please try again.",
      });
    }

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Nemo server running on port ${PORT}`);
});