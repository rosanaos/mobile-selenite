import { useAuthStore } from "@/utils/auth/useAuthStore";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const globalLogin = useAuthStore((state) => state.login);

  const handleLogin = async () => {
    setLoading(true);

    const formData = {
      email: email,
      password: password,
    };

    console.log("Sending data: ", formData);

    try {
      const response = await fetch(
        `https://esan-tesp-ds-paw.web.ua.pt/tesp-ds-g20/api-selenite?endpoint=auth_login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      console.log("Response Status: ", response.status);

      const data = await response.json();

      console.log("got here");
      console.log(email, password);
      console.log(data);

      if (response.ok && data.token) {
        await globalLogin(data.token, data.user);
        Alert.alert("Success", "Logged in!");
      } else {
        Alert.alert("Login Failed", data.message || "Invalid credentials.");
      }
    } catch (error) {
      console.error("Fetch Error: ", error);
      Alert.alert("Error", "Network or server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Login</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Endereço de email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Palavra-passe"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>
              {loading ? "A carregar..." : "Iniciar Sessão"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton}>
            <Text style={styles.linkText}>Não tem conta? Crie aqui.</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flexGrow: 1, padding: 20, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 40 },
  title: { fontSize: 28, fontWeight: "bold" },
  form: { paddingHorizontal: 10 },
  input: {
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  dobSection: { marginTop: 20 },
  dobLabel: { fontSize: 16, fontWeight: "600" },
  dobDescription: { fontSize: 12, marginBottom: 10 },
  dobInputs: { flexDirection: "row", justifyContent: "space-between" },
  dobInput: {
    flex: 1,
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    marginHorizontal: 5,
    textAlign: "center",
    borderRadius: 8,
  },
  button: {
    padding: 15,
    backgroundColor: "#eee",
    marginTop: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { fontSize: 18, textAlign: "center" },
  linkButton: { alignItems: "center", marginTop: 20 },
  linkText: { textAlign: "center", textDecorationLine: "underline" },
});
