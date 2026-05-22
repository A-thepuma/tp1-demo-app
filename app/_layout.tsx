import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="bases/layout"
        options={{
          title: "Mise en page",
          headerTitleAlign: "center",
        }}
      />

    </Stack>

    
  );
}