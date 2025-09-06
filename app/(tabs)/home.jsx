import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMatchStore } from "../../store/matchStore";
import styles from "../../assets/styles/join_match.style";

const Home = () => {
  const router = useRouter();
  const { matches, fetchMatches, setSelectedMatch, logout } = useMatchStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMatches = async () => {
      try {
        setLoading(true);
        setError("");
        await fetchMatches();
      } catch (err) {
        setError("Failed to load matches. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    loadMatches();
  }, []);

  const handeleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          logout();
          router.replace("/");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.topheader}>
        <View style={styles.headerIconsLeft}>
          <TouchableOpacity onPress={handeleLogout}>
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

      <Text style={styles.title}>Available Matches</Text>

      {loading && <ActivityIndicator size="large" color="green" />}
      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : matches.length === 0 ? (
        <Text style={styles.noMatches}>No matches available right now.</Text>
      ) : (
        <ScrollView>
          {matches.map((match) => (
            <TouchableOpacity
              key={match._id}
              style={styles.matchCard}
              onPress={() => {
                setSelectedMatch(match);
                router.push("/create_team");
              }}
            >
              <View style={styles.matchHeader}>
                <Text style={styles.matchType}>{match.type}</Text>
                <Ionicons name="arrow-forward" size={20} color="black" />
              </View>
              <Text>
                {match.team1} vs {match.team2}
              </Text>
              <Text>Prize: {match.prize}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default Home;


