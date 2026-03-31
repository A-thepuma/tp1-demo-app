// import { Button } from "@react-navigation/elements";
// import { AppButton } from "@/lib/components/app-button";

import { AppInput } from "@/lib/components/app-input";
import React from 'react';
import { Text, TextInput, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


export default function FormScreen() {

  const [prenom, onChangePrenom] = React.useState('');
  const [nom, onChangeNom] = React.useState('');

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 10
      }}
    >
      <Text>Formulaire de bienvenue</Text>

      
      <SafeAreaProvider>
      <SafeAreaView>
        <Text> Prénom</Text>

        <TextInput
          placeholder="Prénom..."
          onChangeText={onChangePrenom}
          value={prenom}
        />
      <Text> Nom</Text>
        <TextInput
          onChangeText={onChangeNom}
          value={nom}
          placeholder="Nom..."
        />
      </SafeAreaView>
    </SafeAreaProvider>

        <AppInput
          label="Créer l'utilisateur"
          onPress={() => alert('Bienvenue ' + prenom + nom)}
        />
    </View>
  );
}
