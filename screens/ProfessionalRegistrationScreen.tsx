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
    Platform,
    Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

type RootStackParamList = {
    Welcome: undefined;
    Register: undefined;
    ProfessionalRegistration: {
        userType: 'Doctor' | 'Veterenarian';
    };
    PendingVerification: undefined;
};

type ProfessionalRegistrationScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'ProfessionalRegistration'>;
    route: RouteProp<RootStackParamList, 'ProfessionalRegistration'>;
};

export default function ProfessionalRegistrationScreen({
    navigation,
    route
}: ProfessionalRegistrationScreenProps) {
    const { userType } = route.params;
    const [fullName, setFullName] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [hospitalClinicName, setHospitalClinicName] = useState('');
    const [registrationNumber, setRegistrationNumber] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [yearsOfExperience, setYearsOfExperience] = useState('');
    const [workingHours, setWorkingHours] = useState('');
    const [workDistrict, setWorkDistrict] = useState('');

    const handleChooseFiles = () => {
        Alert.alert('Upload Proof', 'File picker will be implemented here');
    };

    const handleSubmit = () => {
        console.log('Professional registration submitted', {
            userType,
            fullName,
            dob,
            gender,
            mobileNumber,
            hospitalClinicName,
            registrationNumber,
            specialization,
            yearsOfExperience,
            workingHours,
            workDistrict
        });
        // Navigate to pending verification screen
        navigation.navigate('PendingVerification');
    };

    const registrationLabel = userType === 'Veterenarian'
        ? 'SLVMC Registration Number'
        : 'Medical Council Registration Number';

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
                    showsVerticalScrollIndicator={true}
                    keyboardShouldPersistTaps="handled"
                    bounces={true}
                >
                    {/* Registration Icon */}
                    <View style={styles.iconContainer}>
                        <Image
                            source={require('../assets/registration-icon.png')}
                            style={styles.registrationIcon}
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

                        {/* DOB */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="DOB"
                                placeholderTextColor="#B0C4DE"
                                value={dob}
                                onChangeText={setDob}
                            />
                        </View>

                        {/* Gender Dropdown */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Gender"
                                placeholderTextColor="#B0C4DE"
                                value={gender}
                                onChangeText={setGender}
                            />
                            <Ionicons
                                name="chevron-down"
                                size={20}
                                color="#B0C4DE"
                                style={styles.dropdownIcon}
                            />
                        </View>

                        {/* Mobile Number */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Mobile Number"
                                placeholderTextColor="#B0C4DE"
                                value={mobileNumber}
                                onChangeText={setMobileNumber}
                                keyboardType="phone-pad"
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

                        {/* Hospital / Clinic Name */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Hospital / Clinic Name"
                                placeholderTextColor="#B0C4DE"
                                value={hospitalClinicName}
                                onChangeText={setHospitalClinicName}
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

                        {/* Registration Number */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder={registrationLabel}
                                placeholderTextColor="#B0C4DE"
                                value={registrationNumber}
                                onChangeText={setRegistrationNumber}
                            />
                            <Text style={styles.asterisk}>*</Text>
                        </View>

                        {/* Upload Proof */}
                        <View style={styles.inputContainer}>
                            <View style={styles.uploadContainer}>
                                <Text style={styles.uploadPlaceholder}>Upload Proof</Text>
                                <Text style={styles.asterisk}>*</Text>
                                <TouchableOpacity
                                    style={styles.chooseFilesButton}
                                    onPress={handleChooseFiles}
                                >
                                    <Text style={styles.chooseFilesText}>Choose Files</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Specialization Dropdown */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Specialization"
                                placeholderTextColor="#B0C4DE"
                                value={specialization}
                                onChangeText={setSpecialization}
                            />
                            <Ionicons
                                name="chevron-down"
                                size={20}
                                color="#B0C4DE"
                                style={styles.dropdownIcon}
                            />
                        </View>

                        {/* Years of Experience */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Years of Experience"
                                placeholderTextColor="#B0C4DE"
                                value={yearsOfExperience}
                                onChangeText={setYearsOfExperience}
                                keyboardType="numeric"
                            />
                        </View>

                        {/* Working Hours Dropdown */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Working Hours"
                                placeholderTextColor="#B0C4DE"
                                value={workingHours}
                                onChangeText={setWorkingHours}
                            />
                            <Ionicons
                                name="chevron-down"
                                size={20}
                                color="#B0C4DE"
                                style={styles.dropdownIcon}
                            />
                        </View>

                        {/* Work District Dropdown */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Work District"
                                placeholderTextColor="#B0C4DE"
                                value={workDistrict}
                                onChangeText={setWorkDistrict}
                            />
                            <Ionicons
                                name="chevron-down"
                                size={20}
                                color="#B0C4DE"
                                style={styles.dropdownIcon}
                            />
                        </View>
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={handleSubmit}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.submitButtonText}>Submit</Text>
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
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 40,
        paddingHorizontal: 30,
    },
    iconContainer: {
        marginBottom: 15,
    },
    registrationIcon: {
        width: 80,
        height: 80,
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
        fontSize: 13,
        color: '#FFFFFF',
        textAlign: 'center',
    },
    formContainer: {
        width: '100%',
        gap: 12,
        marginBottom: 25,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 22,
        fontSize: 14,
        color: '#1A2840',
        width: '100%',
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
    dropdownIcon: {
        position: 'absolute',
        right: 22,
        top: '50%',
        transform: [{ translateY: -10 }],
    },
    uploadContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        borderRadius: 25,
        paddingVertical: 15,
        paddingHorizontal: 22,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    uploadPlaceholder: {
        fontSize: 14,
        color: '#B0C4DE',
        flex: 1,
    },
    chooseFilesButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 15,
        marginLeft: 10,
    },
    chooseFilesText: {
        fontSize: 13,
        color: '#1A2840',
        fontWeight: '600',
    },
    submitButton: {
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
        marginTop: 10,
        marginBottom: 20,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
