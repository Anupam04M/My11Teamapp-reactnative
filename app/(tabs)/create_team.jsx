// app/create_team.jsx

import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { useMatchStore } from "../../store/matchStore";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";  // ✅ import router
import styles from "../../assets/styles/create_team.style";

export default function CreateTeam() {
  const {
    selectedMatch,
    players,
    selectedPlayers,
    fetchPlayers,
    togglePlayer,
    resetPlayers,
    joinMatch,
  } = useMatchStore();

  const router = useRouter(); // ✅ initialize router

  // Load players when match is selected
  useEffect(() => {
    if (selectedMatch) {
      fetchPlayers(selectedMatch._id);
      resetPlayers();
    }
  }, [selectedMatch]);

  if (!selectedMatch) {
    return (
      <View style={styles.center}>
        <Text style={styles.info}>Please select a match from Home first.</Text>
      </View>
    );
  }

  const handleJoin = async () => {
    if (selectedPlayers.length !== 11) {
      Alert.alert("Invalid Team", "You must select exactly 11 players.");
      return;
    }

    try {
      await joinMatch(selectedMatch._id, selectedPlayers);
      resetPlayers();

      // ✅ Navigate to leaderboard for this match
      router.push(`/leaderboard?id=${selectedMatch._id}`);
    } catch (err) {
      console.error("❌ Error joining match:", err);
      Alert.alert("Error", "Failed to join match. Please try again.");
    }
  };

  const renderPlayer = ({ item }) => {
    const isSelected = selectedPlayers.includes(item._id);
    return (
      <TouchableOpacity
        style={[styles.player, isSelected && styles.playerSelected]}
        onPress={() => togglePlayer(item._id)}
      >
        <Text style={styles.playerName}>
          {item.name} ({item.role})
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.topheader}>
        <View style={styles.headerIconsLeft}>
          <View style={styles.iconCircle}>
            <Ionicons name="person-outline" size={30} color="white" />
          </View>
        </View>
        <View style={styles.headerMiddle}>
          <MaterialCommunityIcons name="trophy" size={24} color="white" />
          <Text style={styles.headerText}>My11Team</Text>
        </View>
        <View style={styles.headerIconsRight}>
          <Ionicons name="notifications" size={24} color="white" />
          <Ionicons
            name="wallet"
            size={24}
            color="white"
            style={{ marginLeft: 10 }}
          />
          <Ionicons
            name="mail"
            size={24}
            color="white"
            style={{ marginLeft: 10 }}
          />
        </View>
      </View>

      {/* Match Info */}
      <Text style={styles.title}>
        Select 11 Players for {selectedMatch.team1} vs {selectedMatch.team2}
      </Text>

      {/* Counter */}
      <Text style={styles.counter}>
        Selected {selectedPlayers.length} / 11 players
      </Text>

      {/* Team 1 */}
      <Text style={styles.subtitle}>Team {selectedMatch.team1}</Text>
      <FlatList
        data={players.team1}
        keyExtractor={(item) => item._id}
        renderItem={renderPlayer}
      />

      {/* Team 2 */}
      <Text style={styles.subtitle}>Team {selectedMatch.team2}</Text>
      <FlatList
        data={players.team2}
        keyExtractor={(item) => item._id}
        renderItem={renderPlayer}
      />

      {/* Join Button */}
      <TouchableOpacity
        style={[
          styles.button,
          selectedPlayers.length === 11
            ? styles.buttonActive
            : styles.buttonDisabled,
        ]}
        onPress={handleJoin}
        disabled={selectedPlayers.length !== 11}
      >
        <Text style={styles.buttonText}>
          {selectedPlayers.length === 11
            ? "Join Match"
            : `Select ${11 - selectedPlayers.length} Players`}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
