import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, BackHandler, StatusBar } from 'react-native';
import { calculatorStyles } from '../styles/GlobalStyles';
import ActionBar from '../components/ActionBar';

const PlusThirtyCalculator = ({ onBack }) => {
  const [inputFields, setInputFields] = useState(['']);
  const [showAddButton, setShowAddButton] = useState(false);

    // Обработка аппаратной кнопки "Назад"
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

  const handleInputChange = (index, value) => {
    const cleanedValue = value.replace(/[^\d.-]/g, '');
    
    const newFields = [...inputFields];
    newFields[index] = cleanedValue;
    setInputFields(newFields);
    
    if (cleanedValue && index === inputFields.length - 1 && inputFields.length < 8) {
      setShowAddButton(true);
    }
  };

  const addInputField = () => {
    if (inputFields.length < 8) {
      setInputFields([...inputFields, '']);
      setShowAddButton(false);
    }
  };

  const calculateWithOffset = (value) => {
    if (!value || isNaN(parseFloat(value))) return '-';
    const numValue = parseFloat(value);
    return (numValue + 30);
  };

  const renderInputFieldsWithResults = () => {
    return (
      <View style={styles.inputFieldsContainer}>
        <Text style={styles.title}>Калькулятор распила</Text>
        <Text style={styles.subtitle}>
          Введите значения, к каждому будет добавлено +30 мм
        </Text>
        
        {inputFields.map((value, index) => (
          <View key={index} style={styles.inputWithResultRow}>
            <View style={styles.inputResultGroup}>
              <Text style={styles.fieldLabel}>Поле {index + 1}:</Text>
              <TextInput
                style={styles.offsetInput}
                keyboardType="numeric"
                value={value}
                onChangeText={(text) => handleInputChange(index, text)}
                placeholder="Введите число"
              />
            </View>
            
            <View style={styles.resultGroup}>
              <Text style={styles.resultLabel}>Результат:</Text>
              <View style={styles.resultValueContainer}>
                <Text style={styles.resultValue}>
                  {calculateWithOffset(value)} мм
                </Text>
                <Text style={styles.resultFormula}>
                  {value ? `${value} + 30 = ${calculateWithOffset(value)}` : ''}
                </Text>
              </View>
            </View>
          </View>
        ))}
        
        {showAddButton && inputFields.length < 8 && (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={addInputField}
          >
            <Text style={styles.addButtonText}>+ Добавить поле {inputFields.length + 1}</Text>
          </TouchableOpacity>
        )}
        
        {inputFields.length >= 8 && (
          <Text style={styles.maxFieldsMessage}>
            ✓ Достигнуто максимальное количество полей (8)
          </Text>
        )}
        
        <View style={styles.fieldsStats}>
          <Text style={styles.statsText}>
            Заполнено полей: {inputFields.filter(field => field !== '').length} из {inputFields.length}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <View style={calculatorStyles.container}>
        <ActionBar 
            title="Калькулятор ящиков" 
            onBack={onBack}
        />

        <ScrollView  style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
            {renderInputFieldsWithResults()}
        </ScrollView>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 10,
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    fontSize: 18,
    color: '#3498db',
    fontWeight: 'bold',
  },
  inputFieldsContainer: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputWithResultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    padding: 12,
    backgroundColor: 'white',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  inputResultGroup: {
    flex: 1,
    marginRight: 12,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 4,
  },
  offsetInput: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 6,
    padding: 8,
    fontSize: 16,
    backgroundColor: 'white',
  },
  resultGroup: {
    flex: 1,
  },
  resultLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 4,
  },
  resultValueContainer: {
    alignItems: 'flex-end',
  },
  resultValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  resultFormula: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  addButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  maxFieldsMessage: {
    textAlign: 'center',
    color: '#27ae60',
    fontWeight: '600',
    marginTop: 8,
    fontSize: 14,
  },
  fieldsStats: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  statsText: {
    textAlign: 'center',
    color: '#7f8c8d',
    fontSize: 12,
  },
};

export default PlusThirtyCalculator;