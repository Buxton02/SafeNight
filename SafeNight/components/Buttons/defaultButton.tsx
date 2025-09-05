import { Pressable, StyleSheet } from "react-native";
import Text from "../../components/Text";

type Props = {
  info: string;
  onPress?: () => void;
};

export default function DefaultButton({ info, onPress}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed, // darker + shrink when pressed
      ]}
    >
      <Text weight="semibold" style={styles.info}>
        {info}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: "#0AAA93",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    width: "100%",
  },
  pressed: {
    backgroundColor: "#088a76",
    transform: [{ scale: 0.98 }],
  },
  info: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
