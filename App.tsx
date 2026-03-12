import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import * as SplashScreen from "expo-splash-screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";

import { store } from "./stores/store";
import {
  RootAuthStackParamList,
  RootMainStackParamList,
} from "./types/type_navigation";
import LoginScreen from "./screens/auth_screens/LoginScreen";
import SignupScreen from "./screens/auth_screens/SignupScreen";
import WellcomeScreen from "./screens/main_screens/WellcomeScreen";
import { COLORS } from "./constants/color/color";
import IconButton from "./components/ui/IconButton";
import { logout } from "./stores/slices/authSlice";
import { AppDispatch, RootState } from "./stores/store";
import { useEffect, useState } from "react";
import { authenticate } from "./stores/slices/authSlice";

const StackAuth = createNativeStackNavigator<RootAuthStackParamList>();
const Stack = createNativeStackNavigator<RootMainStackParamList>();
function AuthStack() {
  return (
    <StackAuth.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: COLORS.BACKGROUND_COLOR,
        },
        headerShown: false,
      }}
    >
      <StackAuth.Screen name="login" component={LoginScreen} />
      <StackAuth.Screen name="signup" component={SignupScreen} />
    </StackAuth.Navigator>
  );
}

function Authenticated() {
  const dispatch = useDispatch<AppDispatch>();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.MAIN_COLOR,
        },
        headerTitle: "",
        headerRight: () => {
          return (
            <IconButton
              icon="log-out"
              color="white"
              size={32}
              onPress={() => dispatch(logout())}
            />
          );
        },
      }}
    >
      <Stack.Screen name="wellcome" component={WellcomeScreen} />
    </Stack.Navigator>
  );
}

function Navigation() {
  const isLogin: boolean = useSelector(
    (state: RootState) => state.auth.isAuthenticated,
  );
  return (
    <NavigationContainer>
      {!isLogin && <AuthStack />}
      {isLogin && <Authenticated />}
    </NavigationContainer>
  );
}

function Root() {
  const [isTryingLogin, setIsTryingLogin] = useState<boolean>(true);
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    SplashScreen.preventAutoHideAsync();
    async function fetchToken(): Promise<void> {
      try {
        const token = await AsyncStorage.getItem("token");
        if (token) {
          dispatch(authenticate(token));
        }
      } catch {
        Alert.alert("Fetch token Error");
      } finally {
        setIsTryingLogin(false);
      }
    }
    fetchToken();
  }, []);
  useEffect(() => {
    if (!isTryingLogin) {
      SplashScreen.hideAsync();
    }
  }, [isTryingLogin]);
  return <Navigation />;
}

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <Provider store={store}>
        <Root />
      </Provider>
    </>
  );
}
