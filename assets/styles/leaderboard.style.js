import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
  },

  /** ---------------- HEADER ---------------- */
  topheader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#4CAF50",
    paddingHorizontal: 15,
    height: 60,
    elevation: 3,
  },
   iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIconsLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerMiddle: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
    marginLeft: 8,
  },
  headerIconsRight: {
    flexDirection: "row",
  },

  /** ---------------- MATCH INFO ---------------- */
  matchInfo: {
    backgroundColor: "#fff",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  matchTitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  matchTeams: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  /** ---------------- MAIN CONTENT ---------------- */
  mainContent: {
    flex: 1,
    paddingHorizontal: 15,
    marginTop: 10,
  },
  leaderCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  rank: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4CAF50",
    width: 40,
  },
  username: {
    fontSize: 15,
    flex: 1,
    fontWeight: "600",
    color: "#222",
  },
  points: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#555",
  },
});

export default styles;
