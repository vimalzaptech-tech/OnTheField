import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { storage } from '../api/utils/storage';

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

interface SplashScreenProps {
    navigation: SplashScreenNavigationProp;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            // Add a small delay for splash screen visibility (optional)
            await new Promise<void>(resolve => setTimeout(() => resolve(), 1500));

            // Check for token and user data
            const token = await storage.getToken();
            const userData = await storage.getUserData();

            // Navigate based on auth status
            if (token && userData) {
                // User is authenticated, navigate to MainTabs
                navigation.replace('MainTabs');
            } else {
                // User is not authenticated, navigate to AuthStack
                navigation.replace('AuthStack');
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            // On error, default to AuthStack
            navigation.replace('AuthStack');
        }
    };

    return (
        <View style={styles.container}>
            {/* Add your logo or app branding here */}
            <View style={styles.logoContainer}>
                {/* Replace with your actual logo */}
                {/* <Image source={require('../assets/logo.png')} style={styles.logo} /> */}
            </View>

            <ActivityIndicator
                size="large"
                color="#4CAF50"
                style={styles.loader}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
    loader: {
        marginTop: 20,
    },
});

export default SplashScreen;
