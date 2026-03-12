import { View, StyleSheet, Text } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { COLORS } from "../../constants/color/color";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { RootAuthStackParamList } from "../../types/type_navigation";
import FlatButton from "../ui/FlatButton";

interface CredentialsType<S> {
  email: S;
  confirmEamil: S;
  password: S;
  confirmPassword: S;
}
interface InvalidCredentialsType<B> {
  invalidEmail: B;
  invalidConfirmEmail: B;
  invalidPassword: B;
  invalidConfirmPassword: B;
}

type AuthFormNavigationProp = NativeStackNavigationProp<RootAuthStackParamList>;

interface AuthFormProps {
  isLogin: boolean;
  onSubmit: (credentials: CredentialsType<string>) => void;
  credentialsIsInvalid: InvalidCredentialsType<boolean>;
}
type ModeInputType = "email" | "confirmEmail" | "password" | "confirmPassword";
function AuthForm({ isLogin, onSubmit, credentialsIsInvalid }: AuthFormProps) {
  const navigation = useNavigation<AuthFormNavigationProp>();
  const {
    invalidEmail,
    invalidConfirmEmail,
    invalidPassword,
    invalidConfirmPassword,
  } = credentialsIsInvalid;
  const [enteredEmail, setEnteredEmail] = useState<string>("");
  const [enteredConfirmEmail, setEnteredConfirmEmail] = useState<string>("");
  const [enteredPassword, setEnteredPassword] = useState<string>("");
  const [enteredConfirmPassword, setEnteredConfirmPassword] =
    useState<string>("");
  function switchAuthModeHandler() {
    if (isLogin) {
      navigation.navigate("signup");
    } else {
      navigation.goBack();
    }
  }
  function updateValueHandler(
    modeInput: ModeInputType,
    inputValue: string,
  ): void {
    switch (modeInput) {
      case "email":
        setEnteredEmail(inputValue);
        break;
      case "confirmEmail":
        setEnteredConfirmEmail(inputValue);
        break;
      case "password":
        setEnteredPassword(inputValue);
        break;
      case "confirmPassword":
        setEnteredConfirmPassword(inputValue);
        break;
    }
  }
  const submitHandler = (): void => {
    onSubmit({
      email: enteredEmail,
      confirmEamil: enteredConfirmEmail,
      password: enteredPassword,
      confirmPassword: enteredConfirmPassword,
    });
  };
  return (
    <View style={styles.container}>
      <View style={styles.areaInputLogin}>
        <Input
          label="Nhập Email"
          value={enteredEmail}
          onUpdateValue={(input) => updateValueHandler("email", input)}
          keyboardType="email-address"
          isInvalid={invalidEmail}
        />
        {!isLogin && (
          <Input
            label="Nhập lại Email"
            value={enteredConfirmEmail}
            onUpdateValue={(input) => updateValueHandler("confirmEmail", input)}
            keyboardType="email-address"
            isInvalid={invalidConfirmEmail}
          />
        )}
        <Input
          label="Nhập mật khẩu"
          value={enteredPassword}
          onUpdateValue={(input) => updateValueHandler("password", input)}
          secure={true}
          isInvalid={invalidPassword}
        />
        {!isLogin && (
          <Input
            label="Nhập lại mật khẩu"
            value={enteredConfirmPassword}
            onUpdateValue={(input) =>
              updateValueHandler("confirmPassword", input)
            }
            secure={true}
            isInvalid={invalidConfirmPassword}
          />
        )}
        <Button isLogin={isLogin} onSubmit={submitHandler} />
        {isLogin && <Text style={styles.forgetPassword}>Quên mật khẩu</Text>}
      </View>
      <View style={styles.areaSignupButton}>
        <FlatButton
          isLogin={isLogin}
          onSwitchAuthMode={switchAuthModeHandler}
        />
      </View>
    </View>
  );
}

export default AuthForm;

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.FORM_INPUT_COLOR,
    borderRadius: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 4, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  areaInputLogin: {
    width: "100%",
    borderColor: COLORS.TEXT_INPUT_BORDER_COLOR,
    borderBottomWidth: 1,
    alignItems: "center",
  },
  forgetPassword: {
    color: COLORS.MAIN_COLOR,
    fontSize: 15,
    fontWeight: 600,
    marginVertical: 25,
  },
  areaSignupButton: {
    width: "100%",
    alignItems: "center",
    height: 100,
    paddingVertical: 20,
  },
});
