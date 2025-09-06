// store/matchStore.js
import { create } from "zustand";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "../constants/api";

console.log("📡 Using API URL:", API_URL);

// Helper to attach token in requests
const authHeaders = async () => {
  const token = await AsyncStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

export const useMatchStore = create((set, get) => ({
  matches: [],
  selectedMatch: null,
  players: { team1: [], team2: [] },
  leaderboard: [],
  user: null,
  selectedPlayers: [],

  // ------------------- AUTH -------------------
  initUser: async () => {
    try {
      const savedUser = await AsyncStorage.getItem("user");
      const savedToken = await AsyncStorage.getItem("token");

      if (savedUser) {
        set({ user: JSON.parse(savedUser) });
      }
      if (savedToken) {
        set({ token: savedToken });
      }
    } catch (err) {
      console.error("❌ Failed to restore user:", err.message);
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.removeItem("user");
      await AsyncStorage.removeItem("token");
    } catch (e) {
      console.warn("⚠️ Failed to clear storage:", e.message);
    }
    set({
      user: null,
      matches: [],
      selectedMatch: null,
      players: { team1: [], team2: [] },
      leaderboard: [],
      selectedPlayers: [],
    });
  },

  // ------------------- MATCHES -------------------
  fetchMatches: async () => {
    const res = await axios.get(`${API_URL}/matches`, {
      headers: await authHeaders(),
    });
    set({ matches: res.data });
    return res.data;
  },

  setSelectedMatch: (match) => set({ selectedMatch: match, selectedPlayers: [] }),

  // ------------------- PLAYERS -------------------
  fetchPlayers: async (matchId) => {
    const res = await axios.get(`${API_URL}/matches/${matchId}/players`, {
      headers: await authHeaders(),
    });
    const { team1 = [], team2 = [] } = res.data || {};
    set({ players: { team1, team2 } });
    return { team1, team2 };
  },

  setPlayers: (players) => set({ players }),

  // ------------------- PLAYER SELECTION -------------------
  togglePlayer: (playerId) => {
    const { selectedPlayers } = get();
    if (selectedPlayers.includes(playerId)) {
      set({ selectedPlayers: selectedPlayers.filter((id) => id !== playerId) });
    } else if (selectedPlayers.length < 11) {
      set({ selectedPlayers: [...selectedPlayers, playerId] });
    }
  },

  resetPlayers: () => set({ selectedPlayers: [] }),

  // ------------------- JOIN MATCH -------------------
  joinMatch: async (matchId, players) => {
    const res = await axios.post(
      `${API_URL}/matches/${matchId}/join`,
      { players }, // ✅ no userId needed, backend takes from JWT
      { headers: await authHeaders() }
    );
    return res.data;
  },

  // ------------------- LEADERBOARD -------------------
  fetchLeaderboard: async (matchId) => {
    const res = await axios.get(`${API_URL}/matches/${matchId}/leaderboard`, {
      headers: await authHeaders(),
    });
    set({ leaderboard: res.data });
    return res.data;
  },
}));
