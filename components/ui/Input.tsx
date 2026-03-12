import { TextInput, StyleSheet } from "react-native";
import { ComponentProps } from "react";

import { useState } from "react";
import { COLORS } from "../../constants/color/color";

interface InputProps {
  label: string;
  value: string;
  onUpdateValue: (input: string) => void;
  secure?: boolean;
  keyboardType?: ComponentProps<typeof TextInput>["keyboardType"]; //cho nay hop li khong
  isInvalid: boolean;
}
function Input({
  label,
  value,
  onUpdateValue,
  secure,
  keyboardType,
  isInvalid,
}: InputProps) {
  const [isFocus, setIsFocus] = useState<boolean>(false);
  return (
    <TextInput
      placeholder={label}
      value={value}
      onChangeText={(entered) => onUpdateValue(entered)}
      secureTextEntry={secure}
      keyboardType={keyboardType}
      placeholderTextColor={COLORS.TEXT_INPUT_BORDER_COLOR}
      autoCapitalize="none"
      style={[
        styles.inputStyle,
        isFocus && styles.inputFocus,
        isInvalid && styles.isInvalid,
      ]}
      onFocus={() => {
        setIsFocus(true);
      }}
      onBlur={() => {
        setIsFocus(false);
      }}
    />
  );
}
export default Input;

const styles = StyleSheet.create({
  inputStyle: {
    width: "100%",
    fontSize: 20,
    padding: 16,
    marginBottom: 16,
    borderColor: COLORS.TEXT_INPUT_BORDER_COLOR,
    borderWidth: 1,
    borderRadius: 8,
  },
  inputFocus: {
    borderColor: COLORS.LOGIN_BUTTON_COLOR,
    borderWidth: 1,
  },
  isInvalid: {
    borderColor: "red",
  },
});
