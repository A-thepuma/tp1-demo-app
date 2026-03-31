// import { Button } from "@react-navigation/elements";
import { Button, Pressable, Switch, Text, View } from "react-native";
import { AppButton } from "@/lib/components/app-button";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10
      }}
    >
      <Text>Un simple texte</Text>
      <Button title="Bouton de base" />
      <Switch style={{alignSelf: "center"}}/>

        <AppButton
          label="Alerte Basique"
          onPress={() => alert('Mon alerte')}
        />
    </View>
  );
}
