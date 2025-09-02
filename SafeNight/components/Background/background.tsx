// components/Background.tsx
import { View, StyleSheet } from "react-native";

export default function Background() {
  return (
    <View style={styles.background}>
      <View style={styles.lineOne}></View>
      <View style={styles.lineTwo}></View>
      <View style={styles.content}></View>
      <View style={styles.lineTwo}></View>
      <View style={styles.lineOne}></View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: "#121219",
    zIndex: -1, 
    flexDirection: "row",
  },
  lineOne: {
    backgroundColor : "#a4a4a8ff",
    borderWidth: 1,
    width: "3%",
    opacity: 0.1,
  },
  content: {
    width: "88%",
  },
  lineTwo: {
    backgroundColor : "#6d6d6dff",
    borderWidth: 1,
    width: "3%",
    opacity: 0.1,
  },
});
