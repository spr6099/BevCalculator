import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
// import { Picker } from "@react-native-picker/picker";
import { useState } from "react";

const bottleSizes = {
  12: "Full",
  24: "Half",
  48: "Quater",
  18: "500 ML",
  9: "1000 ML",
};

export default function App() {
  const [number, setNumber] = useState("");
  const [divisor, setDivisor] = useState(18);

  const num = number === "" ? 0 : Number(number);
  const quotient = Math.floor(num / divisor);
  const remainder = num % divisor;
  const clearAll = () => {
    setNumber("");
    setDivisor(18); // default 1000 ML
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar style="dark" />

        <View style={styles.card}>
          {/* Title */}
          <View style={styles.titleContainer}>
            {/* <Text style={styles.title}>Bevco Calculator</Text> */}
            <Text style={styles.title}>BEVCO CALCULATOR</Text>
          </View>

          {/* Input */}
          <View style={styles.inputWrapper}>
            {!number && (
              <Text style={styles.customPlaceholder}>Enter Quantity</Text>
            )}

            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={number}
              onChangeText={(text) => setNumber(text.replace(/[^0-9]/g, ""))}
            />
          </View>

          {/* Result */}

          <View style={styles.result}>
            <Text style={styles.resultText}>
              <Text style={styles.bigNumber}>{quotient}</Text>
              <Text> Cases </Text>
              <Text style={styles.bigNumber}>{remainder}</Text>
              <Text> Bottles</Text>
            </Text>
          </View>

          {/* Bottle Size Buttons */}
          <View style={styles.buttonGroup}>
            {/* Row 1 */}
            <View style={styles.buttonRow}>
              <Text
                style={[
                  styles.sizeButton,
                  divisor === 12 && styles.activeButton,
                ]}
                onPress={() => setDivisor(12)}
              >
                Full
              </Text>

              <Text
                style={[
                  styles.sizeButton,
                  divisor === 24 && styles.activeButton,
                ]}
                onPress={() => setDivisor(24)}
              >
                Half
              </Text>
              <Text
                style={[
                  styles.sizeButton,
                  divisor === 48 && styles.activeButton,
                ]}
                onPress={() => setDivisor(48)}
              >
                Quarter
              </Text>
            </View>

            {/* Row 2 */}
            <View style={styles.buttonRow}>
              <Text
                style={[
                  styles.sizeButton,
                  divisor === 18 && styles.activeButton,
                ]}
                onPress={() => setDivisor(18)}
              >
                1/2 Litre
              </Text>

              <Text
                style={[
                  styles.sizeButton,
                  divisor === 9 && styles.activeButton,
                ]}
                onPress={() => setDivisor(9)}
              >
                1 Litre
              </Text>
            </View>

            {/* Row 3 */}
            <View style={styles.buttonRow}></View>
          </View>

          {/* Clear Button */}
          <View style={styles.clearButtonContainer}>
            <Text style={styles.clearButton} onPress={clearAll}>
              CLEAR
            </Text>
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            Developed by Saneesh OG @ Mkd Bevco
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5f5f5", // light background
    padding: 20,
    paddingTop: 30,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },

  titleContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  inputWrapper: {
    position: "relative",
  },

  customPlaceholder: {
    position: "absolute",
    top: 18,
    alignSelf: "center",
    fontSize: 20, // smaller placeholder
    color: "#b0b0b0",
    zIndex: 1,
  },

  input: {
    fontSize: 45, // keep input large
    fontWeight: "bold",
    textAlign: "center",
    paddingVertical: 14,
  },
  title: {
    fontSize: 20,
    // fontWeight: "bold", // bold
    fontWeight: "900", // bold
    fontStyle: "italic", // italic
    color: "#d32f2f",
    letterSpacing: 2,
  },

  input: {
    backgroundColor: "#f0f0f0",
    color: "#111",
    paddingVertical: 14,
    fontWeight: "bold",
    borderRadius: 10,
    fontSize: 45,
    marginBottom: 12,
    textAlign: "center",
  },

  result: {
    backgroundColor: "#f3f3f3",
    padding: 18,
    borderRadius: 12,
    marginTop: 15,
    alignItems: "center",
    marginBottom: 10,
  },

  resultText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },

  bigNumber: {
    fontSize: 45,
    fontWeight: "bold",
    color: "#111",
  },

  footer: {
    marginTop: 30,
    textAlign: "center",
    color: "#888",
    fontSize: 12,
  },

  buttonGroup: {
    // marginBottom: 2,
    marginTop: 10,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  sizeButton: {
    flex: 1,
    backgroundColor: "#eeeeee",
    color: "#111",
    paddingVertical: 14,
    marginHorizontal: 5,
    borderRadius: 10,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },

  activeButton: {
    backgroundColor: "#d32f2f", // red active
    color: "#ffffff",
  },

  clearButtonContainer: {
    alignItems: "center",
    marginBottom: 10,
  },

  clearButton: {
    backgroundColor: "#b71c1c", // dark red
    color: "#ffffff",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    fontWeight: "bold",
    fontSize: 15,
    letterSpacing: 1,
  },
});
