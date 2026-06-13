import React, { useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { doc, getDoc, updateDoc } from "firebase/firestore";
import { auth, db } from "../../src/firebase/firebaseConfig";

export default function HomeScreen() {
  const [water, setWater] = useState(1500);
  const [mood, setMood] = useState("Happy");
  const [sleep, setSleep] = useState(7.5);

  const loadUserData = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();

        setWater(data.waterIntake || 1500);
        setSleep(data.sleepHours || 7.5);
        setMood(data.mood || "Happy");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadUserData();
  }, []);

  const addWater = async () => {
    const newWater = water + 250;

    setWater(newWater);

    try {
      const user = auth.currentUser;

      if (user) {
        await updateDoc(doc(db, "users", user.uid), {
          waterIntake: newWater,
        });
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to save water intake");
    }
  };

  const addSleep = async () => {
    const newSleep = Number((sleep + 0.5).toFixed(1));

    setSleep(newSleep);

    try {
      const user = auth.currentUser;

      if (user) {
        await updateDoc(doc(db, "users", user.uid), {
          sleepHours: newSleep,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateMood = async (newMood: string) => {
    setMood(newMood);

    try {
      const user = auth.currentUser;

      if (user) {
        await updateDoc(doc(db, "users", user.uid), {
          mood: newMood,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const calculateHealthScore = () => {
    let score = 0;

    score += Math.min((water / 3000) * 40, 40);
    score += Math.min((sleep / 8) * 40, 40);

    if (mood === "Happy") score += 20;
    else if (mood === "Good") score += 15;
    else if (mood === "Neutral") score += 10;
    else score += 5;

    return Math.round(score);
  };

  const getInsight = () => {
  if (water < 2000) {
    return "💧 Try drinking more water today to stay hydrated.";
  }

  if (sleep < 8) {
    return "😴 Try getting a little more sleep for better recovery.";
  }

  if (mood === "Sad") {
    return "😊 Consider a short walk or meditation to improve your mood.";
  }

  return "🌟 Great job! You're maintaining healthy habits today.";
};

const getGoalStatus = () => {
  const waterGoal = water >= 3000;
  const sleepGoal = sleep >= 8;

  if (waterGoal && sleepGoal) {
    return "🎯 All Daily Goals Completed!";
  }

  if (waterGoal || sleepGoal) {
    return "💪 You're close to completing today's goals.";
  }

  return "🚀 Keep working towards today's goals.";
};

const getWellnessTip = () => {
  if (water < 2000) {
    return "💧 Carry a water bottle to increase hydration.";
  }

  if (sleep < 8) {
    return "😴 Try sleeping 30 minutes earlier tonight.";
  }

  if (mood === "Sad") {
    return "🚶 Take a short walk or listen to your favorite music.";
  }

  return "🌟 Keep maintaining your healthy routine!";
};

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Aurora</Text>

      <Text style={styles.subHeading}>
        Understand yourself better every day
      </Text>

      {/* Health Score */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>📊 Health Score</Text>

  <Text style={styles.healthScore}>
    {calculateHealthScore()}%
  </Text>

  <Text style={styles.cardValue}>
    Based on hydration, sleep and mood
  </Text>
</View>

    {/* Today's Insight */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>🧠 Today's Insight</Text>
  <Text style={styles.cardValue}>
    {getInsight()}
  </Text>
</View>

{/* Achievement */}
<View style={styles.card}>
  <Text style={styles.cardTitle}>🏆 Achievement</Text>

  <Text
    style={{
      fontSize: 18,
      fontWeight: "600",
      color: "#6C63FF",
      marginTop: 10,
    }}
  >
    {calculateHealthScore() >= 80
      ? "Wellness Champion 🎉"
      : calculateHealthScore() >= 60
      ? "Healthy Progress 💪"
      : "Keep Going 🚀"}
  </Text>
</View>

{/* Daily Goal Status */}
  <View style={styles.card}>
  <Text style={styles.cardTitle}>🎯 Daily Goal Status</Text>
    <Text style={styles.cardValue}>
    {getGoalStatus()}
  </Text>
</View>
<View style={styles.card}>
  <Text style={styles.cardTitle}>🌟 Wellness Tip</Text>

  <Text style={styles.cardValue}>
    {getWellnessTip()}
  </Text>
</View>

        {/* Water */}
        <View style={styles.card}>
        <Text style={styles.cardTitle}>💧 Water Intake</Text>

        <Text style={styles.cardValue}>
          {water}ml / 3000ml
        </Text>
       <View
       style={{
        height: 10,
        backgroundColor: "#E2E8F0",
        borderRadius: 10,
        marginTop: 10,
       }}
>
       <View
        style={{
        height: 10,
        width: `${Math.min((water / 3000) * 100, 100)}%`,
        backgroundColor: "#22C55E",
        borderRadius: 10,
        }}
       />
      </View>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={addWater}
        >
          <Text style={styles.buttonText}>
            +250ml Water
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sleep */}
      <View style={styles.card}>
  <Text style={styles.cardTitle}>😴 Sleep</Text>

  <Text style={styles.cardValue}>
    {sleep} Hours
  </Text>

  {/* Sleep Progress Bar */}
  <View
    style={{
      height: 10,
      backgroundColor: "#E2E8F0",
      borderRadius: 10,
      marginTop: 10,
    }}
  >
    <View
      style={{
        height: 10,
        width: `${Math.min((sleep / 8) * 100, 100)}%`,
        backgroundColor: "#6C63FF",
        borderRadius: 10,
      }}
    />
  </View>

  <TouchableOpacity
    style={styles.actionButton}
    onPress={addSleep}
  >
    <Text style={styles.buttonText}>
      +30 Minutes Sleep
    </Text>
  </TouchableOpacity>
</View>
      {/* Mood */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>😊 Mood</Text>

        <Text style={styles.cardValue}>
          Current Mood: {mood}
        </Text>

        <View style={styles.moodContainer}>
          <TouchableOpacity
            style={styles.moodButton}
            onPress={() => updateMood("Happy")}
          >
            <Text>😀</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.moodButton}
            onPress={() => updateMood("Good")}
          >
            <Text>🙂</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.moodButton}
            onPress={() => updateMood("Neutral")}
          >
            <Text>😐</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.moodButton}
            onPress={() => updateMood("Sad")}
          >
            <Text>😔</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Streak */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔥 Streak</Text>
       <Text style={styles.cardValue}>
  {calculateHealthScore() >= 80 ? "6 Days" : "5 Days"}
</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },

  heading: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#6C63FF",
    marginTop: 50,
  },

  subHeading: {
    color: "#64748B",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 4,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  cardValue: {
    marginTop: 8,
    fontSize: 16,
    color: "#64748B",
  },

  healthScore: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#6C63FF",
    marginTop: 10,
  },

  actionButton: {
    marginTop: 12,
    backgroundColor: "#6C63FF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  moodContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  moodButton: {
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 12,
    minWidth: 50,
    alignItems: "center",
  },
});