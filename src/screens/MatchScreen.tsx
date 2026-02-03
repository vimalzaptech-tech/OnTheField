import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, StyleSheet, StatusBar } from 'react-native';
import { COLORS } from '../constants/colors';
import LiveMatchView from './match/LiveMatchView';
import MyMatchesView from './match/MyMatchesView';
import AllMatchesView from './match/AllMatchesView';

const Tab = createMaterialTopTabNavigator();

const MatchScreen = () => {
    return (
        <View style={styles.container}>
            <Tab.Navigator
                screenOptions={{
                    tabBarStyle: {
                        backgroundColor: COLORS.background,
                        elevation: 0, // Android shadow
                        shadowOpacity: 0, // iOS shadow
                        borderBottomWidth: 1,
                        borderBottomColor: COLORS.border,
                    },
                    tabBarIndicatorStyle: {
                        backgroundColor: COLORS.primary,
                        height: 3,
                        borderRadius: 3,
                    },
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: COLORS.text.secondary,
                    tabBarLabelStyle: {
                        fontSize: 14,
                        fontWeight: '700',
                        textTransform: 'none',
                    },
                    tabBarPressColor: 'transparent',
                }}
            >
                <Tab.Screen name="Live" component={LiveMatchView} />
                <Tab.Screen name="My Matches" component={MyMatchesView} />
                <Tab.Screen name="All" component={AllMatchesView} />
            </Tab.Navigator>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});

export default MatchScreen;
