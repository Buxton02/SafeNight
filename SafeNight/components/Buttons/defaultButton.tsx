import { Pressable, StyleSheet} from "react-native";
import Text from "../../components/Text";


type Props = {
    info: string;
}

export default function defaultButton({info} : Props) {
  return (
    <Pressable style={styles.container}>
        <Text weight="semibold" style={styles.info}>{info}</Text>
    </Pressable>
  );
}   

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: '#0AAA93',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    width: '100%',
  },
  info: {
    color: 'white',
    fontWeight: 'bold',
  },
})