import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Welcome() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.inner}>
        <View style={styles.brand}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.suiteName}>Celeste Beautypreneur Suite™</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Education.{'\n'}Entrepreneurship.{'\n'}Community.</Text>
          <Text style={styles.heroSub}>
            Your all-in-one platform for beauty education and business growth.
          </Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => router.push('/(auth)/role')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Get Started</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryBtn}
            onPress={() => router.push('/(auth)/login')}
            activeOpacity={0.7}
          >
            <Text style={styles.secondaryBtnText}>Sign In</Text>
          </TouchableOpacity>
          <Text style={styles.orgName}>Celeste Beauty Academy Inc.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  inner: {
    flex: 1,
    paddingHorizontal: 32,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },
  brand: { marginTop: 24, alignItems: 'flex-start' },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 12,
  },
  suiteName: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  hero: {},
  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 40,
    marginBottom: 16,
  },
  heroSub: { fontSize: 16, color: '#777', lineHeight: 26 },
  actions: { gap: 12 },
  primaryBtn: {
    backgroundColor: '#fff',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: '#333',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  orgName: {
    color: '#444',
    fontSize: 11,
    textAlign: 'center',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: 8,
  },
});
