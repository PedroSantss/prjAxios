import { View, Text, StyleSheet } from 'react-native'

export default function UserCard({ user }) {

    return (
        <View style={styles.card}>
            <Text style={styles.name}>{user.name}</Text>
            <Text>{user.email}</Text>
        </View>
    )
}

const styles = StyleSheet.create({

    card: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10
    },

    name: {
        fontWeight: 'bold',
        fontSize: 18
    }
})