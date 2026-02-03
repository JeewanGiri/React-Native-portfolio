import { PROJECTS } from "@/constants/data";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProjectDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Project not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Project Details</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.title}>{project.title}</Text>

        <View style={styles.techBadge}>
          <Text style={styles.techText}>{project.tech}</Text>
        </View>

        <Text style={styles.description}>{project.desc}</Text>

        {project.link && (
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>View Repository</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2eded",
    padding: 20,
    marginTop: 40,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },

  headerTitle: {
    color: "#191818",
    fontSize: 18,

    fontWeight: "700",
    marginLeft: 15,
  },

  card: {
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

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111",
    marginBottom: 10,
  },

  techBadge: {
    backgroundColor: "#43f80746",
    alignSelf: "flex-start",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 15,
  },

  techText: {
    color: "#111111bb",
    fontSize: 12,
    fontWeight: "700",
  },

  description: {
    fontSize: 15,
    color: "#111",
    lineHeight: 22,
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },

  center: {
    flex: 1,
    backgroundColor: "#9ceb92",
    alignItems: "center",
    justifyContent: "center",
  },

  error: {
    color: "#fff",
    fontSize: 18,
  },
});
