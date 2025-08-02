import { TextInput, StyleSheet, TextInputProps } from "react-native";

type customInputProps={}&TextInputProps;
export default function CustomInput(props: customInputProps) {
    return (
        <TextInput  {...props} style={styles.input} />
    );
}

const styles = StyleSheet.create({
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 12,
        paddingHorizontal: 10,
        width: '80%',
    },
});