import { router } from 'expo-router';
import { View, Text, Image, StyleSheet } from 'react-native';
import { FokusButton } from '../src/components/FokusButton';

export default function Index() {
  return (
    <View style={styles.container}>
      <Image source={require('../src/assets/images/logo.png')} />
      <View style={styles.inner}>
        <Text style={styles.title}>
          Aumente sua eficiência,{'\n'}
          <Text style={styles.bold}>concentre-se no essencial</Text>
        </Text>
        <Image source={require('../src/assets/images/tela_inicial.png')} />
        <FokusButton 
          title='Começar Agora'
          onPress={() => router.navigate('/viacep')}
        />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Projeto acadêmico sem fins lucrativos.</Text>
        <Text style={styles.footerText}>Criado por Estudante.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#021123',
    gap: 40,
  },
  inner: {
    gap: 20,
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 28,
    lineHeight: 36,
  },
  bold: {
    fontWeight: '700',
  },
  footer: {
    width: '85%',
    marginTop: 10,
  },
  footerText: {
    textAlign: 'center',
    color: '#98A0A8',
    fontSize: 13,
    lineHeight: 18,
  },
});
