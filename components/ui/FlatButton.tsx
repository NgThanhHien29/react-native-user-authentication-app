import { Pressable, Text, StyleSheet } from "react-native";

import { COLORS } from "../../constants/color/color";

interface FlatButtonProps {
  isLogin: boolean;
  onSwitchAuthMode: () => void;
}
function FlatButton({ isLogin, onSwitchAuthMode }: FlatButtonProps) {
  return (
    <Pressable
      onPress={onSwitchAuthMode}
      style={({ pressed }) => [styles.wrapperButton, pressed && styles.pressed]}
    >
      <Text style={styles.textButton}>
        {isLogin ? "Tạo tài khoản mới" : "Bạn đã có tài khoản rồi ư?"}
      </Text>
    </Pressable>
  );
}
export default FlatButton;
const styles = StyleSheet.create({
  wrapperButton: {
    backgroundColor: COLORS.SIGNUP_BUTTON_COLOR,
    alignItems: "center",

    marginTop: 4,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.8,
  },
  textButton: {
    color: COLORS.TEXT_LOGIN_BUTTON_COLOR,
    fontSize: 20,
    fontWeight: "bold",
    padding: 16,
  },
});
