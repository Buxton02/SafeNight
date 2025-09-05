import { View, StyleSheet, Dimensions} from "react-native";
import {useRouter} from "expo-router";
import DefaultButton from "../components/Buttons/defaultButton";
import Text from "../components/Text";
import Title from "../components/Headings/title";

const { width } = Dimensions.get("window");
const boxWidth = width * 0.88 - 10;

export default function Index() {

  const router = useRouter();

  return (
    <View style={[styles.container, { width: boxWidth }]}>
      <View style={styles.titleContainer}>
        <Title />
      </View>
      <View style={styles.buttonContainer}>
        <DefaultButton info="Create new party" onPress={() => router.push("/createParty")} />
        <Text weight="semibold" style={styles.text}>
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
    fontSize: 18,
    borderColor: '#0AAA93',
    borderWidth: 1,
    borderRadius: 50,
    paddingHorizontal: 20,
    paddingVertical: 18,
    boxShadow: '-2px 3px 75px 28px rgba(10,170,147,0.68), 1px -1px 36px 4px rgba(10,170,147,0.68) inset',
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