import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function register() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Crie a sua conta</Text>
          <Text style={styles.subtitle}>
            Junte-se à comunidade Selenite e partilhe o seu talento,
            conhecimento e criatividade.
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Nome de utilizador"
            placeholderTextColor="#aaa"
          />
          <TextInput
            style={styles.input}
            placeholder="Endereço de e-mail"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
          />
          <TextInput
            style={styles.input}
            placeholder="Palavra-passe"
            placeholderTextColor="#aaa"
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            placeholder="Confirmar palavra-passe"
            placeholderTextColor="#aaa"
            secureTextEntry
          />

          <View style={styles.dobSection}>
            <Text style={styles.dobLabel}>Data de nascimento</Text>
            <Text style={styles.dobDescription}>
              Esta informação é privada e não será mostrada publicamente nem
              usada para personalizar o conteúdo que vê.
            </Text>
            <View style={styles.dobInputs}>
              <TextInput
                style={styles.dobInput}
                placeholder="Dia"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.dobInput}
                placeholder="Mês"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
              <TextInput
                style={styles.dobInput}
                placeholder="Ano"
                placeholderTextColor="#aaa"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.loginLinkContainer}>
            <Text style={styles.dobDescription}>Já tem conta?</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Inicie sessão aqui</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => console.log("Register Pressed")}
          >
            <Text style={styles.buttonText}>Registar-se</Text>
          </TouchableOpacity>

          <View style={styles.themeButtons}>
            <TouchableOpacity style={styles.smallButton}>
              <Text style={styles.smallButtonText}>Escuro</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.smallButton}>
              <Text style={styles.smallButtonText}>Português</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Style properties are kept as provided in your last message.
  safeArea: { flex: 1, backgroundColor: "#121212" },
  container: { flexGrow: 1, padding: 20, paddingTop: 40 },
  header: { marginBottom: 30 },
  title: { fontSize: 24, fontWeight: "700", color: "#fff" },
  subtitle: { fontSize: 14, color: "#B0B0B0" },
  form: { paddingHorizontal: 10 },

  // Input styles
  input: {
    height: 56,
    backgroundColor: "#2C2C2C",
    color: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 15,
    fontSize: 16,
  },

  // DOB Section
  dobSection: { marginTop: 10, marginBottom: 10 },
  dobLabel: { fontSize: 16, fontWeight: "600", color: "#fff", marginBottom: 4 },
  dobDescription: { fontSize: 12, color: "#B0B0B0", marginBottom: 10 },
  dobInputs: { flexDirection: "row", justifyContent: "space-between" },
  dobInput: {
    flex: 1,
    height: 48,
    backgroundColor: "#2C2C2C",
    color: "#fff",
    borderRadius: 8,
    marginHorizontal: 4,
    textAlign: "center",
    paddingHorizontal: 10,
  },

  // Link
  loginLinkContainer: { flexDirection: "row", marginTop: 10 },
  linkText: {
    fontWeight: "600",
    textDecorationLine: "underline",
    color: "#fff",
    marginLeft: 5,
  },

  // Button
  button: {
    height: 56,
    backgroundColor: "#3A3A3A",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: { fontSize: 18, fontWeight: "600", color: "#fff" },

  // Bottom Buttons
  themeButtons: { flexDirection: "row", marginTop: 30 },
  smallButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#3A3A3A",
    marginRight: 10,
  },
  smallButtonText: { color: "#fff", fontSize: 14, fontWeight: "500" },
});
