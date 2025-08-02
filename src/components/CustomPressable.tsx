import { Pressable, PressableProps, StyleSheet, Text, View } from "react-native";

type CustomPressableProps = {
  title: string;
  // You can add more custom props here
} & PressableProps;

export default function CustomPressable(props: CustomPressableProps) {
  const { title, style, ...rest } = props;
  
  return (
    <Pressable 
      {...rest} 
      style={({ pressed }) => [
        styles.pressable,
        typeof style === 'function' ? style({ pressed }) : style,
        pressed && styles.pressed
      ]}
    >
      <Text style={styles.pressableText}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    backgroundColor: '#a124efff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressableText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
});