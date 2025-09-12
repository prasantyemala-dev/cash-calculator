import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SummaryScreen = () => {
  const { date } = useLocalSearchParams();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const loadSummary = async () => {
      if (date) {
        try {
          const data = await AsyncStorage.getItem(date);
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
      }
    };

    loadSummary();
  }, [date]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: `Summary for ${date}` }} />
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
        <Text style={styles.noDataText}>No entry found for this date.</Text>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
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
        marginTop: 20,
    },
});

export default SummaryScreen;
