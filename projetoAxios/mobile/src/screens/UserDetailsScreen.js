import { useEffect, useState } from 'react'

import {
    View,
    Text,
    StyleSheet
} from 'react-native'

import api from '../services/api'

export default function UserDetailsScreen() {

    const [user, setUser] = useState(null)

    async function loadUser() {

        const response = await api.get('/users/1')

        setUser(response.data)
    }

    useEffect(() => {

        loadUser()

    }, [])

    if (!user) {

        return null
    }

    return (

        <View style={styles.container}>

            <Text style={styles.name}>
                {user.name}
            </Text>

            <Text>
                {user.email}
            </Text>

        </View>

    )
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    name: {
        fontSize: 25,
        fontWeight: 'bold'
    }

})