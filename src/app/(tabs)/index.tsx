import { Text, View, StyleSheet } from "react-native";

import { Button } from '@expo/ui'

export default function Index() {
  return (
    <View style={styles.container}>
      <Button label="I am a button"></Button>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
