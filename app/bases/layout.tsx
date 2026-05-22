import { COLORS } from "@/lib/colors";
import { Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { maxLength } from "zod";

export default function LayoutScreen() {
  return <SafeAreaView style={{ flex: 1 }}>
    <Stack.Screen options={{
      title:"Layout",
      headerTitleAlign: "center"
    }} />

    <View style={{padding: 8, gap: 8, flexDirection: "row"}}>

      <View style={[styles.filled, {flex: 1}]}>
        <Text style={styles.text}>50%</Text>
      </View>

      <View style={[styles.filled, {flex: 1}]}>
        <Text style={styles.text}>50%</Text>
      </View>

    </View>

    <View style={{padding: 8, gap: 8, flexDirection: "row"}}>

      <View style={[styles.filled, {flex: 0.8}]}>
        <Text style={styles.text}>Largeur contenu</Text>
      </View>

      <View style={[styles.filled, {flex: 1}]}>
        <Text style={styles.text}>Le reste</Text>
      </View>

      
    </View>
    <View style={{padding: 10}}>
      <View style={[styles.filled, {width:'100%', height: 400} ]}>
              <Text style={styles.text}>Le reste de la page</Text>
      </View>
    </View>

    <View style={{padding: 8, gap: 8, flexDirection: "row"}}>

      <View style={[styles.filled, {flex: 1}]}>
        <Text style={styles.text}>25%</Text>
      </View>

      <View style={[styles.filled, {flex: 2}]}>
        <Text style={styles.text}>50%</Text>
      </View>

      <View style={[styles.filled, {flex: 3}]}>
        <Text style={styles.text}>25%</Text>
      </View>
    </View>
    
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  filled: {
    backgroundColor: COLORS.primary,
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 32,
    paddingHorizontal: 8,
  },
  text: {
    color: 'white',
    fontWeight: "600",
    fontSize: 18
  }
});