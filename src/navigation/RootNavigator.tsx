import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import CreateTeamScreen from '../screens/CreateTeamScreen';
import TeamScreen from '../screens/TeamScreen';
import AddPlayersToTeamScreen from '../screens/AddPlayersToTeamScreen';

export type RootStackParamList = {
    AuthStack: undefined;
    MainTabs: undefined;
    CreateTeam: undefined;
    Team: { teamName: string };
    AddPlayersToTeam: { teamName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainTabs" component={TabNavigator} />
            <Stack.Screen name="AuthStack" component={AuthNavigator} />
            <Stack.Screen name="CreateTeam" component={CreateTeamScreen} />
            <Stack.Screen name="Team" component={TeamScreen} />
            <Stack.Screen name="AddPlayersToTeam" component={AddPlayersToTeamScreen} />

        </Stack.Navigator>
    );
};

export default RootNavigator;
