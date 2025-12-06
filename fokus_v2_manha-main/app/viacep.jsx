import { useState } from "react";
import { Keyboard, StyleSheet, Text, TextInput, View } from "react-native";
import { FokusButton } from "../src/components/FokusButton";

export default function ViaCep() {
  const [cepInput, setCepInput] = useState('');
  const [dados, setDados] = useState(null);
  const [error, setError] = useState(null);
  
  const buscarCep = async () => { 
    setDados(null);
    setError(null);
    Keyboard.dismiss();

    try {
      const url = `https://viacep.com.br/ws/${cepInput}/json/`;
      const response = await fetch(url);
      const data = await response.json();

      if(data.erro) {
        setError('CEP não encontrado ou inválido!');
      } else {
        setDados(data);
      }
    } catch(error) {
      setError("Falha na rede. Verifique sua conexão ou tente mais tarde!");
    }    
  }

  const limparResultado = () => {
    setCepInput("");
    setDados(null);
    setError(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buscador de Endereço via CEP</Text>
      <TextInput 
        placeholder="Digite o CEP (apenas números)" 
        style={styles.input} 
        value={cepInput}  
        onChangeText={setCepInput}
        keyboardType="numeric"
        maxLength={8}
      />
      <FokusButton 
        onPress={buscarCep}
        title="Buscar"
      />
      <View style={styles.results}>
        {error && <Text style={styles.error}>{error}</Text>}
        {dados && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Endereço encontrado</Text>
            <Text style={styles.cardText}>Logradouro: {dados.logradouro}</Text>
            <Text style={styles.cardText}>Bairro: {dados.bairro}</Text>
            <Text style={styles.cardText}>Cidade: {dados.localidade}</Text>
            <Text style={styles.cardText}>UF: {dados.uf}</Text>
            <Text style={styles.cardText}>DDD: {dados.ddd}</Text>
          </View>
        )}
      </View>
      {(dados || error) && (
        <FokusButton 
          title="Limpar Resultado"
          onPress={limparResultado}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#021123",
    padding: 20,
    alignItems: "stretch",
    gap: 18
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: "#fff",
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  error: {
    color: "#FF7A7A",
    textAlign: "center",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#0E253F",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#294763",
    padding: 16,
    gap: 4,
    marginTop: 35
  },
  cardTitle: {
    color: '#D6E4F0',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  cardText: {
    color: '#98A0A8',
    fontSize: 16,
  }
});
