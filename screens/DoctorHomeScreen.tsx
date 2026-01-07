import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ScrollView,
    Image
} from 'react-native';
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
    DoctorHome: undefined;
};

type DoctorHomeScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'DoctorHome'>;
};

export default function DoctorHomeScreen({ navigation }: DoctorHomeScreenProps) {
    const handleUploadReport = () => {
        console.log('Upload Medical Report pressed');
    };

    const handleViewPatientList = () => {
        console.log('View Patient List pressed');
    };

    const handleScanQRCode = () => {
        console.log('Scan Patient QR Code pressed');
    };

    const handleViewAllReports = () => {
        console.log('View All Reports pressed');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Header Section */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Hi, Dr.Mike 👋</Text>
                        <Text style={styles.subtitle}>
                            Thanks for giving your service to your patients with us!
                        </Text>
                    </View>
                    <View style={styles.profilePicture}>
                        <Ionicons name="person-circle" size={50} color="#4A90E2" />
                    </View>
                </View>

                {/* Doctor Info */}
                <View style={styles.infoSection}>
                    <Text style={styles.infoText}>Doctor's Name : Dr.Mike Jonnas</Text>
                    <Text style={styles.infoText}>Specialization : General Physician</Text>
                    <Text style={styles.infoText}>Hospital Name : Teaching Hospital Karapitiya - Galle</Text>
                </View>

                {/* Statistics Cards */}
                <View style={styles.statsContainer}>
                    <View style={[styles.statCard, styles.yellowCard]}>
                        <Text style={styles.statLabel}>New Report{'\n'}Requests</Text>
                        <Text style={styles.statValue}>3 Pending</Text>
                    </View>

                    <View style={[styles.statCard, styles.redCard]}>
                        <Text style={styles.statLabel}>Patients Assigned{'\n'}Today</Text>
                        <Text style={styles.statValue}>12</Text>
                    </View>

                    <View style={[styles.statCard, styles.greenCard]}>
                        <Text style={styles.statLabel}>Reports Uploaded{'\n'}This Week</Text>
                        <Text style={styles.statValue}>6</Text>
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionsContainer}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleUploadReport}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.actionButtonText}>Upload Medical Report</Text>
                        <Ionicons name="chevron-forward" size={24} color="#1A2840" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleViewPatientList}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.actionButtonText}>View Patient List</Text>
                        <Ionicons name="chevron-forward" size={24} color="#1A2840" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleScanQRCode}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.actionButtonText}>Scan Patient QR Code</Text>
                        <Ionicons name="chevron-forward" size={24} color="#1A2840" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleViewAllReports}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.actionButtonText}>View All Reports</Text>
                        <Ionicons name="chevron-forward" size={24} color="#1A2840" />
                    </TouchableOpacity>
                </View>

                {/* Recent Activities */}
                <View style={styles.activitiesSection}>
                    <Text style={styles.activitiesTitle}>Recent Activities</Text>
                    <View style={styles.activitiesList}>
                        <Text style={styles.activityItem}>Blood Report updated for Dinuka S.</Text>
                        <Text style={styles.activityItem}>X-ray uploaded for Tharushi P.</Text>
                        <Text style={styles.activityItem}>Notes added for ECG - Mr. Kasun</Text>
                        <TouchableOpacity style={styles.viewMoreButton}>
                            <Ionicons name="arrow-forward-circle" size={32} color="#999999" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom Navigation */}
                <View style={styles.bottomNav}>
                    <TouchableOpacity style={styles.navItem}>
                        <Ionicons name="home" size={28} color="#1A2840" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem}>
                        <Ionicons name="notifications-outline" size={28} color="#999999" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.navItem}>
                        <Ionicons name="person-outline" size={28} color="#999999" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 15,
        backgroundColor: '#FFFFFF',
    },
    greeting: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 11,
        color: '#666666',
        maxWidth: 220,
    },
    profilePicture: {
        marginTop: 5,
    },
    infoSection: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    infoText: {
        fontSize: 12,
        color: '#1A2840',
        marginBottom: 3,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        marginTop: 20,
        marginBottom: 20,
    },
    statCard: {
        width: '31%',
        borderRadius: 15,
        padding: 15,
        minHeight: 100,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    yellowCard: {
        backgroundColor: '#FFF9C4',
    },
    redCard: {
        backgroundColor: '#FFCDD2',
    },
    greenCard: {
        backgroundColor: '#C8E6C9',
    },
    statLabel: {
        fontSize: 11,
        color: '#1A2840',
        fontWeight: '600',
        marginBottom: 10,
        lineHeight: 14,
    },
    statValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FF0000',
    },
    actionsContainer: {
        paddingHorizontal: 20,
        marginBottom: 25,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#87CEEB',
        borderRadius: 25,
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    actionButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A2840',
    },
    activitiesSection: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    activitiesTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 15,
    },
    activitiesList: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    activityItem: {
        fontSize: 13,
        color: '#1A2840',
        fontStyle: 'italic',
        marginBottom: 12,
    },
    viewMoreButton: {
        alignSelf: 'flex-end',
        marginTop: 5,
    },
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingVertical: 15,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 5,
    },
    navItem: {
        padding: 10,
    },
});
