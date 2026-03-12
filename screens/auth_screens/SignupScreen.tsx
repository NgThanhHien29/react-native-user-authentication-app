import { View, StyleSheet, Alert } from "react-native";
import { useState } from "react";
import { useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import Title from "../../components/ui/Title";
import { AppDispatch } from "../../stores/store";
import { createUser } from "../../utils/auth";
import { authenticate } from "../../stores/slices/authSlice";
import LoadingOverlay from "../../components/ui/LoadingOverlay";
import AuthContent from "../../components/auth/AuthContent";
import { RootAuthStackParamList } from "../../types/type_navigation";

type SignupScreenStackNavigationProp = NativeStackNavigationProp<
  RootAuthStackParamList,
  "signup"
>;

function SignupScreen() {
  const navigation = useNavigation<SignupScreenStackNavigationProp>();
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const dispatch = useDispatch<AppDispatch>();
  const authStore = async (token: string): Promise<void> => {
    try {
      await AsyncStorage.setItem("token", token);
    } catch {
      Alert.alert("AsyncStorage Error");
    }
  };
  async function signupHandler(email: string, password: string): Promise<void> {
    try {
      setIsAuthenticating(true);
      const token: string = await createUser(email, password);
      await authStore(token);
      dispatch(authenticate(token));
      navigation.navigate("login");
    } catch {
      Alert.alert(
        "Invalid Input",
        "Please check your input. Make sure all entered values are valid",
      );
    } finally {
      setIsAuthenticating(false);
    }
  }
  if (isAuthenticating) {
    return <LoadingOverlay />;
  }
  return (
    <View style={styles.container}>
      <View style={styles.areaTitle}>
        <Title>Authentication App</Title>
      </View>
      <View style={styles.areaFormInput}>
        <AuthContent isLogin={false} onAuthenticate={signupHandler} />
      </View>
    </View>
  );
}

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  areaTitle: {
    width: "100%",
    marginTop: 100,
  },
  areaFormInput: {
    width: "100%",
    flex: 1,
    marginTop: 20,
    paddingHorizontal: 20,
  },
});
