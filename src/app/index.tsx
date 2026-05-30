import { Link, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const profileRoute = '/perfil' as Href;
const likesRoute = '/gustos' as Href;

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu principal</Text>
      <Text style={styles.subtitle}>Eligir una opcion</Text>

      <View style={styles.menu}>
        <Link href={profileRoute} style={styles.menuButton}>
          Ver perfil
        </Link>

        <Link href={likesRoute} style={styles.secondaryButton}>
          Ver gustos
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    color: '#111827',
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#1b88ac',
    fontSize: 17,
    marginBottom: 32,
    textAlign: 'center',
  },
  menu: {
    gap: 14,
  },
  menuButton: {
    backgroundColor: '#8f1608',
    borderRadius: 8,
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    overflow: 'hidden',
    paddingVertical: 16,
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    borderColor: '#cbd5e1',
    borderRadius: 8,
    borderWidth: 1,
    color: '#1f2937',
    fontSize: 18,
    fontWeight: '700',
    overflow: 'hidden',
    paddingVertical: 16,
    textAlign: 'center',
  },
});
