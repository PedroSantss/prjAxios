import { View, Text, StyleSheet } from 'react-native'
import InputCustom from '../components/InputCustom'
import ButtonCustom from '../components/ButtonCustom'

export default function RegisterScreen({ navigation }) {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Cadastro</Text>

            <InputCustom placeholder='Nome' />
            <InputCustom placeholder='Email' />
            <InputCustom placeholder='Senha' secureTextEntry />

            <ButtonCustom
                title='Criar Conta'
                onPress={() => navigation.navigate('Login')}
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