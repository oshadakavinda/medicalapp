import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ScrollView,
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
};

type ShareReportsScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ShareReports'>;
};

export default function ShareReportsScreen({ navigation }: ShareReportsScreenProps) {
    const [doctorName, setDoctorName] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [hospital, setHospital] = useState('');
    const [allergies, setAllergies] = useState(false);
    const [chronicConditions, setChronicConditions] = useState(false);
    const [medications, setMedications] = useState(false);
    const [emergencyContact, setEmergencyContact] = useState(false);

    const handleSelectFile = () => {
        Alert.alert('Select File', 'File picker will be implemented here');
    };

    const handleTakePicture = () => {
        Alert.alert('Take Picture', 'Camera will open here');
    };

    const handleSubmit = () => {
        console.log('Sharing reports with:', {
            doctorName,
            specialization,
            hospital,
            emergencyInfo: {
                allergies,
                chronicConditions,
                medications,
                emergencyContact
            }
        });
        // Navigate to success screen
        navigation.navigate('ShareSuccess');
    };

    const handleCancel = () => {
        navigation.goBack();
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
                    <Text style={styles.headerTitle}>Share With Doctor</Text>
                    <View style={{ width: 24 }} />
                </View>
            </LinearGradient>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Instruction Text */}
                <Text style={styles.instructionText}>
                    Choose a doctor and select what information to share.
                </Text>

                {/* Doctor Selection Form */}
                <View style={styles.formSection}>
                    {/* Doctor Name */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Doctor Name"
                            placeholderTextColor="#999999"
                            value={doctorName}
                            onChangeText={setDoctorName}
                        />
                        <Ionicons
                            name="chevron-down"
                            size={20}
                            color="#999999"
                            style={styles.dropdownIcon}
                        />
                    </View>

                    {/* Specialization */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Specialization"
                            placeholderTextColor="#999999"
                            value={specialization}
                            onChangeText={setSpecialization}
                        />
                        <Ionicons
                            name="chevron-down"
                            size={20}
                            color="#999999"
                            style={styles.dropdownIcon}
                        />
                    </View>

                    {/* Hospital */}
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Hospital"
                            placeholderTextColor="#999999"
                            value={hospital}
                            onChangeText={setHospital}
                        />
                        <Ionicons
                            name="chevron-down"
                            size={20}
                            color="#999999"
                            style={styles.dropdownIcon}
                        />
                    </View>
                </View>

                {/* Upload Medical Reports */}
                <View style={styles.uploadSection}>
                    <Text style={styles.sectionTitle}>Upload Your Medical Reports</Text>
                    <View style={styles.uploadOptions}>
                        <TouchableOpacity
                            style={styles.uploadCard}
                            onPress={handleSelectFile}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="document-text" size={40} color="#FF0000" />
                            <Text style={styles.uploadText}>Select File</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.uploadCard}
                            onPress={handleTakePicture}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="camera" size={40} color="#1A2840" />
                            <Text style={styles.uploadText}>Take a Picture</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Emergency Info */}
                <View style={styles.emergencySection}>
                    <Text style={styles.sectionTitle}>Emergency Info</Text>

                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setAllergies(!allergies)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {allergies && <Ionicons name="checkmark" size={18} color="#4A90E2" />}
                        </View>
                        <Text style={styles.checkboxLabel}>Allergies</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setChronicConditions(!chronicConditions)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {chronicConditions && <Ionicons name="checkmark" size={18} color="#4A90E2" />}
                        </View>
                        <Text style={styles.checkboxLabel}>Chronic Conditions</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setMedications(!medications)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {medications && <Ionicons name="checkmark" size={18} color="#4A90E2" />}
                        </View>
                        <Text style={styles.checkboxLabel}>Medications</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.checkboxRow}
                        onPress={() => setEmergencyContact(!emergencyContact)}
                        activeOpacity={0.7}
                    >
                        <View style={styles.checkbox}>
                            {emergencyContact && <Ionicons name="checkmark" size={18} color="#4A90E2" />}
                        </View>
                        <Text style={styles.checkboxLabel}>Emergency contact</Text>
                    </TouchableOpacity>
                </View>

                {/* Action Buttons */}
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={handleSubmit}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.submitButtonText}>Submit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={handleCancel}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                    </TouchableOpacity>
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
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    instructionText: {
        fontSize: 14,
        color: '#1A2840',
        marginTop: 20,
        marginBottom: 20,
    },
    formSection: {
        marginBottom: 25,
    },
    inputContainer: {
        position: 'relative',
        marginBottom: 12,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 22,
        fontSize: 14,
        color: '#1A2840',
    },
    dropdownIcon: {
        position: 'absolute',
        right: 22,
        top: '50%',
        transform: [{ translateY: -10 }],
    },
    uploadSection: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A2840',
        marginBottom: 15,
    },
    uploadOptions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    uploadCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        paddingVertical: 25,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    uploadText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1A2840',
        marginTop: 10,
    },
    emergencySection: {
        marginBottom: 30,
    },
    checkboxRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 2,
        borderColor: '#4A90E2',
        borderRadius: 4,
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    checkboxLabel: {
        fontSize: 15,
        color: '#1A2840',
    },
    actionButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 25,
    },
    submitButton: {
        backgroundColor: '#1A2840',
        borderRadius: 25,
        paddingVertical: 14,
        paddingHorizontal: 40,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    submitButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    cancelButton: {
        backgroundColor: 'transparent',
        borderRadius: 25,
        paddingVertical: 14,
        paddingHorizontal: 40,
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A2840',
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
        marginHorizontal: -20,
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
