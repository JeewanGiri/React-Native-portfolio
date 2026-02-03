import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function About() {
  const ABOUT_ME = {
    name: "Jeewan Giri",
    role: "Frontend Engineer (React & TypeScript)",
    location: "Nepal",
    description:
      "I am a frontend engineer focused on building scalable web and mobile applications using React, TypeScript and modern UI systems. I specialize in dashboards, API-driven systems, and clean UI architecture with professional testing standards.",
  };
  return (
    <View>
      <View style={styles.header}>
        <Image
          source={require("../../assets/images/profile.jpg")}
          style={styles.profilePic}
        />
        <Text style={styles.name}>{ABOUT_ME.name}</Text>
        <Text style={styles.role}>{ABOUT_ME.role}</Text>
        <Text style={styles.location}>📍 Kathmandu, {ABOUT_ME.location}</Text>

        <View style={styles.socials}>
          <TouchableOpacity>
            <Link href="https://github.com/JeewanGiri">
              <Ionicons name="logo-github" size={22} color="#000" />
            </Link>
          </TouchableOpacity>
          <TouchableOpacity style={{ marginHorizontal: 25 }}>
            <Link href="https://www.linkedin.com/in/jeewan-giri-397778253/">
              <Ionicons name="logo-linkedin" size={22} color="#0a66c2" />
            </Link>
          </TouchableOpacity>
          <TouchableOpacity>
            <Ionicons name="mail" size={22} color="#d93025" />
          </TouchableOpacity>
        </View>
      </View>

      {/* ABOUT */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.aboutText}>{ABOUT_ME.description}</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    padding: 40,
    backgroundColor: "#fff",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
  },

  profilePic: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#007AFF",
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#111",
  },

  role: {
    fontSize: 16,
    color: "#007AFF",
    marginTop: 4,
  },

  location: {
    color: "#666",
    marginVertical: 8,
  },

  socials: {
    flexDirection: "row",
    marginTop: 15,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111",
  },

  aboutText: {
    color: "#444",
    lineHeight: 22,
    fontSize: 15,
  },
});
