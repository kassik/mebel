import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, BackHandler, StatusBar } from 'react-native';
import ActionBar from '../components/ActionBar';

const BoxCalculator = ({ onBack }) => {
  const [drawerDepth, setDrawerDepth] = useState('');
  const [mountingType, setMountingType] = useState('hidden'); // 'hidden' или 'rollers'

  // Обработка аппаратной кнопки "Назад"
  useEffect(() => {
    const backAction = () => {
      onBack(); // Вызываем функцию возврата
      return true; // Предотвращаем выход из приложения
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [onBack]);

  const calculateDrawerSize = () => {
    if (!drawerDepth || isNaN(parseFloat(drawerDepth))) return '-';
    
    const depth = parseFloat(drawerDepth);
    
    // Основной расчет: от глубины ящика отнимаем 32мм
    let result = depth - 32;
    
    // Дополнительные вычеты в зависимости от типа монтажа
    if (mountingType === 'hidden') {
      result -= 10; // Скрытый монтаж: -10мм
    } else {
      result -= 26; // Ролики: -26мм
    }
    
    // Финальный вычет: -32мм
    result -= 32;
    
    return Math.round(result * 10) / 10; // Округляем до 1 знака после запятой
  };

  const getCalculationFormula = () => {
    if (!drawerDepth || isNaN(parseFloat(drawerDepth))) return '';
    
    const depth = parseFloat(drawerDepth);
    let formula = `${depth} - 32`;
    
    if (mountingType === 'hidden') {
      formula += ' - 10';
    } else {
      formula += ' - 26';
    }
    
    formula += ' - 32';
    
    return formula;
  };

  return (
    <View style={styles.container}>
      <ActionBar 
        title="Калькулятор ящиков" 
        onBack={onBack}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.calculatorContainer}>
          <Text style={styles.title}>Калькулятор размера ящика</Text>
          <Text style={styles.subtitle}>
            Рассчитайте необходимый размер ящика на основе ширины модуля и типа монтажа
          </Text>
          
          {/* Поле для ввода глубины ящика */}
          <View style={styles.inputSection}>
            <Text style={styles.sectionLabel}>Ширина модуля (мм):</Text>
            <TextInput
              style={styles.depthInput}
              keyboardType="numeric"
              value={drawerDepth}
              onChangeText={(text) => setDrawerDepth(text.replace(/[^\d.-]/g, ''))}
              placeholder="Введите глубину ящика"
            />
          </View>
          
          {/* Выбор типа монтажа */}
          <View style={styles.mountingSection}>
            <Text style={styles.sectionLabel}>Тип монтажа:</Text>
            <View style={styles.mountingButtons}>
              <TouchableOpacity 
                style={[
                  styles.mountingButton,
                  mountingType === 'hidden' && styles.mountingButtonActive
                ]}
                onPress={() => setMountingType('hidden')}
              >
                <Text style={[
                  styles.mountingButtonText,
                  mountingType === 'hidden' && styles.mountingButtonTextActive
                ]}>
                  Скрытый монтаж
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[
                  styles.mountingButton,
                  mountingType === 'rollers' && styles.mountingButtonActive
                ]}
                onPress={() => setMountingType('rollers')}
              >
                <Text style={[
                  styles.mountingButtonText,
                  mountingType === 'rollers' && styles.mountingButtonTextActive
                ]}>
                  Ролики
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Блок с результатом */}
          <View style={styles.resultSection}>
            <Text style={styles.resultTitle}>Результат расчета:</Text>
            <View style={styles.resultCard}>
              <Text style={styles.resultValue}>
                {calculateDrawerSize()} мм
              </Text>
              <Text style={styles.resultFormula}>
                {getCalculationFormula()}
              </Text>
              <Text style={styles.resultDescription}>
                {drawerDepth ? `Размер ящика: ${calculateDrawerSize()} мм` : 'Введите глубину ящика для расчета'}
              </Text>
            </View>
          </View>
          
          {/* Информация о расчете */}
          <View style={styles.infoSection}>
            <Text style={styles.infoTitle}>Как рассчитывается:</Text>
            <View style={styles.infoList}>
              <Text style={styles.infoItem}>• От глубины ящика отнимается 32 мм</Text>
              <Text style={styles.infoItem}>
                • {mountingType === 'hidden' 
                  ? 'Для скрытого монтажа: -10 мм' 
                  : 'Для роликов: -26 мм'}
              </Text>
              <Text style={styles.infoItem}>• Дополнительно отнимается 32 мм</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  calculatorContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 24,
    textAlign: 'center',
    lineHeight: 20,
  },
  inputSection: {
    marginBottom: 24,
  },
  mountingSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 12,
  },
  depthInput: {
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    backgroundColor: '#f8f9fa',
    textAlign: 'center',
  },
  mountingButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  mountingButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#e9ecef',
    alignItems: 'center',
  },
  mountingButtonActive: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  mountingButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  mountingButtonTextActive: {
    color: '#fff',
  },
  resultSection: {
    marginBottom: 24,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 12,
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e9ecef',
    alignItems: 'center',
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 8,
  },
  resultFormula: {
    fontSize: 16,
    color: '#7f8c8d',
    fontStyle: 'italic',
    marginBottom: 8,
    textAlign: 'center',
  },
  resultDescription: {
    fontSize: 14,
    color: '#34495e',
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  infoList: {
    gap: 4,
  },
  infoItem: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
};

export default BoxCalculator;