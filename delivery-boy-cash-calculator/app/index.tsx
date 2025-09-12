import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DashboardScreen = () => {
  const [summary, setSummary] = useState(null);

  const loadSummary = async () => {
    const today = new Date().toISOString().split('T')[0];
    try {
      const data = await AsyncStorage.getItem(today);
      if (data) {
        const parsedData = JSON.parse(data);
        const totalRemitted = parsedData.remittedCash + parsedData.remittedOnline;
        const totalCollected = parsedData.cashCollected + parsedData.onlinePayment;
        const cashInHand = parsedData.cashCollected - parsedData.petrolExpense - parsedData.remittedCash;
        const totalBalance = totalCollected - parsedData.petrolExpense - totalRemitted;
        const cashInHandByDenomination = parsedData.denominations;

        setSummary({
          ...parsedData,
          totalRemitted,
          totalCollected,
          cashInHand,
          totalBalance,
          cashInHandByDenomination,
        });
      } else {
        setSummary(null);
      }
    } catch (e) {
      console.error("Failed to load data", e);
      setSummary(null);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadSummary();
    }, [])
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Today's Summary</Text>

      {summary ? (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryText}>Total Cash Collected: ₹{summary.cashCollected}</Text>
          <Text style={styles.summaryText}>Total Online Payments: ₹{summary.onlinePayment}</Text>
          <Text style={styles.summaryText}>Total Petrol/Other Expenses: ₹{summary.petrolExpense}</Text>
          <Text style={styles.summaryText}>Total Remitted: ₹{summary.totalRemitted}</Text>
          <Text style={styles.balanceText}>Cash in Hand: ₹{summary.cashInHand}</Text>
          <Text style={styles.balanceText}>Total Balance: ₹{summary.totalBalance}</Text>

          <Text style={styles.denominationTitle}>Cash in Hand Denominations</Text>
          {Object.entries(summary.cashInHandByDenomination)
            .filter(([_, count]) => count > 0)
            .map(([denom, count]) => (
            <Text key={denom} style={styles.denominationText}>₹{denom} x {count}</Text>
          ))}
        </View>
      ) : (
        <Text style={styles.noDataText}>No entry for today.</Text>
      )}

      <Link href="/add-entry" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Add/Edit Today's Entry</Text>
        </TouchableOpacity>
      </Link>
      <Link href="/history" asChild>
        <TouchableOpacity style={[styles.button, styles.historyButton]}>
          <Text style={styles.buttonText}>View History</Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    summaryContainer: {
        width: '100%',
        padding: 20,
        backgroundColor: '#FFF',
        borderRadius: 10,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#DDD',
    },
    summaryText: {
        fontSize: 16,
        marginBottom: 10,
    },
    balanceText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 10,
        color: '#28A745',
    },
    denominationTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 20,
        marginBottom: 10,
    },
    denominationText: {
        fontSize: 16,
    },
    noDataText: {
        fontSize: 16,
        color: '#666',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#007BFF',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 10,
        marginBottom: 10,
        width: '90%',
        alignItems: 'center',
    },
    historyButton: {
        backgroundColor: '#6C757D',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default DashboardScreen;
