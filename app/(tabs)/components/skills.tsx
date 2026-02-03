import { StyleSheet, Text, View } from "react-native";

export default function Skills() {
  const SKILLS = [
    {
      title: "Frontend",
      data: [
        "React",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "SCSS",
        "Next.js",
        "React Native",
      ],
    },
    {
      title: "UI & Animation",
      data: [
        "Mantine",
        "Tailwind",
        "Framer Motion",
        "Ant Design",
        "Animate.css",
      ],
    },
    {
      title: "State & Data",
      data: [
        "Redux Toolkit",
        "React Query",
        "Custom Hooks",
        "Tanstack Query",
        "Tanstack Table",
      ],
    },
    { title: "Testing", data: ["Vitest", "Component Testing", "Mocking APIs"] },
    {
      title: "APIs",
      data: ["REST APIs", "Axios", "Zod Validation", "GraphQL"],
    },
  ];
  return (
    <View style={styles.skillSection}>
      <Text style={styles.skillSectionTitle}>Skills</Text>
      {SKILLS.map((group, index) => (
        <View key={index} style={styles.skillGroup}>
          <Text style={styles.skillTitle}>{group.title}</Text>
          <View style={styles.skillList}>
            {group.data.map((skill, i) => (
              <View key={i} style={styles.skillChip}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  skillSection: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  skillSectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111",
  },
  skillGroup: {
    marginBottom: 20,
  },

  skillTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },

  skillList: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  skillChip: {
    backgroundColor: "#e7f0ff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },

  skillText: {
    color: "#007AFF",
    fontWeight: "600",
    fontSize: 13,
  },
});
