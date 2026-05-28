import { TextInput, StyleSheet } from 'react-native'

export default function InputCustom(props) {

    return (
        <TextInput
            style={styles.input}
            {...props}
        />
    )
}

const styles = StyleSheet.create({

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        borderRadius: 10,
        marginTop: 10
    }
})