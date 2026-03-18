import { useLocalSearchParams, useRouter } from "expo-router";
import { Button, StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Product() {
  const { name, price } = useLocalSearchParams();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 22 }}>{name}</Text>
        <Text style={{ marginVertical: 10 }}>₹{price}</Text>

        <Button title="Add to Cart" onPress={() => router.push("/cart")} />
      </View>
    </SafeAreaView>
  );
}
