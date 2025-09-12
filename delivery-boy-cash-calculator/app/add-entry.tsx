import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';

const AddEntryScreen = () => {
  const [cashCollected, setCashCollected] = useState('');
  const [onlinePayment, setOnlinePayment] = useState('');
  const [petrolExpense, setPetrolExpense] = useState('');
  const [remittedCash, setRemittedCash] = useState('');
  const [remittedOnline, setRemittedOnline] = useState('');
  const [denominations, setDenominations] = useState({
    '2000': '',
    '500': '',
    '200': '',
    '100': '',
    '50': '',
    '20': '',
    '10': '',
    '5': '',
    '2': '',
    '1': '',
  });

  const router = useRouter();

  const handleDenominationChange = (name, value) => {
    setDenominations(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const today = new Date().toISOString().split('T')[0];
    const entryData = {
      cashCollected: parseFloat(cashCollected) || 0,
      onlinePayment: parseFloat(onlinePayment) || 0,
      petrolExpense: parseFloat(petrolExpense) || 0,
      remittedCash: parseFloat(remittedCash) || 0,
      remittedOnline: parseFloat(remittedOnline) || 0,
      denominations: {
        '2000': parseInt(denominations['2000']) || 0,
        '500': parseInt(denominations['500']) || 0,
        '200': parseInt(denominations['200']) || 0,
        '100': parseInt(denominations['100']) || 0,
        '50': parseInt(denominations['50']) || 0,
        '20': parseInt(denominations['20']) || 0,
        '10': parseInt(denominations['10']) || 0,
        '5': parseInt(denominations['5']) || 0,
        '2': parseInt(denominations['2']) || 0,
        '1': parseInt(denominations['1']) || 0,
      },
      date: today,
    };

    try {
      await AsyncStorage.setItem(today, JSON.stringify(entryData));
      Alert.alert('Success', 'Entry saved successfully.');
      router.back();
    } catch (e) {
      Alert.alert('Error', 'Failed to save entry.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Cash Collected</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={cashCollected}
        onChangeText={setCashCollected}
      />

      <Text style={styles.label}>Online Payment Collected</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={onlinePayment}
        onChangeText={setOnlinePayment}
      />

      <Text style={styles.label}>Petrol/Other Expenses</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={petrolExpense}
        onChangeText={setPetrolExpense}
      />

      <Text style={styles.label}>Remitted (Cash)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={remittedCash}
        onChangeText={setRemittedCash}
      />

      <Text style={styles.label}>Remitted (Online)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={remittedOnline}
        onChangeText={setRemittedOnline}
      />

      <Text style={styles.denominationTitle}>Denominations</Text>
      {Object.keys(denominations).map(denom => (
        <View key={denom} style={styles.denominationRow}>
          <Text style={styles.denominationLabel}>₹{denom}</Text>
          <TextInput
            style={styles.denominationInput}
            keyboardType="numeric"
            value={denominations[denom]}
            onChangeText={value => handleDenominationChange(denom, value)}
          />
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Entry</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  denominationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
  denominationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  denominationLabel: {
    fontSize: 16,
  },
  denominationInput: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 5,
    padding: 10,
    width: '50%',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#28A745',
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddEntryScreen;
