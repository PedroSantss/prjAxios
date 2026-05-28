import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import LoginScreen from '../screens/LoginScreen'
import RegisterScreen from '../screens/RegisterScreen'
import HomeScreen from '../screens/HomeScreen'
import UsersScreen from '../screens/UsersScreen'
import UserDetailsScreen from '../screens/UserDetailsScreen'

const Stack = createNativeStackNavigator()

export default function AppRoutes() {

    return (
        <NavigationContainer>

            <Stack.Navigator>

                <Stack.Screen
                    name='Login'
                    component={LoginScreen}
                />

                <Stack.Screen
                    name='Register'
                    component={RegisterScreen}
                />

                <Stack.Screen
                    name='Home'
                    component={HomeScreen}
                />

                <Stack.Screen
                    name='Users'
                    component={UsersScreen}
                />

                <Stack.Screen
                    name='UserDetails'
                    component={UserDetailsScreen}
                />

            </Stack.Navigator>

        </NavigationContainer>
    )
}