import { useRouter } from "expo-router";
import { Button, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Cart() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20 }}>Cart Page 🛒</Text>

        <Button title="Checkout" onPress={() => router.push("/checkout")} />
      </View>
    </SafeAreaView>
  );
}
