import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Welcome: undefined;
    Register: undefined;
    Login: undefined;
    ProfessionalRegistration: {
        userType: 'Doctor' | 'Veterenarian';
    };
    PendingVerification: undefined;
    HealthOverview: undefined;
    ShareReports: undefined;
    ShareSuccess: undefined;
    ViewReports: undefined;
};

type LoginScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        console.log('Login pressed', { email });
        // Navigate to health overview after successful login
        navigation.navigate('HealthOverview');
    };

    const handleSignUp = () => {
        navigation.navigate('Register');
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
        >
            <LinearGradient
                colors={['#4A90E2', '#7CB9E8', '#A8D8EA']}
                style={styles.container}
            >
                <StatusBar style="light" />

                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header Text */}
                    <View style={styles.headerContainer}>
                        <Text style={styles.headerText}>Welcome Back!</Text>
                        <Text style={styles.subHeaderText}>
                            Sign in to your account
                        </Text>
                    </View>

                    {/* Form Fields */}
                    <View style={styles.formContainer}>
                        {/* Email */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="E-mail"
                                placeholderTextColor="#B0C4DE"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

                        {/* Password */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={[styles.input, styles.inputWithIcon]}
                                placeholder="Password"
                                placeholderTextColor="#B0C4DE"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                                autoCapitalize="none"
                            />
                            <Text style={styles.asterisk}>*</Text>
                            <TouchableOpacity
                                style={styles.eyeIcon}
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                <Ionicons
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#1A2840"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Login Button */}
                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={handleLogin}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.loginButtonText}>Login</Text>
                    </TouchableOpacity>

                    {/* Sign Up Link */}
                    <View style={styles.signUpContainer}>
                        <Text style={styles.signUpText}>
                            No account?{' '}
                            <Text style={styles.signUpLink} onPress={handleSignUp}>
                                Sign up
                            </Text>
                        </Text>
                    </View>
                </ScrollView>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    keyboardView: {
        flex: 1,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 30,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    headerText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subHeaderText: {
        fontSize: 16,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    formContainer: {
        width: '100%',
        gap: 15,
        marginBottom: 30,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 25,
        paddingVertical: 16,
        paddingHorizontal: 22,
        fontSize: 15,
        color: '#1A2840',
        width: '100%',
    },
    inputWithIcon: {
        paddingRight: 55,
    },
    asterisk: {
        position: 'absolute',
        right: 22,
        top: '50%',
        transform: [{ translateY: -10 }],
        color: '#FF0000',
        fontSize: 16,
        fontWeight: '600',
    },
    eyeIcon: {
        position: 'absolute',
        right: 22,
        top: '50%',
        transform: [{ translateY: -10 }],
        padding: 5,
    },
    loginButton: {
        backgroundColor: '#1A2840',
        paddingVertical: 16,
        paddingHorizontal: 60,
        borderRadius: 30,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
        marginBottom: 20,
        width: '85%',
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    signUpContainer: {
        marginTop: 10,
    },
    signUpText: {
        color: '#FFFFFF',
        fontSize: 15,
        textAlign: 'center',
    },
    signUpLink: {
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
});
