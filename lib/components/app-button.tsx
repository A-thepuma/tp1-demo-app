import type { FC } from "react";
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";

/**
 * Les différentes propriétés que l'on pourra passer à notre bouton.
 * Exemple d'utilisation :
 * <AppButton 
 *    label="Mon bouton" 
 *    onPress={() => console.log("Click")} 
 * />
 */
type Props = {
  /**
   * Le texte qui sera affiché dans le bouton
   */
  label: string,
  /**
   * La fonction qui sera appellée lorsque l'on clique sur le bouton 
   */
  onPress?: () => void,
  /**
   * Des styles additionnels optionnels que nous pourront donner au bouton au besoin
   */
  style?: StyleProp<ViewStyle>,
}

/**
 * Un bouton personnalisé 
 */
export const AppButton: FC<Props> = ({ label, onPress }) => (
  <Pressable onPress={onPress} style={styles.button}>
    <Text style={styles.text}>{label}</Text>
  </Pressable>
);

/**
 * Les différents styles de notre bouton
 */
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    margin: 10,
  },
  text: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
  },
});
