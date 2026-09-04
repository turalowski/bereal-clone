
import { Text, View, StyleSheet } from "react-native";
import { Image } from 'expo-image'

export default function About() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/about.tsx to edit this screen.</Text>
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
