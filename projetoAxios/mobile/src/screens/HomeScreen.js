import { View, StyleSheet } from 'react-native'
import ButtonCustom from '../components/ButtonCustom'

export default function HomeScreen({ navigation }) {

    return (
        <View style={styles.container}>

            <ButtonCustom
                title='Ver Usuários'
                onPress={() => navigation.navigate('Users')}
            />

            <ButtonCustom
                title='Usuário Específico'
                onPress={() => navigation.navigate('UserDetails')}
            />

        </View>
    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    }
})