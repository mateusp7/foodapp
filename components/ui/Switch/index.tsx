import { Colors } from "@/constants/theme";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Pressable,
  PressableProps,
  StyleSheet,
  ViewStyle,
} from "react-native";

const TRACK_WIDTH = 56;
const TRACK_HEIGHT = 32;
const THUMB_SIZE = 24;
const HORIZONTAL_PADDING = (TRACK_HEIGHT - THUMB_SIZE) / 2;
const THUMB_MIN = HORIZONTAL_PADDING;
const THUMB_MAX = TRACK_WIDTH - THUMB_SIZE - HORIZONTAL_PADDING;
const THUMB_TOP = (TRACK_HEIGHT - THUMB_SIZE) / 2;

type SwitchProps = Omit<PressableProps, "onPress"> & {
  containerStyle?: ViewStyle;
};

export const Switch = ({ containerStyle, ...rest }: SwitchProps) => {
  const [isEnabled, setIsEnabled] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isEnabled ? 1 : 0,
      duration: 200,
      easing: Easing.out(Easing.circle),
      useNativeDriver: false,
    }).start();
  }, [animation, isEnabled]);

  const handleToggle = () => {
    setIsEnabled((prev) => !prev);
  };

  const trackBackground = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.light.black300, Colors.systemGreen],
  });

  const thumbTranslate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [THUMB_MIN, THUMB_MAX],
  });

  return (
    <Pressable
      onPress={handleToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: isEnabled }}
      style={({ pressed }) => [
        styles.pressable,
        pressed && styles.pressed,
        containerStyle,
      ]}
      {...rest}
    >
      <Animated.View style={[styles.track, { backgroundColor: trackBackground }]}>
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [{ translateX: thumbTranslate }],
            },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressable: {
    alignSelf: "flex-start",
  },
  pressed: {
    opacity: 0.9,
  },
  track: {
    width: TRACK_WIDTH,
    height: TRACK_HEIGHT,
    borderRadius: TRACK_HEIGHT / 2,
    position: "relative",
    justifyContent: "center",
    backgroundColor: Colors.light.black300,
  },
  thumb: {
    position: "absolute",
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    top: THUMB_TOP,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: Colors.light.black100,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 1,
  },
});
