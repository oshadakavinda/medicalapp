import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './screens/WelcomeScreen';
import RegisterScreen from './screens/RegisterScreen';
import LoginScreen from './screens/LoginScreen';
import ProfessionalRegistrationScreen from './screens/ProfessionalRegistrationScreen';
import PendingVerificationScreen from './screens/PendingVerificationScreen';
import HealthOverviewScreen from './screens/HealthOverviewScreen';
import ShareReportsScreen from './screens/ShareReportsScreen';
import ShareSuccessScreen from './screens/ShareSuccessScreen';
import ViewReportsScreen from './screens/ViewReportsScreen';
import DoctorHomeScreen from './screens/DoctorHomeScreen';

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
  DoctorHome: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="ProfessionalRegistration" component={ProfessionalRegistrationScreen} />
        <Stack.Screen name="PendingVerification" component={PendingVerificationScreen} />
        <Stack.Screen name="HealthOverview" component={HealthOverviewScreen} />
        <Stack.Screen name="ShareReports" component={ShareReportsScreen} />
        <Stack.Screen name="ShareSuccess" component={ShareSuccessScreen} />
        <Stack.Screen name="ViewReports" component={ViewReportsScreen} />
        <Stack.Screen name="DoctorHome" component={DoctorHomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
