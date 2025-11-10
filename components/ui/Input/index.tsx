import { forwardRef, useState } from "react";
import {
  ColorSchemeName,
  StyleProp,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { ThemedText } from "../../themed-text";
import { styles } from "./styles";

type InputProps = TextInputProps & {
  label: string;
  helperText?: string;
  errorMessage?: string;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
};

type InputColors = {
  background: string;
  border: string;
  text: string;
  placeholder: string;
  helper: string;
  error: string;
  accent: string;
};

const buildInputColors = (theme: ColorSchemeName): InputColors => {
  if (theme === "dark") {
    return {
      background: Colors.dark.background,
      border: Colors.dark.icon,
      text: Colors.light.black400,
      placeholder: Colors.light.black300,
      helper: Colors.dark.icon,
      error: Colors.light.primary,
      accent: Colors.light.accent,
    };
  }

  return {
    background: Colors.light.black100,
    border: Colors.light.black200,
    text: Colors.light.black400,
    placeholder: Colors.light.black300,
    helper: Colors.light.black300,
    error: Colors.light.primary,
    accent: Colors.light.accent,
  };
};

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      helperText,
      errorMessage,
      style,
      containerStyle,
      inputStyle,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const scheme = useColorScheme();
    const palette = buildInputColors(scheme);
    const [isFocused, setIsFocused] = useState(false);

    const hasError = Boolean(errorMessage);
    const helperContent = hasError ? errorMessage : helperText;
    const helperColor = hasError ? palette.error : palette.helper;
    const borderColor = hasError
      ? palette.error
      : isFocused
      ? palette.accent
      : palette.border;

    return (
      <View style={[styles.wrapper, containerStyle]}>
        <ThemedText style={[styles.label, { color: palette.text }]}>
          {label}
        </ThemedText>

        <TextInput
          ref={ref}
          placeholderTextColor={palette.placeholder}
          style={[
            styles.input,
            {
              backgroundColor: palette.background,
              borderColor,
              color: palette.text,
            },
            style,
            inputStyle,
          ]}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          {...rest}
        />
        <View style={styles.helperWrapper}>
          {hasError && (
            <Ionicons name="alert-circle" size={24} color={palette.error} />
          )}
          {helperContent ? (
            <ThemedText style={[styles.helper, { color: helperColor }]}>
              {helperContent}
            </ThemedText>
          ) : null}
        </View>
      </View>
    );
  }
);

Input.displayName = "Input";
