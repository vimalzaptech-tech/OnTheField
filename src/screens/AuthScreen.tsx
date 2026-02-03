import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
    Dimensions,
    Platform,
    KeyboardAvoidingView,
    Alert,
    ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';

import { useNavigation, NavigationProp } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation/AuthNavigator';

const { width } = Dimensions.get('window');

const AuthScreen = () => {
    const navigation = useNavigation<NavigationProp<AuthStackParamList>>();
    const insets = useSafeAreaInsets();
    const [phoneNumber, setPhoneNumber] = useState('');
    const [showOtp, setShowOtp] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const otpRefs = useRef<Array<TextInput | null>>([]);

    const handleGetAccessCode = () => {
        // Validate phone number (must be exactly 10 digits)
        const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
        if (cleanNumber.length !== 10) {
            Alert.alert('Invalid Number', 'Please enter a valid 10-digit mobile number.');
            return;
        }
        setShowOtp(true);
    };

    const handleOtpChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        // Auto-focus next input
        if (text && index < 5) {
            otpRefs.current[index + 1]?.focus();
        }
        // Handle backspace (move to previous) - tricky in raw onChangeText, usually needs onKeyPress
    };

    const handleOtpKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    const handleVerifyOtp = () => {
        const otpCode = otp.join('');
        if (otpCode.length !== 6) {
            Alert.alert('Invalid OTP', 'Please enter a 6-digit code.');
            return;
        }
        // Navigate to Register Screen
        navigation.navigate('Register');
    };

    const handleResendOtp = () => {
        Alert.alert('OTP Resent', 'A new code has been sent to your number.');
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Background Gradient simulating the dark sky */}
            <LinearGradient
                colors={['#1e293b', '#0f172a', '#020617']}
                style={styles.background}
            />
            {/* <ImageBackground
                source={require('../assets/images/background.png')}
                style={styles.background}
            /> */}

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={[styles.contentContainer, { paddingTop: insets.top + 20 }]}
            >

                {/* Header Section */}
                <View style={styles.header}>
                    <Text style={styles.logoText}>ONTHEFIELD</Text>
                    <Text style={styles.subLogoText}>Premium Sports Access</Text>
                </View>

                {/* Modal-like Card */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>
                        {showOtp ? 'Verify Access Code' : 'Welcome Back'}
                    </Text>

                    {!showOtp ? (
                        <>
                            <Text style={styles.inputLabel}>MOBILE NUMBER</Text>

                            <View style={styles.inputRow}>


                                <TextInput
                                    style={styles.input}
                                    placeholder="555 019 2834"
                                    placeholderTextColor={COLORS.text.secondary}
                                    keyboardType="number-pad"
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                    maxLength={10}
                                />
                            </View>

                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleGetAccessCode}
                            >
                                <Text style={styles.primaryButtonText}>Get Access Code  →</Text>
                            </TouchableOpacity>


                        </>
                    ) : (
                        <>
                            <Text style={styles.inputLabel}>ENTER 6-DIGIT CODE</Text>
                            <Text style={styles.inputLabel}>send on {phoneNumber} <TouchableOpacity onPress={() => setShowOtp(false)}><Text style={styles.linkText}>Change</Text></TouchableOpacity></Text>

                            <View style={styles.otpContainer}>
                                {otp.map((digit, index) => (
                                    <TextInput
                                        key={index}
                                        ref={ref => otpRefs.current[index] = ref}
                                        style={styles.otpInput}
                                        keyboardType="number-pad"
                                        maxLength={1}
                                        value={digit}
                                        onChangeText={(text) => handleOtpChange(text, index)}
                                        onKeyPress={(e) => handleOtpKeyPress(e, index)}
                                        placeholderTextColor={COLORS.text.secondary}
                                    />
                                ))}
                            </View>

                            <TouchableOpacity
                                style={styles.primaryButton}
                                onPress={handleVerifyOtp}
                            >
                                <Text style={styles.primaryButtonText}>Verify Access Code</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleResendOtp} style={styles.resendContainer}>
                                <Text style={styles.resendText}>Designed code not received? <Text style={styles.linkText}>Resend</Text></Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>

                <View style={styles.footer}>
                    <Text style={styles.helpText}>
                        Need assistance? <Text style={styles.linkText}>Contact Support</Text>
                    </Text>
                </View>

            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    background: {
        ...StyleSheet.absoluteFillObject,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoText: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.text.primary,
        letterSpacing: 2,
        marginBottom: 8,
    },
    subLogoText: {
        fontSize: 16,
        color: COLORS.text.secondary,
        letterSpacing: 0.5,
    },
    card: {
        width: width * 0.9,
        backgroundColor: 'rgba(28, 34, 48, 0.85)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        // backdropFilter: 'blur(10px)',
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: COLORS.text.primary,
        textAlign: 'center',
        marginBottom: 24,
    },
    inputLabel: {
        fontSize: 12,
        color: COLORS.text.link,
        fontWeight: '700',
        marginBottom: 8,
        textTransform: 'uppercase',
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.inputBackground,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 56,
        marginBottom: 24,
    },
    countryCodeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    flag: {
        fontSize: 18,
        marginRight: 8,
    },
    countryCode: {
        fontSize: 16,
        color: COLORS.text.primary,
        fontWeight: '600',
        marginRight: 4,
    },
    dropdownArrow: {
        fontSize: 16,
        color: COLORS.text.secondary,
        marginBottom: 4,
    },
    verticalDivider: {
        width: 1,
        height: '60%',
        backgroundColor: COLORS.border,
    },
    input: {
        flex: 1,
        color: COLORS.text.primary,
        fontSize: 16,
        paddingHorizontal: 16,
        fontWeight: '500',
    },
    primaryButton: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    primaryButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '700',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.border,
    },
    dividerText: {
        color: COLORS.text.secondary,
        fontSize: 14,
        paddingHorizontal: 16,
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialButton: {
        width: 56,
        height: 56,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    socialIcon: {
        fontSize: 24,
        color: COLORS.text.primary,
    },
    footer: {
        marginTop: 40,
        alignItems: 'center'
    },
    helpText: {
        color: COLORS.text.secondary,
        fontSize: 14
    },
    linkText: {
        color: COLORS.text.link,
        fontWeight: '600'
    },
    // OTP Styles
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    otpInput: {
        width: 45,
        height: 56,
        borderRadius: 12,
        backgroundColor: COLORS.inputBackground,
        borderWidth: 1,
        borderColor: COLORS.border,
        textAlign: 'center',
        fontSize: 20,
        fontWeight: '600',
        color: COLORS.text.primary,
    },
    resendContainer: {
        alignItems: 'center',
    },
    resendText: {
        color: COLORS.text.secondary,
        fontSize: 14,
    }
});

export default AuthScreen;
