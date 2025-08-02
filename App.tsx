import { StatusBar } from 'expo-status-bar';
import { Button, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import CustomInput from './src/components/CustomInput';
import CustomPressable from './src/components/CustomPressable';

export default function App() {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'android' ? 'padding' : 'height'} style={styles.container}>
      <Text style={styles.header} >Sign In</Text>
      <CustomInput placeholder='Email'
        autoFocus={true}
        autoCapitalize='none'
        keyboardType='email-address'
        autoComplete='email'
      />

      <CustomInput placeholder='Password' secureTextEntry />
      <CustomPressable
        title="Sign In"
        onPress={() => alert('Sign In Pressed')}
        style={{backgroundColor:"#007BFF"}}
      />
     <CustomPressable 
        title="Sign In With Google" 
        onPress={() => alert('Google Sign In Pressed')}
      />
      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  pressabletext: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  pressable: {
    backgroundColor: '#a124efff',
    padding: 10,
    borderRadius: 5,
    marginVertical: 20,
    width: '80%',
  }
});
