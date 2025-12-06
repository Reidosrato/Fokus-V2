import { useState } from 'react';
import { useRouter } from 'expo-router';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useTasks } from '../../context/taskContext';

export default function AddTaskScreen() {
  const router = useRouter();
  const { addTask } = useTasks();
  const [taskText, setTaskText] = useState('');

  const handleSave = () => {
    if (!taskText.trim()) {
      Alert.alert('Aviso', 'É necessário informar uma descrição para a tarefa.');
      return;
    }
    const newTask = addTask(taskText);
    if (newTask) {
      setTaskText('');
      router.push('/task');
    }
  };

  const handleCancel = () => {
    if (taskText.trim()) {
      Alert.alert(
        'Descartar',
        'Deseja realmente descartar? O conteúdo será perdido.',
        [
          { text: 'Manter editando', style: 'cancel' },
          { text: 'Descartar', style: 'destructive', onPress: () => {
            setTaskText('');
            router.push('/task');
          }}
        ]
      );
    } else {
      router.push('/task');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.mainTitle}>Nova Tarefa</Text>
          <View style={styles.divider} />
          <Text style={styles.boldText}>Criar tarefa:</Text>
          <Text style={styles.questionText}>Qual é a sua tarefa atual?</Text>
          <View style={styles.inputContainer}>
            <View style={styles.checkbox} />
            <TextInput
              style={styles.input}
              placeholder="Descreva sua tarefa..."
              placeholderTextColor="#666666"
              value={taskText}
              onChangeText={setTaskText}
              multiline
              textAlignVertical="top"
              autoFocus
              maxLength={500}
            />
          </View>
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.buttonItem} onPress={handleCancel}>
              <View style={styles.checkbox} />
              <Text style={styles.buttonText}>Descartar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.buttonItem} onPress={handleSave}>
              <View style={[styles.checkbox, styles.checkboxChecked]}>
                <Text style={styles.checkMark}>✓</Text>
              </View>
              <Text style={styles.buttonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.navigationItem} onPress={() => router.push('/task')}>
            <View style={styles.checkbox} />
            <Text style={styles.navigationText}>Criar nova tarefa</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              <Text style={styles.footerItalic}>Projeto acadêmico sem fins lucrativos.</Text>
            </Text>
            <Text style={styles.footerText}>Criado por Estudante.</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  mainTitle: {
    fontSize: 34,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 18,
  },
  boldText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 10,
  },
  questionText: {
    fontSize: 17,
    color: '#666666',
    marginTop: 18,
    marginBottom: 26,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#000000',
    marginRight: 12,
    marginTop: 4,
  },
  checkboxChecked: {
    backgroundColor: '#04D361',
    borderColor: '#04D361',
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 4,
    padding: 12,
    minHeight: 100,
    textAlignVertical: 'top',
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  buttonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  buttonText: {
    fontSize: 16,
    color: '#000000',
    marginLeft: 12,
    lineHeight: 24,
  },
  navigationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  navigationText: {
    fontSize: 16,
    color: '#000000',
    lineHeight: 24,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 16,
    width: '100%',
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
  footerItalic: {
    fontStyle: 'italic',
  },
});
