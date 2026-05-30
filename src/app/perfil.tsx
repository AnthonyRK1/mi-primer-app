import { Image, StyleSheet, Text, View } from 'react-native';

const PROFILE_IMAGE =
  'https://stylelovely.com/wp-content/uploads/2020/03/Passengershaming-perfiles-de-instagram-de-humor.jpg';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Image source={{ uri: PROFILE_IMAGE }} style={styles.avatar} />

      <Text style={styles.name}>Ramos Salgado Kevin Anthony </Text>
      <Text style={styles.career}>Ing. en Sistemas Computacionales</Text>

      <View style={styles.details}>
        <Text style={styles.detailText}>Cursando el 9no cuatrimestre</Text>
        <Text style={styles.detailText}>Promedio: 9.1</Text>
        <Text style={styles.detailText}>Titulado: En proceso</Text>
        <Text style={styles.detailText}>Materia: Programacion Web </Text>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#e1b2b2',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 28,
  },
  name: {
    color: '#000000',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },
  career: {
    color: '#6b7280',
    fontSize: 18,
    marginBottom: 26,
    textAlign: 'center',
  },
  details: {
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '500',
  },
});
