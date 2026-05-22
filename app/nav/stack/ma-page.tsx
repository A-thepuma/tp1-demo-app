import { View } from "react-native";
import { Text } from "@react-navigation/elements";
import { Stack } from "expo-router";
import { useRouter } from "expo-router";
import { AppButton } from "@/lib/components/app-button";

export default function MaPageScreen() {

    const router = useRouter();

    return (
        <View>

            <Stack.Screen options={{
                title: "Ma Page",
                headerTitleAlign: "center"
            }} />

            <AppButton
                label='Bouton en arrière'
                onPress={() => router.dismiss()}
            />

            <Text> Ma page</Text>
        </View>

    );

}