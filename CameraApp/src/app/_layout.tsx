import { Stack } from "expo-router";
import { TextInput, View } from "react-native";

export default function RootLayout() {
  return (
    <View style={{ backgroundColor: "lightgreen", flex: 1 }}>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Home" }}/>
        <Stack.Screen name="camera" options={{ headerShown: false }} />
      </Stack>
    </View>
  );
}
