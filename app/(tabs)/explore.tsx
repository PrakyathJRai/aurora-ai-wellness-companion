import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AICompanion() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(
    "Hi 👋 I'm Aurora. Your personal wellness companion."
  );

  const handleSend = () => {
  const msg = message.toLowerCase();

  if (
    msg.includes("how am i doing") ||
    msg.includes("my progress") ||
    msg.includes("today")
  ) {
   setResponse(
  "📊 Today's Summary\n\n💧 Water: Good\n😴 Sleep: Good\n😊 Mood: Positive\n\nHealth Score: 85%"
);
  }

  else if (
    msg.includes("why sleep") ||
    msg.includes("importance of sleep") ||
    msg.includes("why should i sleep")
  ) {
    setResponse(
      "😴 Sleep helps your brain recover, improves memory, boosts immunity, and improves mood. Most adults need 7-9 hours every night."
    );
  }

  else if (
    msg.includes("why water") ||
    msg.includes("why drink water") ||
    msg.includes("importance of water")
  ) {
    setResponse(
      "💧 Water helps regulate body temperature, transport nutrients, improve concentration, and keep your body functioning properly."
    );
  }

  else if (
    msg.includes("mood") ||
    msg.includes("sad") ||
    msg.includes("happy")
  ) {
   setResponse(
  "😊 Tracking your mood daily helps identify patterns and improve emotional wellbeing."
);
  }

  else if (
    msg.includes("health score") ||
    msg.includes("score")
  ) {
   setResponse(
  "📊 Your Health Score is calculated using hydration, sleep, and mood. Keep improving all three areas for better wellbeing."
);
  }

  else if (
    msg.includes("sleep")
  ) {
    setResponse(
  "😴 Aim for 7-9 hours of quality sleep every night for optimal health and recovery."
);
  }

  else if (
    msg.includes("water")
  ) {
    setResponse(
  "💧 Try to drink around 3000ml of water daily. Proper hydration helps improve energy, focus, and overall health."
);
  }

  else {
    setResponse(
      "🤖 I can help with water intake, sleep, mood tracking, health score, and daily wellness insights. Try asking 'How am I doing today?'"
    );
  }

  setMessage("");
};

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Aurora AI</Text>

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>
          Understand yourself better every day
        </Text>

        <Text style={styles.heroText}>
          Your personal AI companion for health,
          habits and wellbeing.
        </Text>
      </View>

      <View style={styles.suggestionContainer}>
        <Text style={styles.suggestion}>💧 Water</Text>
        <Text style={styles.suggestion}>😴 Sleep</Text>
        <Text style={styles.suggestion}>😊 Mood</Text>
      </View>

      <ScrollView style={styles.chatContainer}>
        <View style={styles.botBubble}>
          <Text style={styles.botText}>{response}</Text>
        </View>
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ask Aurora something..."
          value={message}
          onChangeText={setMessage}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.sendButton}
          onPress={handleSend}
        >
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  header: {
    fontSize: 32,
    fontWeight: "700",
    color: "#6C63FF",
    marginTop: 50,
    marginBottom: 20,
  },

  heroCard: {
    backgroundColor: "#6C63FF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },

  heroText: {
    color: "#EDE9FE",
    fontSize: 15,
    lineHeight: 22,
  },

  suggestionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  suggestion: {
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    fontWeight: "600",
  },

  chatContainer: {
    flex: 1,
  },

  botBubble: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 18,
    marginBottom: 10,
  },

  botText: {
    color: "#334155",
    fontSize: 15,
    lineHeight: 22,
  },

  inputContainer: {
    marginTop: 10,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 15,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  sendButton: {
    backgroundColor: "#6C63FF",
    borderRadius: 14,
    padding: 15,
    alignItems: "center",
    marginTop: 10,
  },

  sendText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});