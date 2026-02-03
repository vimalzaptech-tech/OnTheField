import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/colors';

const TeamsScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Teams Screen</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: COLORS.text.primary,
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default TeamsScreen;
