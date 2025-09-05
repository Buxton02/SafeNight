import Text from "../components/Text";
import { View, StyleSheet } from "react-native";
import DefaultButton from "../components/Buttons/defaultButton";
import Title from "../components/Headings/title";

export default function CreateParty() {
  return (
    <View style={styles.container}>
      <Title />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})