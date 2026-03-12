import { View, StyleSheet, Alert } from "react-native";
import { useDispatch } from "react-redux";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import Title from "../../components/ui/Title";
import { authenticate } from "../../stores/slices/authSlice";
import AuthContent from "../../components/auth/AuthContent";
import { loginUser } from "../../utils/auth";
import LoadingOverlay from "../../components/ui/LoadingOverlay";
import { AppDispatch } from "../../stores/store";

function LoginScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const storeAuth = async (token: string): Promise<void> => {
    try {
      await AsyncStorage.setItem("token", token);
    } catch {
      Alert.alert("AsyncStorage Error");
    }
  };
  async function loginHandler(email: string, password: string) {
    try {
      setIsAuthenticating(true);
      const token: string = await loginUser(email, password);
      await storeAuth(token);
      dispatch(authenticate(token));
    } catch {
      Alert.alert(
        "Invalid Input",
        "Please check your entered values and try again",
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
        <AuthContent isLogin={true} onAuthenticate={loginHandler} />
      </View>
    </View>
  );
}

export default LoginScreen;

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
