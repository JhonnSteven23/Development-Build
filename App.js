import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import { GoogleSignin, GoogleSigninButton, statusCodes } from '@react-native-google-signin/google-signin';
import { useEffect, useState } from 'react';

export default function App() {
  const [userInfo, setUserInfo] = useState(null);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: 'TU_WEB_CLIENT_ID.apps.googleusercontent.com', 
      offlineAccess: true,
    });

    checkSignedInStatus();
  }, []);

  const checkSignedInStatus = async () => {
    try {
      const isSignedIn = await GoogleSignin.isSignedIn();
      if (isSignedIn) {
        const userInfo = await GoogleSignin.signInSilently();
        setUserInfo(userInfo);
        setIsSignedIn(true);
      }
    } catch (error) {
      console.log('Error checking sign in status:', error);
    }
  };

  const signIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      setUserInfo(userInfo);
      setIsSignedIn(true);
      Alert.alert('¡Éxito!', `Bienvenido ${userInfo.user.name}`);
    } catch (error) {
      console.log('Error durante el login:', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        Alert.alert('Cancelado', 'El usuario canceló el login');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        Alert.alert('En progreso', 'Login en progreso');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        Alert.alert('Error', 'Google Play Services no disponible');
      } else {
        Alert.alert('Error', 'Algo salió mal durante el login');
      }
    }
  };

  const signOut = async () => {
    try {
      await GoogleSignin.signOut();
      setUserInfo(null);
      setIsSignedIn(false);
      Alert.alert('Sesión cerrada', 'Has cerrado sesión exitosamente');
    } catch (error) {
      console.error('Error cerrando sesión:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Google Auth App</Text>
      
      {!isSignedIn ? (
        <View style={styles.loginContainer}>
          <GoogleSigninButton
            style={styles.googleButton}
            size={GoogleSigninButton.Size.Wide}
            color={GoogleSigninButton.Color.Dark}
            onPress={signIn}
          />
        </View>
      ) : (
        <View style={styles.userContainer}>
          <Text style={styles.welcomeText}>
            ¡Hola, {userInfo?.user?.name}!
          </Text>
          <Text style={styles.emailText}>
            {userInfo?.user?.email}
          </Text>
          <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
            <Text style={styles.signOutText}>Cerrar Sesión</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  loginContainer: {
    width: '100%',
    alignItems: 'center',
  },
  googleButton: {
    width: 250,
    height: 48,
  },
  userContainer: {
    alignItems: 'center',
    padding: 20,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    color: '#333',
  },
  emailText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  signOutButton: {
    backgroundColor: '#dc3545',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  signOutText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});