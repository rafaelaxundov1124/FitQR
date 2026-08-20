import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/context/auth';

export default function RegisterScreen() {
  const [ad, setAd] = useState('');
  const [email, setEmail] = useState('');
  const [sifre, setSifre] = useState('');
  const [ceki, setCeki] = useState('');
  const [boy, setBoy] = useState('');
  const [yas, setYas] = useState('');
  const [cins, setCins] = useState<'kisi' | 'qadin'>('kisi');
  const { register } = useAuth();
  const router = useRouter();

  function handleRegister() {
    if (!ad || !email || !sifre || !ceki || !boy || !yas) {
      Alert.alert('Xəta', 'Bütün sahələri doldurun');
      return;
    }
    const cekiN = parseFloat(ceki);
    const boyN = parseFloat(boy);
    const yasN = parseInt(yas, 10);

    if (cekiN < 40 || cekiN > 250) {
      Alert.alert('Xəta', 'Çəki 40–250 kq arasında olmalıdır');
      return;
    }
    if (boyN < 1 || boyN > 2.5) {
      Alert.alert('Xəta', 'Boy 1.00–2.50 m arasında olmalıdır (məs: 1.75)');
      return;
    }
    if (yasN < 10 || yasN > 100) {
      Alert.alert('Xəta', 'Yaş 10–100 arasında olmalıdır');
      return;
    }

    register({ ad, email, sifre, ceki: cekiN, boy: boyN, yas: yasN, cins });
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#000' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.logo}>FitQR</Text>
          <Text style={styles.subtitle}>Hesab yarat</Text>
        </View>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Ad Soyad"
            placeholderTextColor="#555"
            value={ad}
            onChangeText={setAd}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#555"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Şifrə"
            placeholderTextColor="#555"
            value={sifre}
            onChangeText={setSifre}
            secureTextEntry
          />

          <Text style={styles.sectionLabel}>Bədən məlumatları</Text>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, styles.flex1]}
              placeholder="Çəki (kq)"
              placeholderTextColor="#555"
              value={ceki}
              onChangeText={setCeki}
              keyboardType="decimal-pad"
            />
            <TextInput
              style={[styles.input, styles.flex1]}
              placeholder="Boy (m)"
              placeholderTextColor="#555"
              value={boy}
              onChangeText={setBoy}
              keyboardType="decimal-pad"
            />
            <TextInput
              style={[styles.input, styles.flex1]}
              placeholder="Yaş"
              placeholderTextColor="#555"
              value={yas}
              onChangeText={setYas}
              keyboardType="number-pad"
            />
          </View>

          <View style={styles.cinsRow}>
            <TouchableOpacity
              style={[styles.cinsBtn, cins === 'kisi' && styles.cinsBtnActive]}
              onPress={() => setCins('kisi')}
            >
              <Text style={[styles.cinsBtnText, cins === 'kisi' && styles.cinsBtnTextActive]}>
                Kişi
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cinsBtn, cins === 'qadin' && styles.cinsBtnActive]}
              onPress={() => setCins('qadin')}
            >
              <Text style={[styles.cinsBtnText, cins === 'qadin' && styles.cinsBtnTextActive]}>
                Qadın
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Qeydiyyatdan keç</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.linkText}>
              Artıq hesabınız var?{' '}
              <Text style={styles.link}>Daxil olun</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  header: {
    alignItems: 'center',
    marginBottom: 36,
  },
  logo: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginTop: 8,
  },
  form: {
    gap: 12,
  },
  sectionLabel: {
    color: '#888',
    fontSize: 13,
    marginTop: 4,
    marginBottom: -4,
  },
  input: {
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    color: '#fff',
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
  },
  flex1: {
    flex: 1,
  },
  cinsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cinsBtn: {
    flex: 1,
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#222',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  cinsBtnActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  cinsBtnText: {
    color: '#555',
    fontSize: 16,
    fontWeight: '600',
  },
  cinsBtnTextActive: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  linkText: {
    color: '#888',
    textAlign: 'center',
    fontSize: 14,
    marginTop: 8,
  },
  link: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});
