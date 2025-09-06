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
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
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

  /** ---------------- FILTER TABS ---------------- */
  filterTabs: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  filterButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeFilter: {
    borderBottomColor: "#4CAF50",
  },
  filterText: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  activeFilterText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4CAF50",
  },

  /** ---------------- MAIN CONTENT ---------------- */
  mainContent: {
    flex: 1,
    paddingHorizontal: 15,
    marginTop: 5,
  },
  roleSection: {
    marginTop: 15,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  playerCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedPlayerCard: {
    backgroundColor: "#e8f5e9",
    borderColor: "#4CAF50",
    borderWidth: 1,
  },
  playerName: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
    color: "#222",
  },
  playerRole: {
    fontSize: 13,
    color: "grey",
    marginHorizontal: 10,
  },
  playerCredits: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#4CAF50",
  },

  /** ---------------- FOOTER ---------------- */
  footer: {
    padding: 15,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  footerText: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
    color: "#333",
  },
  createButton: {
    backgroundColor: "#28a745",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#bbb",
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default styles;
