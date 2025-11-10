import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedView } from "@/components/themed-view";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";

export default function HomeScreen() {
  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={{
        top: "maximum",
        bottom: "additive",
        left: "additive",
        right: "additive",
      }}
    >
      <ThemedView style={styles.container}>
        <Button title="Teste" variant="gradient" />
        <Button title="Create an account" variant="outline" />
        <Button title="Create an account" variant="disabled" disabled />

        <Input
          placeholder="teste"
          errorMessage="Can't leave field empty"
          label="Email Address"
        />
        <Switch />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
});
