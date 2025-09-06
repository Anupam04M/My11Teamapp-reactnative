import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMatchStore } from "../../store/matchStore";
import { Ionicons,MaterialCommunityIcons } from "@expo/vector-icons";
import styles from "../../assets/styles/leaderboard.style";
import { router } from "expo-router";

const Leaderboard = () => {
  const { selectedMatch, leaderboard, fetchLeaderboard, logout  } = useMatchStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLeaderboard = async () => {
      if (!selectedMatch) return;
      try {
        setLoading(true);
        setError("");
        await fetchLeaderboard(selectedMatch._id);
      } catch (err) {
        setError("Failed to load leaderboard. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, [selectedMatch]);

  const getMedal = (index) => {
    if (index === 0) return "🥇";
    if (index === 1) return "🥈";
    if (index === 2) return "🥉";
    return null;
  };
  
  const handleLogout = async () => {
    Alert.alert("Logout","Are you sure you want to logout?",[
      {
        text:"Cancel",
        style:"cancel"
      },
      {
        text:"Logout",
        style:"destructive",
        onPress:()=>{
          logout();
          router.replace("/");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.topheader}>
          <View style={styles.headerIconsLeft}>
            <TouchableOpacity onPress={handleLogout}>
            <View style={styles.iconCircle}>
              <Ionicons name="log-out-outline" size={30} color="white" />
            </View>
            </TouchableOpacity>
          </View>
          <View style={styles.headerMiddle}>
            <MaterialCommunityIcons name="trophy" size={24} color="white" />
            <Text style={styles.headerText}>My11Team</Text>
          </View>
          <View style={styles.headerIconsRight}>
            <Ionicons name="notifications" size={24} color="white" />
            <Ionicons name="wallet" size={24} color="white" style={{ marginLeft: 10 }} />
            <Ionicons name="mail" size={24} color="white" style={{ marginLeft: 10 }} />
          </View>
        </View>

      {selectedMatch && (
        <>
          <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 6 }}>
            Leaderboard - {selectedMatch.type}
          </Text>
          <Text style={{ marginBottom: 10 }}>
            {selectedMatch.team1} vs {selectedMatch.team2} | Prize:{" "}
            {selectedMatch.prize}
          </Text>
        </>
      )}

      {loading ? (
        <ActivityIndicator size="large" color="green" style={{ marginTop: 20 }} />
      ) : error ? (
        <Text style={{ color: "red", marginTop: 10 }}>{error}</Text>
      ) : (
        <ScrollView>
          {leaderboard.map((team, index) => (
            <View
              key={team.id}
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 12,
                backgroundColor: index % 2 === 0 ? "#f5f5f5" : "#e0e0e0",
                borderRadius: 8,
                marginVertical: 4,
              }}
            >
              <Text>
                {index + 1}. {getMedal(index)} {team.teamName}
              </Text>
              <Text style={{ fontWeight: "bold" }}>{team.points} pts</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default Leaderboard;
