import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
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
};

type RegisterScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Register'>;
};

export default function RegisterScreen({ navigation }: RegisterScreenProps) {
    const [userType, setUserType] = useState<'User' | 'Doctor' | 'Veterenarian'>('User');
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSignUp = () => {
        if (userType === 'Doctor' || userType === 'Veterenarian') {
            // Navigate to professional registration for doctors and veterinarians
            navigation.navigate('ProfessionalRegistration', { userType });
        } else {
            // For regular users, navigate to health overview dashboard
            navigation.navigate('HealthOverview');
        }
    };

    const handleSignIn = () => {
        navigation.navigate('Login');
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
                    {/* User Icon */}
                    <View style={styles.iconContainer}>
                        <Image
                            source={require('../assets/users-icon.png')}
                            style={styles.userIcon}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Header Text */}
                    <View style={styles.headerContainer}>
                        <Text style={styles.headerText}>Let's Get You Set up</Text>
                        <Text style={styles.subHeaderText}>
                            It should take a couple of minutes
                        </Text>
                        <Text style={styles.subHeaderText}>to create your account</Text>
                    </View>

                    {/* Toggle Buttons */}
                    <View style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[
                                styles.toggleButton,
                                userType === 'User' && styles.toggleButtonActive
                            ]}
                            onPress={() => setUserType('User')}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.toggleText,
                                userType === 'User' && styles.toggleTextActive
                            ]}>
                                User
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.toggleButton,
                                userType === 'Doctor' && styles.toggleButtonActive
                            ]}
                            onPress={() => setUserType('Doctor')}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.toggleText,
                                userType === 'Doctor' && styles.toggleTextActive
                            ]}>
                                Doctor
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.toggleButton,
                                userType === 'Veterenarian' && styles.toggleButtonActive
                            ]}
                            onPress={() => setUserType('Veterenarian')}
                            activeOpacity={0.8}
                        >
                            <Text style={[
                                styles.toggleText,
                                userType === 'Veterenarian' && styles.toggleTextActive
                            ]}>
                                Veterenarian
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Form Fields */}
                    <View style={styles.formContainer}>
                        {/* Full Name */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Full Name"
                                placeholderTextColor="#B0C4DE"
                                value={fullName}
                                onChangeText={setFullName}
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

                        {/* Username */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Username"
                                placeholderTextColor="#B0C4DE"
                                value={username}
                                onChangeText={setUsername}
                                autoCapitalize="none"
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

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

                        {/* Confirm Password */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={[styles.input, styles.inputWithIcon]}
                                placeholder="Confirm Password"
                                placeholderTextColor="#B0C4DE"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showConfirmPassword}
                                autoCapitalize="none"
                            />
                            <Text style={styles.asterisk}>*</Text>
                            <TouchableOpacity
                                style={styles.eyeIcon}
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                            >
                                <Ionicons
                                    name={showConfirmPassword ? "eye-off" : "eye"}
                                    size={20}
                                    color="#1A2840"
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Sign In Link */}
                    <View style={styles.signInContainer}>
                        <Text style={styles.signInText}>
                            Already have an account.{' '}
                            <Text style={styles.signInLink} onPress={handleSignIn}>
                                Sign in here
                            </Text>
                        </Text>
                    </View>

                    {/* Sign Up Button */}
                    <TouchableOpacity
                        style={styles.signUpButton}
                        onPress={handleSignUp}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.signUpButtonText}>Sign Up</Text>
                    </TouchableOpacity>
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
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 30,
    },
    iconContainer: {
        marginBottom: 20,
    },
    userIcon: {
        width: 70,
        height: 70,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 25,
    },
    headerText: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subHeaderText: {
        fontSize: 14,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 4,
        marginBottom: 25,
        width: '95%',
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 8,
        borderRadius: 22,
        alignItems: 'center',
    },
    toggleButtonActive: {
        backgroundColor: '#1A2840',
    },
    toggleText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A2840',
    },
    toggleTextActive: {
        color: '#FFFFFF',
    },
    formContainer: {
        width: '100%',
        gap: 15,
        marginBottom: 20,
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
    signInContainer: {
        marginBottom: 20,
    },
    signInText: {
        color: '#1A2840',
        fontSize: 14,
        textAlign: 'center',
    },
    signInLink: {
        fontWeight: '700',
        textDecorationLine: 'underline',
        color: '#1A2840',
    },
    signUpButton: {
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
    },
    signUpButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
