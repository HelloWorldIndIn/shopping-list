import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text style={styles.title}>Shopping List</Text>

        <Text style={styles.subtitle}>
          Your shopping, organized.
        </Text>

        <Text style={styles.description}>
          Create your first shopping list to get started.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#171717',
  },
  subtitle: {
    fontSize: 16,
    color: '#737373',
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#A3A3A3',
    marginTop: 32,
    textAlign: 'center',
  },
});
