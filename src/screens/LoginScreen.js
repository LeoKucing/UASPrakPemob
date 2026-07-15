import { useContext, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";
import { AppContext } from "../context/AppContext";

export default function LoginScreen() {
  const { setUsername, setIsLoggedIn } = useContext(AppContext);
  const [inputUser, setInputUser] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!inputUser || !password) {
      Alert.alert("Error", "Username dan Password tidak boleh kosong!");
      return;
    }
    if (inputUser.length < 3) {
      Alert.alert("Error", "Username minimal 3 karakter!");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Error", "Password minimal 6 karakter!");
      return;
    }

    // Simpan username ke state global lalu login
    setUsername(inputUser);
    setIsLoggedIn(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Login KampusMarket</Text>
      <CustomInput
        placeholder="Username"
        value={inputUser}
        onChangeText={setInputUser}
      />
      <CustomInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <CustomButton title="Masuk" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#f9f9f9",
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});
