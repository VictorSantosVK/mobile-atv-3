import { View, Text, StyleSheet, Image, TextInput, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { remote } from "@/constants/remoteImages";
const PURPLE = "#5B6AF5";
const BG = "#F3F5FF";
const CARD = "#FFFFFF";
const TEXT = "#222222";
const MUTED = "#8B8B8B";
const ICON = "#5B6AF5";

export default function DoctorScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.header}>
        <View style={styles.statusRow}>
          <Text style={styles.time}>07:00</Text>
          <View style={styles.statusRight}>
            <Ionicons name="wifi" size={18} color="white" />
            <Ionicons name="cellular" size={18} color="white" />
          </View>
        </View>

        <View style={styles.welcomeRow}>
          <Image source={{ uri: remote.dani }} style={styles.avatarBig} />
          <View style={{ marginLeft: 14 }}>
            <Text style={styles.welcome}>Welcome</Text>
            <Text style={styles.name}>Dani Martinez</Text>
          </View>
        </View>

        <View style={styles.searchWrap}>
          <TextInput style={styles.searchInput} placeholder="Search doctor" placeholderTextColor="#8F8F8F" />
          <Ionicons name="search" size={26} color={ICON} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 92 }}>
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.sectionAction}>Show All</Text>
        </View>

        <View style={styles.grid}>
          <Category icon="chatbubbles-outline" label="Consultation" />
          <Category icon="medical-outline" label="Dentist" />
          <Category icon="heart-outline" label="Cardiologist" />
          <Category icon="business-outline" label="Hospital" />
          <Category icon="car-outline" label="Emergency" />
          <Category icon="flask-outline" label="Laboratory" />
        </View>
        <Text style={[styles.sectionTitle, { marginTop: 22, marginLeft: 22 }]}>Top doctors</Text>

        <View style={{ paddingHorizontal: 22, marginTop: 12 }}>
          <DoctorCard
            photo={{ uri: remote.doc1 }}
            title="dr. Olivia Wilson"
            sub="Consultant – Physiotherapy"
            rating="4.9 (37 Reviews)"
          />
          <DoctorCard
            photo={{ uri: remote.doc2 }}
            title="dr. Jonathan Patterson"
            sub="Consultant – Internal Medicine"
            rating="4.9 (37 Reviews)"
          />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <BottomItem active label="Home" icon="home-outline" onPress={() => router.replace("/doctor")} />
        <BottomItem label="Doctors" icon="medkit-outline" onPress={() => router.replace("/doctor")} />
        <BottomItem label="Appointment" icon="calendar-outline" onPress={() => router.replace("/travel")} />
        <BottomItem label="Profile" icon="person-outline" onPress={() => router.replace("/messages")} />
      </View>
    </View>
  );
}

function Category({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}) {
  return (
    <View style={styles.catCard}>
      <Ionicons name={icon} size={40} color={ICON} />
      <Text style={styles.catLabel}>{label}</Text>
    </View>
  );
}

function DoctorCard({
  photo,
  title,
  sub,
  rating,
}: {
  photo: any;
  title: string;
  sub: string;
  rating: string;
}) {
  return (
    <View style={styles.docCard}>
      <Image source={photo} style={styles.docAvatar} />
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={styles.docTitle}>{title}</Text>
        <Text style={styles.docSub}>{sub}</Text>
        <View style={styles.starRow}>
          <Ionicons name="star" size={16} color="#F4C542" />
          <Text style={styles.docRate}>{rating}</Text>
        </View>
      </View>
    </View>
  );
}

function BottomItem({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  active?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.bottomItem}>
      <Ionicons name={icon} size={28} color="white" style={{ opacity: active ? 1 : 0.85 }} />
      <Text style={[styles.bottomText, { opacity: active ? 1 : 0.85 }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: PURPLE,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 22,
    paddingTop: 14,
  },
  statusRow: {
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  time: { color: "white", fontWeight: "800", fontSize: 18 },
  statusRight: { flexDirection: "row", gap: 10, alignItems: "center" },

  welcomeRow: { paddingHorizontal: 22, marginTop: 18, flexDirection: "row", alignItems: "center" },
  avatarBig: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#ddd" },
  welcome: { color: "white", fontSize: 28, fontWeight: "900", lineHeight: 30 },
  name: { color: "white", fontSize: 22, fontWeight: "500", opacity: 0.95, marginTop: 2 },

  searchWrap: {
    marginTop: 18,
    marginHorizontal: 22,
    backgroundColor: "white",
    borderRadius: 12,
    paddingHorizontal: 18,
    height: 62,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchInput: { flex: 1, fontSize: 22, color: TEXT, marginRight: 12 },

  sectionRow: {
    marginTop: 22,
    paddingHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 28, fontWeight: "900", color: TEXT },
  sectionAction: { fontSize: 22, fontWeight: "500", color: "#2C2C2C" },

  grid: {
    paddingHorizontal: 22,
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  catCard: {
    width: "30.5%",
    backgroundColor: CARD,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  catLabel: { marginTop: 10, fontSize: 18, color: MUTED, fontWeight: "500" },

  docCard: {
    backgroundColor: CARD,
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  docAvatar: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#ddd" },
  docTitle: { fontSize: 22, fontWeight: "900", color: TEXT },
  docSub: { fontSize: 18, fontWeight: "500", color: "#3A3A3A", marginTop: 2 },
  starRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  docRate: { fontSize: 18, fontWeight: "500", color: "#7B7B7B" },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 86,
    backgroundColor: PURPLE,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 10,
  },
  bottomItem: { alignItems: "center", gap: 6 },
  bottomText: { color: "white", fontSize: 16, fontWeight: "500" },
});