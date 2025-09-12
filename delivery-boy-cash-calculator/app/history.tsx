import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Link, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HistoryScreen = () => {
  const [dates, setDates] = useState([]);

  const loadHistory = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const dateKeys = keys.filter(key => /^\d{4}-\d{2}-\d{2}$/.test(key));
      setDates(dateKeys.sort().reverse());
    } catch (e) {
      console.error("Failed to load history", e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={dates}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <Link href={{ pathname: "/summary", params: { date: item } }} asChild>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemText}>{item}</Text>
            </TouchableOpacity>
          </Link>
        )}
        ListEmptyComponent={<Text style={styles.noDataText}>No history found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  item: {
    backgroundColor: '#FFF',
    padding: 20,
    marginVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  itemText: {
    fontSize: 18,
  },
  noDataText: {
      textAlign: 'center',
      marginTop: 20,
      fontSize: 16,
      color: '#666',
  }
});

export default HistoryScreen;
