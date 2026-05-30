import { StyleSheet, Text, View } from 'react-native';

const likes = [
  {
    title: 'Futbol',
    description: 'Me gusta ver torneos de futbol con equipos locales y extranjeros.',
  },
  {
    title: 'Tecnologia',
    description: 'Seguir aprendiendo sobre seguridad informatica y servidores',
  },
  {
    title: 'Musica',
    description: 'Escuchar canciones para relajarme y quitar el estres',
  },
  {
    title: 'Videojuegos',
    description: 'Jugar valorant o cualquier juego de disparos para divertirme con mis amigos',
  },
];

export default function LikesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis gustos</Text>
      <Text style={styles.subtitle}>Algunas cosas que disfruto en mi tiempo libre</Text>

      <View style={styles.list}>
        {likes.map((item) => (
          <View key={item.title} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>{item.description}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  title: {
    color: '#111827',
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    color: '#64748b',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 24,
    textAlign: 'center',
  },
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#e2e8f0',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
  },
  cardTitle: {
    color: '#1d4ed8',
    fontSize: 19,
    fontWeight: '800',
    marginBottom: 6,
  },
  cardText: {
    color: '#334155',
    fontSize: 15,
    lineHeight: 21,
  },
});
