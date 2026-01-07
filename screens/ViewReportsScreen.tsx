import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Image,
    Alert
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
    ViewReports: undefined;
};

type ViewReportsScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ViewReports'>;
};

export default function ViewReportsScreen({ navigation }: ViewReportsScreenProps) {
    const [searchQuery, setSearchQuery] = useState('');

    const handleDownloadPDF = (reportType: string) => {
        Alert.alert('Download', `Downloading ${reportType} report...`);
    };

    const handleShareReport = (reportType: string) => {
        Alert.alert('Share', `Sharing ${reportType} report...`);
    };

    const handleFavorite = (reportType: string) => {
        Alert.alert('Favorite', `${reportType} added to favorites`);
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
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>View Reports</Text>
                    <View style={{ width: 24 }} />
                </View>
                <Text style={styles.headerSubtitle}>
                    View your uploaded medical records securely.
                </Text>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Section */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle" size={70} color="#4A90E2" />
                    </View>
                    <Text style={styles.profileName}>David Nichole</Text>
                </View>

                {/* Medical Records */}
                <View style={styles.recordsSection}>
                    <Text style={styles.sectionTitle}>Medical Records</Text>

                    {/* Search Bar */}
                    <View style={styles.searchContainer}>
                        <TextInput
                            style={styles.searchInput}
                            placeholder="X-Ray"
                            placeholderTextColor="#999999"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                        <Ionicons name="search" size={20} color="#1A2840" style={styles.searchIcon} />
                    </View>

                    {/* Record Details Card */}
                    <View style={styles.detailsCard}>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Type</Text>
                            <Text style={styles.detailValue}>: X-Ray, Blood Test</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Date</Text>
                            <Text style={styles.detailValue}>: 22-04-2025</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Doctor</Text>
                            <Text style={styles.detailValue}>: Dr. James Harris</Text>
                        </View>
                        <View style={styles.detailRow}>
                            <Text style={styles.detailLabel}>Note</Text>
                            <Text style={styles.detailValue}>
                                : Blood levels normal. No concerns{'\n'}  Chest clear. No abnormalities seen.
                            </Text>
                        </View>
                    </View>

                    {/* Document Cards */}
                    <View style={styles.documentsGrid}>
                        {/* X-Ray Card */}
                        <View style={styles.documentCard}>
                            <TouchableOpacity
                                style={styles.shareButton}
                                onPress={() => handleShareReport('X-Ray')}
                            >
                                <Ionicons name="share-social" size={20} color="#1A2840" />
                            </TouchableOpacity>

                            <Image
                                source={require('../assets/xray-chest.png')}
                                style={styles.documentImage}
                                resizeMode="cover"
                            />

                            <View style={styles.documentFooter}>
                                <View style={styles.statusContainer}>
                                    <Text style={styles.statusLabel}>Status :</Text>
                                    <Text style={[styles.statusValue, styles.statusReviewed]}>Reviewed</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.downloadButton}
                                    onPress={() => handleDownloadPDF('X-Ray')}
                                >
                                    <Text style={styles.downloadText}>Download PDF</Text>
                                    <Ionicons name="download" size={16} color="#1A2840" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.favoriteButton}
                                    onPress={() => handleFavorite('X-Ray')}
                                >
                                    <Ionicons name="heart" size={24} color="#1A2840" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Blood Test Card */}
                        <View style={styles.documentCard}>
                            <TouchableOpacity
                                style={styles.shareButton}
                                onPress={() => handleShareReport('Blood Test')}
                            >
                                <Ionicons name="share-social" size={20} color="#1A2840" />
                            </TouchableOpacity>

                            <Image
                                source={require('../assets/blood-report.png')}
                                style={styles.documentImage}
                                resizeMode="cover"
                            />

                            <View style={styles.documentFooter}>
                                <View style={styles.statusContainer}>
                                    <Text style={styles.statusLabel}>Status :</Text>
                                    <Text style={[styles.statusValue, styles.statusUpdated]}>Updated</Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.downloadButton}
                                    onPress={() => handleDownloadPDF('Blood Test')}
                                >
                                    <Text style={styles.downloadText}>Download PDF</Text>
                                    <Ionicons name="download" size={16} color="#1A2840" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.favoriteButton}
                                    onPress={() => handleFavorite('Blood Test')}
                                >
                                    <Ionicons name="heart" size={24} color="#1A2840" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Bottom Navigation */}
                <View style={styles.bottomNav}>
                    <TouchableOpacity style={styles.navItem}>
                        <Ionicons name="home-outline" size={28} color="#999999" />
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
        marginBottom: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#FFFFFF',
        marginTop: 5,
    },
    content: {
        flex: 1,
    },
    profileSection: {
        alignItems: 'center',
        paddingVertical: 20,
        backgroundColor: '#A8D8EA',
    },
    avatarContainer: {
        marginBottom: 10,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1A2840',
    },
    recordsSection: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 15,
    },
    searchContainer: {
        position: 'relative',
        marginBottom: 20,
    },
    searchInput: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        paddingVertical: 12,
        paddingHorizontal: 20,
        paddingRight: 45,
        fontSize: 14,
        color: '#1A2840',
    },
    searchIcon: {
        position: 'absolute',
        right: 20,
        top: '50%',
        transform: [{ translateY: -10 }],
    },
    detailsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    detailRow: {
        flexDirection: 'row',
        marginBottom: 8,
    },
    detailLabel: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1A2840',
        width: 70,
    },
    detailValue: {
        fontSize: 13,
        color: '#1A2840',
        flex: 1,
    },
    documentsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    documentCard: {
        width: '48%',
        backgroundColor: '#D5EBFF',
        borderRadius: 15,
        padding: 12,
        position: 'relative',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    shareButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 15,
        padding: 5,
    },
    documentImage: {
        width: '100%',
        height: 150,
        borderRadius: 10,
        marginBottom: 10,
    },
    documentFooter: {
        marginTop: 5,
    },
    statusContainer: {
        flexDirection: 'row',
        marginBottom: 8,
        alignItems: 'center',
    },
    statusLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A2840',
        marginRight: 5,
    },
    statusValue: {
        fontSize: 12,
        fontWeight: '700',
    },
    statusReviewed: {
        color: '#00AA00',
    },
    statusUpdated: {
        color: '#4A90E2',
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    downloadText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#1A2840',
        marginRight: 5,
    },
    favoriteButton: {
        alignItems: 'center',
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
