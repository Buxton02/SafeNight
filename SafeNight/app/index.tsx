import { View, StyleSheet, Dimensions} from "react-native";
import DefaultButton from "../components/Buttons/defaultButton";
import Text from "../components/Text";
import Title from "../components/Headings/title";

const { width } = Dimensions.get("window");
const boxWidth = width * 0.88 - 10;

export default function Index() {
  return (
    <View style={[styles.container, { width: boxWidth }]}>
      <View style={styles.titleContainer}>
        <Title />
      </View>
      <View style={styles.buttonContainer}>
        <DefaultButton info="Create new party" />
        <Text weight="bold" style={styles.text}>
          or
        </Text>
        <DefaultButton info="Join party" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent", 
    justifyContent: "center",
    alignSelf: 'center',
    
  },
  text: {
    color: 'white',
    fontSize: 24.19,
    borderColor: '#0AAA93',
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 20,
    paddingVertical: 18,
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    
  },
  buttonContainer: {
    flex: 4,
    alignItems: 'center',
    gap: 20,
  },
})