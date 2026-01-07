import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Welcome: undefined;
    Register: undefined;
    Login: undefined;
};

type WelcomeScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
    const handleUserPress = () => {
        navigation.navigate('Register');
    };

    const handleDoctorPress = () => {
        navigation.navigate('Register');
    };

    const handleVeterinarianPress = () => {
        navigation.navigate('Register');
    };

    const handleSignInPress = () => {
        navigation.navigate('Login');
    };

    return (
        <LinearGradient
            colors={['#4A90E2', '#7CB9E8', '#A8D8EA']}
            style={styles.container}
        >
            <StatusBar style="light" />

            {/* Welcome Text */}
            <View style={styles.textContainer}>
                <Text style={styles.welcomeText}>Welcome!</Text>
                <Text style={styles.subText}>Let's get started with your</Text>
                <Text style={styles.subText}>medical journey</Text>
            </View>

            {/* Stethoscope Icon */}
            <View style={styles.stethoscopeContainer}>
                <Image
                    source={require('../assets/stethoscope.png')}
                    style={styles.stethoscopeIcon}
                    resizeMode="contain"
                />
            </View>

            {/* Registration Buttons */}
            <View style={styles.buttonsContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={handleUserPress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Register as a User</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleDoctorPress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Register as a Doctor</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleVeterinarianPress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Register as a Veterenarian</Text>
                </TouchableOpacity>
            </View>

            {/* Pets Illustration */}
            <View style={styles.petsContainer}>
                <Image
                    source={require('../assets/medical-cross.png')}
                    style={styles.medicalCross}
                    resizeMode="contain"
                />
                <Image
                    source={require('../assets/pets.png')}
                    style={styles.petsIcon}
                    resizeMode="contain"
                />
            </View>

            {/* Sign In Text */}
            <View style={styles.signInContainer}>
                <Text style={styles.signInText}>
                    already have a account?{' '}
                    <Text style={styles.signInLink} onPress={handleSignInPress}>
                        sign in
                    </Text>
                </Text>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 100,
        paddingBottom: 30,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    welcomeText: {
        fontSize: 32,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 12,
        textAlign: 'center',
    },
    subText: {
        fontSize: 16,
        color: '#FFFFFF',
        textAlign: 'center',
        lineHeight: 22,
    },
    stethoscopeContainer: {
        marginVertical: 15,
    },
    stethoscopeIcon: {
        width: 130,
        height: 130,
    },
    buttonsContainer: {
        width: '100%',
        alignItems: 'center',
        gap: 14,
        paddingHorizontal: 40,
    },
    button: {
        backgroundColor: '#1A2840',
        paddingVertical: 16,
        paddingHorizontal: 40,
        borderRadius: 30,
        width: '85%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    petsContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'center',
        marginTop: 15,
        marginBottom: 10,
        position: 'relative',
    },
    medicalCross: {
        width: 50,
        height: 50,
        position: 'absolute',
        left: -10,
        top: -20,
    },
    petsIcon: {
        width: 180,
        height: 120,
    },
    signInContainer: {
        marginTop: 15,
        marginBottom: 10,
    },
    signInText: {
        color: '#FFFFFF',
        fontSize: 15,
        textAlign: 'center',
    },
    signInLink: {
        fontWeight: '700',
        textDecorationLine: 'underline',
    },
});
