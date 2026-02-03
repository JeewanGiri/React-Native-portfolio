import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Error", "All fields are required");
      return;
    }
    const mailto = `mailto:jeewangiri@gmail.com?subject=Contact from ${name}&body=${message}%0A%0AFrom: ${email}`;
    Linking.openURL(mailto);

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <Text style={styles.title}>Contact Me</Text>
      <Text style={styles.subtitle}>
        Have a project or opportunity? Let’s talk.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        placeholderTextColor="#131212"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Your Email"
        placeholderTextColor="#131212"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Your Message"
        placeholderTextColor="#131212"
        multiline
        numberOfLines={4}
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Send Message</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eeebebb7",
    padding: 20,
    borderRadius: 16,
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    margin: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111010",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 13,
    color: "#6f6f6f",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    color: "#fff",
    marginBottom: 14,
    fontSize: 14,
  },

  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
