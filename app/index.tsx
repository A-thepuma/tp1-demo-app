import { Button } from "@react-navigation/elements";
import { Switch, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      
      }}
    >
      <Text>Un simple texte</Text>
      <Button> Bouton de base </Button>
      <Switch style={{alignSelf: "center"}}/>
    </View>
  );
}
