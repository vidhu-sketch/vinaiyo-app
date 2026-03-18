import { useRouter } from "expo-router";
import { Alert, Button, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Checkout() {
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20 }}>Checkout</Text>

        <Button
          title="Place Order"
          onPress={() => {
            Alert.alert("Order Placed!");
            router.push("/tracking");
          }}
        />
      </View>
    </SafeAreaView>
  );
}
