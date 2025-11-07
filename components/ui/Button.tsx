import { Pressable, PressableProps, StyleSheet } from "react-native";
import { ThemedText } from "../themed-text";
import { Colors } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

type ButtonVariant = "gradient" | "outline" | "disabled";
type ButtonSize = "md" | "lg";

type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  title,
  variant = "gradient",
  disabled,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || variant === "disabled";
  const { containerStyle, textStyle } = buttonStyles[variant];

  const content = (
    <Pressable
      disabled={isDisabled}
      style={({ pressed }) => {
        console.log(pressed)
        return [
          styles.base,
          containerStyle,
          pressed && !isDisabled && styles.pressable,
        ];
      }}
      {...rest}
    >
      <ThemedText style={[styles.text, textStyle]}>{title}</ThemedText>
    </Pressable>
  );

  if (variant === "gradient") {
    return (
      <LinearGradient
        colors={[Colors.light["gradient-one"], Colors.light["gradient-two"]]}
        style={styles.gradientWrapper}
      >
        {content}
      </LinearGradient>
    );
  }

  return content;
}

const styles = StyleSheet.create({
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
    opacity: 0.5
  },
});

const buttonStyles = {
  gradient: {
    containerStyle: undefined,
    textStyle: { color: "#fff" },
  },
  outline: {
    containerStyle: { backgroundColor: "transparent" },
    textStyle: { color: Colors.light.primary },
  },
  disabled: {
    containerStyle: { backgroundColor: Colors.light.black300 },
    textStyle: { color: Colors.light.black200 },
  },
};
