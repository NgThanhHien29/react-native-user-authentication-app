import { Ionicons } from "@expo/vector-icons";
import { Alert, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, ComponentProps } from "react";

import LoadingOverlay from "./LoadingOverlay";

interface IconButtonProps {
  icon: ComponentProps<typeof Ionicons>["name"];
  color: string;
  size: number;
  onPress(): void;
}
function IconButton({ icon, color, size, onPress }: IconButtonProps) {
  const [isRemovingToken, setIsRemovingToken] = useState<boolean>(false);
  async function logoutHandler() {
    try {
      setIsRemovingToken(true);
      await AsyncStorage.removeItem("token");
      onPress(); // dispatch logout
    } catch {
      Alert.alert("Remove Token Error");
    } finally {
      setIsRemovingToken(false);
    }
  }
  if (isRemovingToken) {
    return <LoadingOverlay />;
  }
  return (
    <TouchableOpacity onPress={logoutHandler} activeOpacity={0.7}>
      <Ionicons name={icon} color={color} size={size} />
    </TouchableOpacity>
  );
}

export default IconButton;
