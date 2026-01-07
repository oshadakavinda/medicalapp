import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    TouchableOpacity,
    ScrollView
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
    ViewReports: undefined;
};

type HealthOverviewScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'HealthOverview'>;
};

export default function HealthOverviewScreen({ navigation }: HealthOverviewScreenProps) {
    const handleViewFullReports = () => {
        navigation.navigate('ViewReports');
    };

    const handleShareWithDoctor = () => {
        navigation.navigate('ShareReports');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Header */}
            <LinearGradient
                colors={['#4A90E2', '#6BA5E7']}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>My Health Overview</Text>
                    <View style={{ width: 24 }} />
                </View>
                <Text style={styles.headerSubtitle}>Your recent health readings at a glance!</Text>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle" size={80} color="#4A90E2" />
                    </View>
                    <Text style={styles.profileName}>David Nichole</Text>
                    <Text style={styles.profileLabel}>Health Summary</Text>
                </View>

                {/* Health Metrics Grid */}
                <View style={styles.metricsGrid}>
                    {/* Blood Sugar */}
                    <View style={[styles.metricCard, styles.metricCardPink]}>
                        <View style={styles.metricIconContainer}>
                            <Ionicons name="water" size={24} color="#FF1493" />
                        </View>
                        <Text style={styles.metricTitle}>Blood Sugar</Text>
                        <Text style={styles.metricValue}>110 mg/dL</Text>
                        <Text style={[styles.metricStatus, styles.statusNormal]}>Status: Normal</Text>
                    </View>

                    {/* Blood Pressure */}
                    <View style={[styles.metricCard, styles.metricCardRed]}>
                        <View style={styles.metricIconContainer}>
                            <Ionicons name="heart-circle" size={24} color="#FF0000" />
                        </View>
                        <Text style={styles.metricTitle}>Blood Pressure</Text>
                        <Text style={styles.metricValue}>120/80 mmHg</Text>
                        <Text style={[styles.metricStatus, styles.statusNormal]}>Status: Normal</Text>
                    </View>

                    {/* Heart Rate */}
                    <View style={[styles.metricCard, styles.metricCardPink]}>
                        <View style={styles.metricIconContainer}>
                            <Ionicons name="heart" size={24} color="#FF1493" />
                        </View>
                        <Text style={styles.metricTitle}>Heart Rate</Text>
                        <Text style={styles.metricValue}>78 BPM</Text>
                        <Text style={[styles.metricStatus, styles.statusGood]}>Status: Good</Text>
                    </View>

                    {/* SpO2 */}
                    <View style={[styles.metricCard, styles.metricCardBlue]}>
                        <View style={styles.metricIconContainer}>
                            <Ionicons name="fitness" size={24} color="#4A90E2" />
                        </View>
                        <Text style={styles.metricTitle}>SpO₂</Text>
                        <Text style={styles.metricValue}>98%</Text>
                        <Text style={[styles.metricStatus, styles.statusHealthy]}>Status: Healthy</Text>
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleViewFullReports}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.actionButtonText}>View My Reports</Text>
                        <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={handleShareWithDoctor}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.actionButtonText}> Share Reports With Doctor</Text>
                        <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
                    </TouchableOpacity>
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
        backgroundColor: '#E8F4F8',
    },
    header: {
        paddingTop: 50,
        paddingBottom: 20,
        paddingHorizontal: 20,
    },
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#FFFFFF',
        marginTop: 5,
    },
    content: {
        flex: 1,
    },
    profileSection: {
        alignItems: 'center',
        paddingVertical: 25,
        backgroundColor: '#FFFFFF',
        marginBottom: 20,
    },
    avatarContainer: {
        marginBottom: 10,
    },
    profileName: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 5,
    },
    profileLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666666',
    },
    metricsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 15,
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    metricCard: {
        width: '48%',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    metricCardPink: {
        backgroundColor: '#FFE5F0',
    },
    metricCardRed: {
        backgroundColor: '#FFE5E5',
    },
    metricCardBlue: {
        backgroundColor: '#E5F2FF',
    },
    metricIconContainer: {
        marginBottom: 8,
    },
    metricTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A2840',
        marginBottom: 5,
    },
    metricValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 5,
    },
    metricStatus: {
        fontSize: 11,
        fontWeight: '600',
    },
    statusNormal: {
        color: '#00AA00',
    },
    statusGood: {
        color: '#00AA00',
    },
    statusHealthy: {
        color: '#00AA00',
    },
    actionButtons: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#4A90E2',
        borderRadius: 25,
        paddingVertical: 16,
        paddingHorizontal: 25,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    actionButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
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
