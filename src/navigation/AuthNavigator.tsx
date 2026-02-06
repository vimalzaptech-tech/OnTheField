import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthScreen from '../screens/AuthScreen';

import RegisterScreen from '../screens/RegisterScreen';
import CreateTeamScreen from '../screens/CreateTeamScreen';

export type AuthStackParamList = {
    Auth: undefined;
    Register: { phoneNumber?: string };
    CreateTeam: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Auth" component={AuthScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
        </Stack.Navigator>
    );
};

export default AuthNavigator;
