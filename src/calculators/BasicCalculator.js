import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, BackHandler, StatusBar } from 'react-native';
import ActionBar from '../components/ActionBar';

// Простая обертка для хранения данных
const createStorage = () => {
  let AsyncStorage;
  
  try {
    AsyncStorage = require('@react-native-async-storage/async-storage').default;
    return {
      async getItem(key) {
        try {
          const value = await AsyncStorage.getItem(key);
          return value ? JSON.parse(value) : null;
        } catch (error) {
          console.warn('Ошибка чтения из AsyncStorage:', error);
          return null;
        }
      },
      async setItem(key, value) {
        try {
          await AsyncStorage.setItem(key, JSON.stringify(value));
          return true;
        } catch (error) {
          console.warn('Ошибка записи в AsyncStorage:', error);
          return false;
        }
      },
      async removeItem(key) {
        try {
          await AsyncStorage.removeItem(key);
          return true;
        } catch (error) {
          console.warn('Ошибка удаления из AsyncStorage:', error);
          return false;
        }
      }
    };
  } catch (error) {
    console.warn('AsyncStorage не доступен, используем память');
    
    // Fallback: хранение в памяти
    const memoryStorage = {};
    return {
      async getItem(key) {
        return memoryStorage[key] || null;
      },
      async setItem(key, value) {
        memoryStorage[key] = value;
        return true;
      },
      async removeItem(key) {
        delete memoryStorage[key];
        return true;
      }
    };
  }
};

const storage = createStorage();

const BasicCalculator = ({ onBack }) => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState([]);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [shouldResetInput, setShouldResetInput] = useState(false);
  const [storageType, setStorageType] = useState('AsyncStorage');

  // Загрузка истории при монтировании компонента
  useEffect(() => {
    loadHistory();
  }, []);

  // Сохранение истории при каждом изменении
  useEffect(() => {
    if (history.length > 0) {
      saveHistory();
    }
  }, [history]);

  const loadHistory = async () => {
    try {
      const savedHistory = await storage.getItem('calculatorHistory');
      if (savedHistory && Array.isArray(savedHistory)) {
        setHistory(savedHistory);
      }
    } catch (error) {
      console.error('Ошибка загрузки истории:', error);
    }
  };

  const saveHistory = async () => {
    try {
      await storage.setItem('calculatorHistory', history);
    } catch (error) {
      console.error('Ошибка сохранения истории:', error);
    }
  };

  const clearHistory = async () => {
    setHistory([]);
    try {
      await storage.removeItem('calculatorHistory');
    } catch (error) {
      console.error('Ошибка очистки истории:', error);
    }
  };

  // Остальной код без изменений...
  useEffect(() => {
    const backAction = () => {
      onBack();
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [onBack]);

  const handleButtonPress = (value) => {
    if (value === '=') {
      calculateResult();
    } else if (value === 'C') {
      setInput('');
      setResult('');
      setShouldResetInput(false);
    } else if (value === '⌫') {
      setInput(input.slice(0, -1));
      setShouldResetInput(false);
    } else if (['+', '-', '×', '÷', '%'].includes(value)) {
      if (shouldResetInput && result && result !== 'Ошибка') {
        setInput(result + value);
        setShouldResetInput(false);
      } else {
        setInput(input + value);
      }
    } else {
      if (shouldResetInput && result && result !== 'Ошибка') {
        setInput(value);
        setShouldResetInput(false);
      } else {
        setInput(input + value);
      }
    }
  };

  const calculateResult = () => {
    if (!input) return;
    
    try {
      let expression = input
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/%/g, '/100');

      const evalResult = eval(expression);
      
      if (isNaN(evalResult) || !isFinite(evalResult)) {
        setResult('Ошибка');
        setShouldResetInput(true);
      } else {
        const formattedResult = parseFloat(evalResult.toFixed(10)).toString();
        setResult(formattedResult);
        setShouldResetInput(true);
        
        setHistory(prev => [
          { 
            expression: input, 
            result: formattedResult,
            timestamp: new Date().toLocaleString()
          },
          ...prev.slice(0, 49)
        ]);
      }
    } catch (error) {
      setResult('Ошибка');
      setShouldResetInput(true);
    }
  };

  const toggleHistory = () => {
    setIsHistoryExpanded(!isHistoryExpanded);
  };

  const buttons = [
    ['C', '⌫', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '00', '.', '=']
  ];

  return (
    <View style={styles.container}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="#3498db"
        translucent={false}
      />
      <ActionBar title="Обычный калькулятор" onBack={onBack} />
      
      <ScrollView style={styles.scrollView}>
        <View style={styles.calculatorContainer}>
          <View style={styles.displayContainer}>
            <TextInput
              style={styles.inputDisplay}
              value={input}
              editable={false}
              placeholder="0"
            />
            <Text style={styles.resultDisplay}>
              {result || '0'}
            </Text>
          </View>

          <View style={styles.buttonsContainer}>
            {buttons.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.buttonRow}>
                {row.map((button, buttonIndex) => (
                  <TouchableOpacity
                    key={`${rowIndex}-${buttonIndex}`}
                    style={[
                      styles.button,
                      button === '=' && styles.equalsButton,
                      ['÷', '×', '-', '+', '='].includes(button) && styles.operatorButton,
                      ['C', '⌫'].includes(button) && styles.functionButton,
                      button === '00' && styles.doubleZeroButton,
                    ]}
                    onPress={() => handleButtonPress(button)}
                  >
                    <Text style={[
                      styles.buttonText,
                      button === '=' && styles.equalsButtonText,
                      ['÷', '×', '-', '+', '='].includes(button) && styles.operatorButtonText,
                      ['C', '⌫'].includes(button) && styles.functionButtonText,
                      button === '00' && styles.doubleZeroButtonText,
                    ]}>
                      {button}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>

          {history.length > 0 && (
            <View style={styles.historyContainer}>
              <TouchableOpacity 
                style={styles.historyHeader}
                onPress={toggleHistory}
              >
                <View style={styles.historyHeaderLeft}>
                  <Text style={styles.historyIcon}>📊</Text>
                  <Text style={styles.historyTitle}>
                    История вычислений ({history.length})
                  </Text>
                </View>
                <View style={styles.historyHeaderRight}>
                  <TouchableOpacity 
                    style={styles.clearButton}
                    onPress={(e) => {
                      e.stopPropagation();
                      clearHistory();
                    }}
                  >
                    <Text style={styles.clearButtonText}>🗑️</Text>
                  </TouchableOpacity>
                  <Text style={styles.expandIcon}>
                    {isHistoryExpanded ? '▼' : '▶'}
                  </Text>
                </View>
              </TouchableOpacity>
              
              {isHistoryExpanded && (
                <View style={styles.historyContent}>
                  {history.map((item, index) => (
                    <View key={index} style={styles.historyItem}>
                      <View style={styles.historyExpressionContainer}>
                        <Text style={styles.historyExpression}>
                          {item.expression}
                        </Text>
                        <Text style={styles.historyEquals}>=</Text>
                      </View>
                      <Text style={styles.historyResult}>
                        {item.result}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

// Стили остаются без изменений
const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  calculatorContainer: {
    padding: 16,
  },
  displayContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputDisplay: {
    fontSize: 24,
    color: '#7f8c8d',
    textAlign: 'right',
    marginBottom: 10,
  },
  resultDisplay: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'right',
  },
  buttonsContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  button: {
    flex: 1,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    marginHorizontal: 4,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2c3e50',
  },
  operatorButton: {
    backgroundColor: '#3498db',
  },
  operatorButtonText: {
    color: '#ffffff',
  },
  functionButton: {
    backgroundColor: '#e74c3c',
  },
  functionButtonText: {
    color: '#ffffff',
  },
  equalsButton: {
    backgroundColor: '#27ae60',
  },
  equalsButtonText: {
    color: '#ffffff',
    fontSize: 24,
  },
  doubleZeroButton: {
    backgroundColor: '#f8f9fa',
  },
  doubleZeroButtonText: {
    color: '#2c3e50',
    fontSize: 20,
    fontWeight: '600',
  },
  historyContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  historyHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  historyIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  historyHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  clearButton: {
    padding: 6,
    marginRight: 12,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  clearButtonText: {
    fontSize: 16,
  },
  expandIcon: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: 'bold',
  },
  historyContent: {
    maxHeight: 200,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  historyExpressionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  historyExpression: {
    fontSize: 14,
    color: '#7f8c8d',
    flex: 1,
  },
  historyEquals: {
    fontSize: 14,
    color: '#bdc3c7',
    marginHorizontal: 8,
    fontWeight: 'bold',
  },
  historyResult: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#27ae60',
    minWidth: 80,
    textAlign: 'right',
  },
};

export default BasicCalculator;