import { View, Text, StyleSheet } from 'react-native'
import InputCustom from '../components/InputCustom'
import ButtonCustom from '../components/ButtonCustom'

export default function LoginScreen({ navigation }) {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Login</Text>

            <InputCustom
                placeholder='Email'
            />

            <InputCustom
                placeholder='Senha'
                secureTextEntry
            />

            <ButtonCustom
                title='Entrar'
                onPress={() => navigation.navigate('Home')}
            />

            <ButtonCustom
                title='Cadastrar'
                onPress={() => navigation.navigate('Register')}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    }
})