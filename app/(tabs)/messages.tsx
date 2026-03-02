import { View, Text, StyleSheet, Image, ScrollView, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { remote } from "@/constants/remoteImages";

const BLUE = "#3F60A0";
const BG = "#F5F5F5";

export default function MessagesScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: BG }}>
      <View style={styles.topArea}>
        <View style={styles.topBlueBlob} />
        <View style={styles.mailBtn}>
          <Ionicons name="mail-outline" size={22} color={BLUE} />
          <Ionicons name="add" size={14} color={BLUE} style={styles.plus} />
        </View>
      </View>

      <Text style={styles.title}>Messages & Chat</Text>
      <View style={styles.line} />

      <View style={styles.actionsRow}>
        <Text style={styles.actionText}>Mark all read</Text>
        <View style={styles.sortRow}>
          <Text style={styles.actionText}>Sort by time</Text>
          <Ionicons name="caret-down" size={14} color="#2B2B2B" />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 110 }}>
        <View style={{ paddingHorizontal: 22, marginTop: 14 }}>
          <Msg photo={remote.c1} name="Claudia Alves" text="Do more of what you love." time="3m ago" badge="3" />
          <Msg photo={remote.c2} name="Dani Martinez" text="Do your own thing." time="5m ago" badge="1" />
          <Msg photo={remote.c3} name="Kimberly Nguyen" text="Kindness is beautiful." time="1h ago" badge="2" />
          <Msg photo={remote.c4} name="Mariana Napolitani" text="Live your purpose." time="2h ago" badge="1" />
          <Msg photo={remote.c5} name="Olivia Wilson" text="You got this." time="5h ago" />
          <Msg photo={remote.c6} name="Rachelle Beaudry" text="You're wonderful." time="Yesterday" />
          <Msg photo={remote.c7} name="Soo Jin Ae" text="Keep it simple." time="Yesterday" />
        </View>
      </ScrollView>

      <View style={styles.bottomShapeRight} />


      <View style={styles.bottomNav}>
        <BottomItem label="Home" icon="home-outline" active onPress={() => router.replace("/doctor")} />
        <BottomItem label="Chat" icon="chatbubble-outline" onPress={() => router.replace("/messages")} />
        <BottomItem label="Mail" icon="notifications-outline" onPress={() => router.replace("/messages")} />
        <BottomItem label="Profile" icon="person-outline" onPress={() => router.replace("/travel")} />
      </View>
    </View>
  );
}

function Msg({
  photo,
  name,
  text,
  time,
  badge,
}: {
  photo: string;
  name: string;
  text: string;
  time: string;
  badge?: string;
}) {
  return (
    <View style={styles.msgCard}>
      <Image source={{ uri: photo }} style={styles.msgAvatar} />
      <View style={{ flex: 1, marginLeft: 14 }}>
        <Text style={styles.msgName}>{name}</Text>
        <Text style={styles.msgText}>{text}</Text>
      </View>

      <View style={{ alignItems: "flex-end", gap: 10 }}>
        {badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{badge}</Text>
          </View>
        ) : (
          <View style={{ width: 28, height: 28 }} />
        )}
        <Text style={styles.msgTime}>{time}</Text>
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
    <Pressable onPress={onPress} style={styles.navItem}>
      <Ionicons name={icon} size={26} color={active ? BLUE : "#2F4D83"} />
      <Text style={[styles.navText, { color: active ? BLUE : "#2F4D83" }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  topArea: { height: 160, backgroundColor: BG, overflow: "hidden" },
  topBlueBlob: {
    position: "absolute",
    left: -30,
    top: -20,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: BLUE,
  },
  mailBtn: {
    position: "absolute",
    left: 22,
    top: 44,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  plus: { position: "absolute", right: 10, bottom: 10 },

  title: { marginTop: -98, textAlign: "center", fontSize: 34, fontWeight: "500", color: "#2B2B2B" },
  line: { height: 2, backgroundColor: BLUE, marginTop: 12, marginHorizontal: 90, opacity: 0.8 },

  actionsRow: {
    marginTop: 18,
    paddingHorizontal: 34,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  actionText: { fontSize: 18, fontWeight: "500", color: "#2B2B2B" },
  sortRow: { flexDirection: "row", alignItems: "center", gap: 10 },

  msgCard: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  msgAvatar: { width: 62, height: 62, borderRadius: 31, backgroundColor: "#ddd" },
  msgName: { fontSize: 26, fontWeight: "900", color: "#3A3A3A" },
  msgText: { marginTop: 2, fontSize: 18, fontWeight: "500", color: "#4B4B4B" },
  msgTime: { fontSize: 16, fontWeight: "500", color: "#A3A3A3" },

  badge: { width: 28, height: 28, borderRadius: 14, backgroundColor: BLUE, alignItems: "center", justifyContent: "center" },
  badgeText: { color: "white", fontSize: 16, fontWeight: "800" },

  bottomShapeRight: {
    position: "absolute",
    right: -10,
    bottom: 92,
    width: 90,
    height: 160,
    backgroundColor: BLUE,
    borderTopLeftRadius: 18,
    borderBottomLeftRadius: 18,
    opacity: 0.95,
  },

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 92,
    backgroundColor: "white",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 10,
  },
  navItem: { alignItems: "center", gap: 8 },
  navText: { fontSize: 16, fontWeight: "500" },
});