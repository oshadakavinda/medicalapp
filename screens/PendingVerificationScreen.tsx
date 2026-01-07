import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Welcome: undefined;
    Register: undefined;
    ProfessionalRegistration: {
        userType: 'Doctor' | 'Veterenarian';
    };
    PendingVerification: undefined;
    DoctorHome: undefined;
};

type PendingVerificationScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'PendingVerification'>;
};

export default function PendingVerificationScreen({ navigation }: PendingVerificationScreenProps) {
    const handleDone = () => {
        // Navigate to doctor home screen
        navigation.navigate('DoctorHome');
    };

    return (
        <LinearGradient
            colors={['#4A90E2', '#7CB9E8', '#A8D8EA']}
            style={styles.container}
        >
            <StatusBar style="light" />

            {/* Background Icon */}
            <View style={styles.backgroundIconContainer}>
                <Image
                    source={require('../assets/verification-bg-icon.png')}
                    style={styles.backgroundIcon}
                    resizeMode="contain"
                />
            </View>

            {/* Header Text */}
            <View style={styles.headerContainer}>
                <Text style={styles.headerText}>Let's Get Registered</Text>
                <Text style={styles.subHeaderText}>
                    It may take upto 24-48 hours to get you registered
                </Text>
                <Text style={styles.subHeaderText}>by the admins</Text>
            </View>

            {/* Status Card */}
            <View style={styles.statusCard}>
                <View style={styles.statusHeader}>
                    <Text style={styles.statusLabel}>Status: </Text>
                    <Text style={styles.statusValue}>Pending Verification</Text>
                </View>

                {/* Pending Icon */}
                <View style={styles.pendingIconContainer}>
                    <Image
                        source={require('../assets/pending-icon.png')}
                        style={styles.pendingIcon}
                        resizeMode="contain"
                    />
                </View>

                {/* Info Text */}
                <Text style={styles.infoText}>Admin approval takes 24-48 hours</Text>
                <Text style={styles.descriptionText}>
                    Your account will be activated once verified by the medical authority.
                </Text>

                {/* Done Button */}
                <TouchableOpacity
                    style={styles.doneButton}
                    onPress={handleDone}
                    activeOpacity={0.8}
                >
                    <Text style={styles.doneButtonText}>Done</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    backgroundIconContainer: {
        position: 'absolute',
        top: 60,
        alignItems: 'center',
    },
    backgroundIcon: {
        width: 80,
        height: 80,
        opacity: 0.9,
    },
    headerContainer: {
        alignItems: 'center',
        marginBottom: 40,
        position: 'absolute',
        top: 150,
    },
    headerText: {
        fontSize: 22,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 8,
    },
    subHeaderText: {
        fontSize: 13,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    statusCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 35,
        paddingHorizontal: 30,
        width: '100%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 8,
    },
    statusHeader: {
        flexDirection: 'row',
        marginBottom: 25,
        alignItems: 'center',
    },
    statusLabel: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A2840',
    },
    statusValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FF0000',
    },
    pendingIconContainer: {
        marginBottom: 25,
    },
    pendingIcon: {
        width: 80,
        height: 80,
    },
    infoText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A2840',
        marginBottom: 15,
        textAlign: 'center',
    },
    descriptionText: {
        fontSize: 14,
        color: '#555555',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    doneButton: {
        backgroundColor: '#1A2840',
        paddingVertical: 14,
        paddingHorizontal: 50,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    doneButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
