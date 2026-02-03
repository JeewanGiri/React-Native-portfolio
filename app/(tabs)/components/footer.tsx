import { Ionicons } from "@expo/vector-icons";
import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Footer() {
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      {/* Left Side */}
      <View>
        <Text style={styles.name}>Jeewan Giri</Text>
        <Text style={styles.copy}>
          © {new Date().getFullYear()} All rights reserved
        </Text>
        <Text style={styles.copy}>📩 jeewangiri123456@gmail.com</Text>
        <Text style={styles.copy}>Made with React Native ❤️</Text>
      </View>
      {/* Right Side - Social Icons */}
      <View style={styles.socials}>
        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() => openLink("https://github.com/JeewanGiri")}
        >
          <Ionicons name="logo-github" size={20} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() =>
            openLink("https://www.linkedin.com/in/jeewan-giri-397778253/")
          }
        >
          <Ionicons name="logo-linkedin" size={20} color="#0a66c2" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconWrapper}
          onPress={() => openLink("mailto:jeewangiri@gmail.com")}
        >
          <Ionicons name="mail" size={20} color="#ea4335" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0b0b0b",
    paddingVertical: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#222",
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
  },

  copy: {
    fontSize: 12,
    marginTop: 4,
    color: "#aaa",
  },

  socials: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconWrapper: {
    backgroundColor: "#1c1c1c",
    padding: 10,
    borderRadius: 50,
    marginLeft: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
});
