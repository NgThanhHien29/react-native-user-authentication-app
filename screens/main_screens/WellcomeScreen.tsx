import { Text, View, StyleSheet, Alert } from "react-native";
import axios from "axios";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";

import { COLORS } from "../../constants/color/color";
import LoadingOverlay from "../../components/ui/LoadingOverlay";
import { RootState } from "../../stores/store";

function WellcomeScreen() {
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const token = useSelector((state: RootState) => state.auth.token);
  useEffect(() => {
    async function fetchMessage(): Promise<void> {
      setIsFetching(true);
      try {
        const response = await axios.get<string>(
          "https://react-native-course-c8352-default-rtdb.asia-southeast1.firebasedatabase.app/message.json?auth=" +
            token,
        );
        setMessage(response.data);
      } catch {
        Alert.alert("Fetching message error");
      } finally {
        setIsFetching(false);
      }
    }
    fetchMessage();
  }, [token]);
  if (isFetching) {
    return <LoadingOverlay />;
  }
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Wellcome Screen</Text>
      <Text style={styles.content}>{message}</Text>
    </View>
  );
}

export default WellcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontWeight: "bold",
    fontSize: 24,
    color: COLORS.MAIN_COLOR,
  },
  content: {
    fontSize: 20,
    color: COLORS.MAIN_COLOR,
  },
});
