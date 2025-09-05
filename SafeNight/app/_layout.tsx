import { Stack } from "expo-router";
import { SafeAreaView, StyleSheet, View, Text } from "react-native";
import Background from "../components/Background/background";
import { useFonts, Inter_400Regular, Inter_700Bold, Inter_600SemiBold } from "@expo-google-fonts/inter";


export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_700Bold,
    Inter_600SemiBold
  });

  if (!fontsLoaded) {
    return null; // or <AppLoading /> if you prefer
  }

  return (
    <View style={styles.container}>
      <Background />
      <SafeAreaView style={styles.content}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "none",
            contentStyle: { backgroundColor: "transparent" },
          }}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  content: {
    flex: 1,
  },
});
