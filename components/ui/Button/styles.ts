import { Colors } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: "center",
  },
  gradientWrapper: {
    borderRadius: 999,
  },
  text: {
    fontWeight: "600",
    fontSize: 16,
  },
  pressable: {
    opacity: 0.5,
  },
});

export const buttonStyles = {
  gradient: {
    containerStyle: undefined,
    textStyle: { color: "#fff" },
  },
  outline: {
    containerStyle: { backgroundColor: "transparent" },
    textStyle: { color: Colors.light.primary },
  },
  disabled: {
    containerStyle: { backgroundColor: Colors.light.black200 },
    textStyle: { color: Colors.light.black300 },
  },
};