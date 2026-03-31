import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
		
		{/* À ajouter */}
    <Stack.Screen 
	    name="index"
	    options={{
        title: "Accueil",
        headerTitleAlign: "center"
      }} 
    />    
    {/* /À ajouter */}
    
  </Stack>;
}    