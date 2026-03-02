import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Menu() {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>ATV3 — Telas</Text>
      <Text style={styles.sub}>Escolha uma tela para abrir</Text>

      <Pressable style={styles.btn} onPress={() => router.push("/doctor")}>
        <Text style={styles.btnText}>Abrir Slide 1 — Doctor Home</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => router.push("/travel")}>
        <Text style={styles.btnText}>Abrir Slide 2 — Travel Home</Text>
      </Pressable>

      <Pressable style={styles.btn} onPress={() => router.push("/messages")}>
        <Text style={styles.btnText}>Abrir Slide 3 — Messages & Chat</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: "#F5F6FB",
    paddingHorizontal: 22,
    justifyContent: "center",
  },
  title: { fontSize: 28, fontWeight: "900", color: "#111827" },
  sub: { marginTop: 6, fontSize: 14, fontWeight: "600", color: "#6B7280" },
  btn: {
    marginTop: 16,
    backgroundColor: "#111827",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
  },
  btnText: { color: "white", fontSize: 15, fontWeight: "800" },
});