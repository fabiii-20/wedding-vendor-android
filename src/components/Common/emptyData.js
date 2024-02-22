import { View, Text } from "react-native";

const EmptyStateMessage = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>No data found</Text>
  </View>
);

export default EmptyStateMessage;
