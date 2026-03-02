import { View, Text, StyleSheet, Image, TextInput, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { remote } from "@/constants/remoteImages";

const PURPLE = "#5858B1";
const BG = "#FFFFFF";

export default function TravelScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.header}>
        <View style={styles.topRow}>
          <Ionicons name="airplane-outline" size={36} color="white" />
          <View style={styles.searchWrap}>
            <TextInput style={styles.searchInput} placeholder="Search here ..." placeholderTextColor="#9B9B9B" />
            <Ionicons name="search" size={22} color="#9B9B9B" />
          </View>
        </View>

        <View style={styles.userRow}>
          <Image source={{ uri: remote.donna }} style={styles.avatar} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={styles.welcome}>Welcome!</Text>
            <Text style={styles.name}>Donna Stroupe</Text>
          </View>
          <View style={styles.bell}>
            <Ionicons name="notifications-outline" size={18} color={PURPLE} />
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 92 }}>

        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Category</Text>
          <Ionicons name="menu" size={28} color={PURPLE} />
        </View>

        <View style={styles.catGrid}>
          <CircleCat label="Resort" icon="umbrella-outline" />
          <CircleCat label="Homestay" icon="home-outline" />
          <CircleCat label="Hotel" icon="business-outline" />
          <CircleCat label="Lodge" icon="bed-outline" />
          <CircleCat label="Villa" icon="storefront-outline" />
          <CircleCat label="Apartement" icon="business-outline" />
          <CircleCat label="Hostel" icon="people-outline" />
          <CircleCat label="See all" icon="grid-outline" />
        </View>

        <View style={[styles.sectionRow, { marginTop: 22 }]}>
          <Text style={styles.sectionTitle}>Popular Destination</Text>
          <Ionicons name="menu" size={28} color={PURPLE} />
        </View>

        <View style={styles.popRow}>
          <Image source={{ uri: remote.p1 }} style={styles.popImg} />
          <Image source={{ uri: remote.p2 }} style={styles.popImg} />
          <Image source={{ uri: remote.p3 }} style={styles.popImg} />
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 26, marginLeft: 22 }]}>Recommended</Text>
        <View style={styles.recRow}>
          <Image source={{ uri: remote.r1 }} style={styles.recImg} />
          <Image source={{ uri: remote.r2 }} style={styles.recImg} />
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <BottomItem active label="Home" icon="home" onPress={() => router.replace("/travel")} />
        <BottomItem label="Explore" icon="compass" onPress={() => router.replace("/travel")} />
        <BottomItem label="Search" icon="search" onPress={() => router.replace("/travel")} />
        <BottomItem label="Profile" icon="person" onPress={() => router.replace("/doctor")} />
      </View>
    </View>
  );
}

function CircleCat({ label, icon }: { label: string; icon: keyof typeof Ionicons.glyphMap }) {
  return (
    <View style={styles.circleItem}>
      <View style={styles.circle}>
        <Ionicons name={icon} size={28} color="white" />
      </View>
      <Text style={styles.circleLabel}>{label}</Text>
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
      <Ionicons name={icon} size={26} color={active ? "#F2B94B" : "white"} />
      <Text style={[styles.bottomText, { opacity: active ? 1 : 0.85 }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: PURPLE, paddingTop: 24, paddingBottom: 18 },
  topRow: { paddingHorizontal: 22, flexDirection: "row", alignItems: "center", gap: 14 },

  searchWrap: {
    flex: 1,
    backgroundColor: "white",
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  searchInput: { flex: 1, fontSize: 18, marginRight: 10, color: "#222" },

  userRow: { paddingHorizontal: 22, marginTop: 18, flexDirection: "row", alignItems: "center" },
  avatar: { width: 54, height: 54, borderRadius: 27, backgroundColor: "#ddd" },
  welcome: { color: "white", fontSize: 26, fontWeight: "900" },
  name: { color: "white", fontSize: 18, fontWeight: "500", opacity: 0.95, marginTop: 2 },
  bell: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionRow: {
    marginTop: 18,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 28, fontWeight: "900", color: "#1F1F1F" },

  catGrid: {
    paddingHorizontal: 22,
    marginTop: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 18,
  },
  circleItem: { width: "22%", alignItems: "center", gap: 10 },
  circle: { width: 66, height: 66, borderRadius: 33, backgroundColor: PURPLE, alignItems: "center", justifyContent: "center" },
  circleLabel: { fontSize: 16, fontWeight: "500", color: "#1F1F1F" },

  popRow: { marginTop: 14, paddingHorizontal: 22, flexDirection: "row", justifyContent: "space-between" },
  popImg: { width: "30.5%", height: 96, borderRadius: 18, backgroundColor: "#ddd" },

  recRow: { paddingHorizontal: 22, marginTop: 12, flexDirection: "row", gap: 14 },
  recImg: { flex: 1, height: 115, borderRadius: 18, backgroundColor: "#ddd" },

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
  bottomItem: { alignItems: "center", gap: 8 },
  bottomText: { color: "white", fontSize: 16, fontWeight: "500" },
});