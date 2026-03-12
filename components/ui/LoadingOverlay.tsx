import { View, ActivityIndicator, StyleSheet } from "react-native";
import { COLORS } from "../../constants/color/color";
export default function LoadingOverlay() {
  return (
    <View style={styles.wrapper}>
      <ActivityIndicator size={"large"} color={COLORS.MAIN_COLOR} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
