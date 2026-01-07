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
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Welcome: undefined;
    Register: undefined;
    ProfessionalRegistration: {
        userType: 'Doctor' | 'Veterenarian';
    };
    PendingVerification: undefined;
    HealthOverview: undefined;
    ShareReports: undefined;
    ShareSuccess: undefined;
};

type ShareSuccessScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ShareSuccess'>;
};

export default function ShareSuccessScreen({ navigation }: ShareSuccessScreenProps) {
    const handleDone = () => {
        // Navigate back to health overview
        navigation.navigate('HealthOverview');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Header */}
            <LinearGradient
                colors={['#4A90E2', '#6BA5E7']}
                style={styles.header}
            >
                <View style={styles.headerContent}>
                    <TouchableOpacity onPress={() => navigation.navigate('HealthOverview')}>
                        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Share With Doctor</Text>
                    <View style={{ width: 24 }} />
                </View>
            </LinearGradient>

            <View style={styles.content}>
                {/* Medical Reports Icon */}
                <View style={styles.reportsIconContainer}>
                    <Image
                        source={require('../assets/medical-reports.png')}
                        style={styles.reportsIcon}
                        resizeMode="contain"
                    />
                </View>

                {/* Success Card */}
                <View style={styles.successCard}>
                    <Text style={styles.successTitle}>
                        Medical Reports Successfully{'\n'}Shared With Your Doctor
                    </Text>

                    {/* Success Checkmark */}
                    <View style={styles.checkmarkContainer}>
                        <Image
                            source={require('../assets/success-check.png')}
                            style={styles.checkmark}
                            resizeMode="contain"
                        />
                    </View>

                    {/* Done Button */}
                    <TouchableOpacity
                        style={styles.doneButton}
                        onPress={handleDone}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.doneButtonText}>Done</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#A8D8EA',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },
    reportsIconContainer: {
        marginBottom: 30,
    },
    reportsIcon: {
        width: 100,
        height: 100,
    },
    successCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 40,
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
    successTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A2840',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 24,
    },
    checkmarkContainer: {
        marginBottom: 35,
    },
    checkmark: {
        width: 100,
        height: 100,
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
