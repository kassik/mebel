import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const CalculatorList = ({ onSelectCalculator }) => {
  const calculators = [
    {
      id: 'divider',
      title: 'Расчет полок',
      description: 'Равномерное распределение полок по высоте',
      icon: '📏',
      color: '#3498db'
    },
    {
      id: 'cross',
      title: 'Крестообразные полки',
      description: 'Полки с пересечением в центре под углом',
      icon: '📐',
      color: '#e74c3c'
    },
    {
      id: 'spawn',
      title: 'Расчет распила',
      description: 'Позволяет расчитать отступ реза для расспила',
      icon: '✂️',
      color: '#2ecc71'
    },
    {
      id: 'box',
      title: 'Калькулятор ящиков',
      description: 'Расчет ящиков',
      icon: '📦',
      color: '#f39c12'
    },
    {
      id: 'ldsp',
      title: 'Раскрой ЛДСП',
      description: 'Оптимальный раскрой листов на детали',
      icon: '🔪',
      color: '#3498db' 
    },
    {
      id: 'basic',
      title: 'Обычный калькулятор',
      description: 'Базовые и научные вычисления',
      icon: '🧮',
      color: '#9b59b6'
    },
    
    // {
    //   id: 'cost',
    //   title: 'Расчет стоимости',
    //   description: 'Себестоимость изделия с материалами и работой',
    //   icon: '💰',
    //   color: '#27ae60'
    // }
  ];

  const renderCalculatorItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.itemContainer, { borderLeftColor: item.color }]}
      onPress={() => onSelectCalculator(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.itemContent}>
        <Text style={styles.itemIcon}>{item.icon}</Text>
        <View style={styles.textContainer}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemDescription}>{item.description}</Text>
        </View>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Калькуляторы для мебельщика</Text>
      <Text style={styles.subtitle}>Выберите нужный инструмент</Text>
      
      <FlatList
        data={calculators}
        renderItem={renderCalculatorItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 20,
  },
  itemContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  itemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  itemIcon: {
    fontSize: 24,
    marginRight: 12,
    width: 30,
    textAlign: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    color: '#7f8c8d',
    lineHeight: 16,
  },
  arrow: {
    fontSize: 18,
    color: '#bdc3c7',
    fontWeight: 'bold',
  },
  separator: {
    height: 12,
  },
});

export default CalculatorList;