import { useContext } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AppContext } from "../context/AppContext";

export default function ProfileScreen() {
  const { username, setIsLoggedIn } = useContext(AppContext);

  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {/* Mengambil huruf pertama dari username */}
          <Text style={styles.avatarText}>
            {username.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.username}>{username}</Text>
        <Text style={styles.role}>Mahasiswa Aktif</Text>
      </View>

      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={() => setIsLoggedIn(false)}
      >
        <Text style={styles.logoutText}>Keluar (Logout)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#f4f4f4",
    marginTop: 30,
  },
  profileCard: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    elevation: 3,
  },
  avatar: {
    width: 80,
    height: 80,
    backgroundColor: "#007BFF",
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: { fontSize: 36, color: "#fff", fontWeight: "bold" },
  username: { fontSize: 24, fontWeight: "bold", color: "#333" },
  role: { fontSize: 16, color: "#777", marginTop: 4 },
  logoutBtn: {
    marginTop: 40,
    backgroundColor: "#dc3545",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  logoutText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
