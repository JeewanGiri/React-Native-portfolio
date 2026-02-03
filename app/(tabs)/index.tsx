import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import TabLayout from "./_layout";
import About from "./about";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Skills from "./components/skills";
import Project from "./project";

export default function PortfolioApp() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <About />
      <TabLayout />
      <Project />
      <Skills />
      <Contact />
      <Footer />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faf9f9",
    color: "#fff",
  },
});
