import { Link, Stack } from "expo-router";
import { View } from "react-native";
import { AppButton } from "@/lib/components/app-button";
import { useRouter } from "expo-router";

export default function MiseEnPageScreen() {

    const router = useRouter();

    return (

        <View>


            <Stack.Screen options={{
                title: "Mise en page",
                headerTitleAlign: "center"
            }} />

            <AppButton
                label='Bouton en arrière'
                onPress={() => router.dismiss()}
            />

            <Link
                href="../nav/stack/ma-page"
                className="text-blue-600 hover:text-blue-800 font-medium underline underline-offset-4 decoration-2 transition-colors duration-200"
            > Ma page </Link>


        </View>

    );
}