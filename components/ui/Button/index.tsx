import { Colors } from "@/constants/theme";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, PressableProps } from "react-native";
import { ThemedText } from "../../themed-text";
import { buttonStyles, styles } from "./styles";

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
      style={({ pressed }) => [
        styles.base,
        containerStyle,
        pressed && !isDisabled && styles.pressable,
      ]}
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
