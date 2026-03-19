import { useThemeColors } from "@/hooks/useThemeColors";
import { View, StyleSheet } from "react-native";

type Props = {
    checked: boolean;
}

export function Radio({checked}: Props) {
    const colors = useThemeColors();
    return (
        <View style={[styles.radio, {borderColor: colors.tint}]}>
            {checked && <View style={[styles.radioInner, {backgroundColor: colors.tint}]}/>}
        </View>
    );
}

const styles = StyleSheet.create({
    radio: {
        width: 13.53,
        height: 13.53,
        borderStyle: "solid",
        borderWidth: 1,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center"
    },
    radioInner: {
        borderRadius: 6,
        width: 6,
        height: 6,  
    }
})