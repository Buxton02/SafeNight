import {StyleSheet} from "react-native";
import Text from "../../components/Text";

export default function Title() {
    return (
        <Text weight="bold" style={styles.text}>SafeNight</Text>
    );
}


const styles = StyleSheet.create({
    text: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#0AAA93',
    },
})