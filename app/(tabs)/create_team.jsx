// app/create_team.jsx

import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { useMatchStore } from "../../store/matchStore";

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
        <Text style={styles.info}>⚠️ Please select a match from Home first.</Text>
      </View>
    );
  }

  const handleJoin = async () => {
    if (selectedPlayers.length !== 11) {
      Alert.alert("Invalid Team", "You must select exactly 11 players.");
      return;
    }

    try {
      const res = await joinMatch(selectedMatch._id, selectedPlayers);
      Alert.alert("✅ Success", "Team joined successfully!");
      resetPlayers();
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
    <View style={styles.container}>
      <Text style={styles.title}>
        Select 11 Players for {selectedMatch.team1} vs {selectedMatch.team2}
      </Text>

      <Text style={styles.subtitle}>Team {selectedMatch.team1}</Text>
      <FlatList
        data={players.team1}
        keyExtractor={(item) => item._id}
        renderItem={renderPlayer}
      />

      <Text style={styles.subtitle}>Team {selectedMatch.team2}</Text>
      <FlatList
        data={players.team2}
        keyExtractor={(item) => item._id}
        renderItem={renderPlayer}
      />

      <TouchableOpacity
        style={[
          styles.button,
          selectedPlayers.length === 11 ? styles.buttonActive : styles.buttonDisabled,
        ]}
        onPress={handleJoin}
        disabled={selectedPlayers.length !== 11}
      >
        <Text style={styles.buttonText}>Join Match</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  info: {
    fontSize: 16,
    color: "gray",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 8,
  },
  player: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginVertical: 4,
  },
  playerSelected: {
    backgroundColor: "#d4edda",
    borderColor: "#28a745",
  },
  playerName: {
    fontSize: 14,
  },
  button: {
    marginTop: 20,
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonActive: {
    backgroundColor: "#28a745",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
