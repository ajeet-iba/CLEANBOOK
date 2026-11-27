// 📁 FILE: src/screens/LoginScreen.js

import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, Alert
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function LoginScreen({ navigation }) {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Missing fields', 'Please enter your email and password.');
      return;
    }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace('Booking');
    } catch (error) {
      if (error.code === 'auth/invalid-credential') {
        Alert.alert('Wrong details', 'Email or password is incorrect.');
      } else if (error.code === 'auth/invalid-email') {
        Alert.alert('Invalid email', 'Please enter a valid email address.');
      } else {
        Alert.alert('Error', error.message);
      }
    }
    setLoading(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inner}>
        <View style={styles.logoBox}>
          <View style={styles.logoDot}>
            <Text style={styles.logoIcon}>✦</Text>
          </View>
          <Text style={styles.logoText}>CleanBook</Text>
          <Text style={styles.logoSub}>IBA Boys Hostel</Text>
        </View>

        <Text style={styles.label}>University email</Text>
        <TextInput
          style={styles.input}
          placeholder="s04521@iba.edu.pk"
          placeholderTextColor="#aaa"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="••••••••"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.btnText}>
            {loading ? 'Signing in...' : 'Sign in'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.linkText}>
            No account yet? <Text style={styles.linkBold}>Create one →</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#fff' },
  inner:       { flex: 1, padding: 28, justifyContent: 'center' },
  logoBox:     { alignItems: 'center', marginBottom: 40 },
  logoDot:     { width: 56, height: 56, borderRadius: 16, backgroundColor: '#1D9E75', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  logoIcon:    { color: '#fff', fontSize: 24 },
  logoText:    { fontSize: 24, fontWeight: '700', color: '#111' },
  logoSub:     { fontSize: 13, color: '#888', marginTop: 4 },
  label:       { fontSize: 13, color: '#555', marginBottom: 4, marginTop: 12 },
  input:       { borderWidth: 1, borderColor: '#e0e0e0', borderRadius: 10, padding: 13, fontSize: 14, color: '#111', backgroundColor: '#fafafa' },
  btn:         { backgroundColor: '#1D9E75', borderRadius: 10, padding: 15, alignItems: 'center', marginTop: 20 },
  btnDisabled: { backgroundColor: '#aaa' },
  btnText:     { color: '#fff', fontSize: 15, fontWeight: '600' },
  linkText:    { textAlign: 'center', marginTop: 16, fontSize: 13, color: '#888' },
  linkBold:    { color: '#1D9E75', fontWeight: '600' },
});