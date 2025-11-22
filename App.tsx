// App.tsx
import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaProvider ,useSafeAreaInsets} from 'react-native-safe-area-context';  // New import
 

// Main App Component
function BudgetBuddyApp() {  // Renamed for clarity
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  // Hook for safe area insets (top/bottom padding)
  const insets = useSafeAreaInsets();

 const askBuddy = async () => {
  if (!input.trim()) return;
  setLoading(true);
  setResponse('');

  try {
    
    const res = await fetch('http://localhost:4000/budget', {  // Or ngrok URL
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: input }),
    });

    console.log('res ->',res)
    const response = await res.json()
    
    setResponse(JSON.stringify(response));
  } catch (error: any) {
    setResponse('Oops! Check your internet or API key.');
    console.log(error.message)
    Alert.alert('Error', error.message || 'Something went wrong');
  } finally {
    setLoading(false);
  }
};
  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <ScrollView 
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom }]} 
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Budget Buddy</Text>
        <Text style={styles.subtitle}>Your smart money helper 💰</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. I earn $3,200/month, rent $1,100, want to save $600..."
          placeholderTextColor="#888"
          multiline
          value={input}
          onChangeText={setInput}
        />

        <TouchableOpacity style={styles.button} onPress={askBuddy} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Ask Buddy</Text>
          )}
        </TouchableOpacity>

        {response ? (
          <View style={styles.responseBox}>
            <Text style={styles.responseText}>{response}</Text>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

// Root component with SafeAreaProvider
export default function App() {
  return <SafeAreaProvider><BudgetBuddyApp /></SafeAreaProvider>;
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f0f7ff' 
  },
  scroll: { 
    padding: 20, 
    flexGrow: 1 
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#1e40af',
    marginTop: 10  // Extra top margin for balance
  },
  subtitle: { 
    fontSize: 18, 
    textAlign: 'center', 
    color: '#555', 
    marginBottom: 30 
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: { 
    color: 'white', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  responseBox: {
    marginTop: 30,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    borderLeftWidth: 6,
    borderLeftColor: '#10b981',
  },
  responseText: { 
    fontSize: 17, 
    lineHeight: 26, 
    color: '#1f2937' 
  },
});