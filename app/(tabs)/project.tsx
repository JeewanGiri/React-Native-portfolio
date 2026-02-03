import { PROJECTS } from "@/constants/data";
import { Link } from "expo-router";
import {
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Project() {
  const openLink = (url: string | null) => {
    if (!url) return;
    Linking.openURL(url);
  };

  return (
    <View style={styles.projectSection}>
      <Text style={styles.projectSectionTitle}>Projects</Text>

      {PROJECTS.map((item) => (
        <Link key={item.id} href={`/project/${item.id}`} asChild>
          <TouchableOpacity>
            <View style={styles.projectCard}>
              <Text style={styles.projectTitle}>{item.title}</Text>
              <Text style={styles.projectTech}>{item.tech}</Text>
              <Text style={styles.projectDesc}>{item.desc}</Text>

              {item.link ? (
                <TouchableOpacity onPress={() => openLink(item.link)}>
                  <View style={styles.button}>
                    <Text style={styles.buttonText}>View Repository</Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <Text style={styles.privateText}>Private Repository</Text>
              )}
            </View>
          </TouchableOpacity>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  projectSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  projectSectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    color: "#111",
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  projectTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  projectTech: {
    color: "#007AFF",
    marginVertical: 6,
    fontSize: 13,
    fontWeight: "600",
  },
  projectDesc: {
    color: "#555",
    lineHeight: 20,
    fontSize: 14,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
  },
  privateText: {
    marginTop: 8,
    color: "#999",
    fontStyle: "italic",
  },
});
