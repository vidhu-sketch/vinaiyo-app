import { StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Tracking() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={{ padding: 20 }}>
        <Text>📦 Order Tracking</Text>
        <Text>✅ Order Placed</Text>
        <Text>🚚 Shipped</Text>
        <Text>🏠 Delivered</Text>
      </View>
    </SafeAreaView>
  );
}
