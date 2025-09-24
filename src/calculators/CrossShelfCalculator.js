import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, ScrollView, TouchableOpacity, BackHandler, StatusBar } from 'react-native';
import { calculatorStyles } from '../styles/GlobalStyles';
import ActionBar from '../components/ActionBar';


const CrossShelfCalculator = ({ onBack }) => {
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  
  const LDSP_THICKNESS = 16;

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


  const calculateShelves = () => {
    const w = parseFloat(width);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      return { error: 'Введите корректные значения' };
    }

    const effectiveWidth = w - LDSP_THICKNESS;
    const effectiveHeight = h - LDSP_THICKNESS;
    const diagonal1 = Math.sqrt(w * w + h * h);
    const effectiveDiagonal = Math.sqrt(effectiveWidth * effectiveWidth + effectiveHeight * effectiveHeight);
    const angle1 = Math.atan(effectiveHeight / effectiveWidth) * (180 / Math.PI);
    const centerX = w / 2;
    const centerY = h / 2;
    const partLength = Math.sqrt(centerX * centerX + centerY * centerY);
    
    return {
      shelf1: {
        length: diagonal1,
        effectiveLength: effectiveDiagonal,
        startAngle: 90,
        endAngle: 90
      },
      shelf2: {
        part1: { length: partLength, wallAngle: 90, centerAngle: angle1 },
        part2: { length: partLength, wallAngle: 90, centerAngle: angle1 }
      },
      dimensions: {
        totalDiagonal: diagonal1,
        effectiveDiagonal: effectiveDiagonal,
        halfDiagonal: partLength,
        effectiveWidth: effectiveWidth,
        effectiveHeight: effectiveHeight
      },
      angles: { centerAngle: angle1 },
      error: null
    };
  };

  const { shelf1, shelf2, dimensions, angles, error } = calculateShelves();

  return (
    <View style={calculatorStyles.container}>
      <ActionBar 
        title="Калькулятор ящиков" 
        onBack={onBack}
      />
      <ScrollView  style={calculatorStyles.scrollView} contentContainerStyle={calculatorStyles.scrollContent}>
        <Text style={calculatorStyles.title}>Расчет запила ЛДСП</Text>
        <Text style={calculatorStyles.subtitle}>Крестообразные полки</Text>
        
        <View style={calculatorStyles.inputGroup}>
          <Text style={calculatorStyles.label}>Ширина прямоугольника (мм):</Text>
          <TextInput
            style={calculatorStyles.input}
            keyboardType="numeric"
            value={width}
            onChangeText={setWidth}
            placeholder="1800"
          />
          
          <Text style={calculatorStyles.label}>Высота прямоугольника (мм):</Text>
          <TextInput
            style={calculatorStyles.input}
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
            placeholder="700"
          />
        </View>
        
        {error ? (
          <View style={calculatorStyles.errorContainer}>
            <Text style={calculatorStyles.error}>
              {width === '' || height === '' ? 'Введите размеры' : error}
            </Text>
          </View>
        ) : (
          <View style={calculatorStyles.resultsContainer}>
            <Text style={calculatorStyles.resultTitle}>Детали для изготовления:</Text>
            
            {/* Полка №1 */} 
            <View style={calculatorStyles.partCard}>
              <Text style={calculatorStyles.partTitle}>📏 Полка №1 (цельная диагональ)</Text>
              <Text style={calculatorStyles.partDetail}>Длина по внешним размерам: <Text style={calculatorStyles.highlight}>{shelf1?.length?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.partDetail}>Реальная длина: <Text style={calculatorStyles.highlight}>{shelf1?.effectiveLength?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.partDetail}>Углы торцов: <Text style={calculatorStyles.highlight}>90°</Text></Text>
              <Text style={calculatorStyles.partNote}>💡 Полка вставляется от угла к углу, торцы прямые 90°</Text>
            </View>

            {/* Полка 2 часть 1 */}
            <View style={calculatorStyles.partCard}>
              <Text style={calculatorStyles.partTitle}>📏 Полка №2 - Часть 1</Text>
              <Text style={calculatorStyles.partDetail}>Длина: <Text style={calculatorStyles.highlight}>{shelf2?.part1?.length?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.partDetail}>Торец у стенки: <Text style={calculatorStyles.highlight}>{shelf2?.part1?.wallAngle}°</Text> (прямой рез)</Text>
              <Text style={calculatorStyles.partDetail}>Угол запила в центре: <Text style={calculatorStyles.highlight}>{shelf2?.part1?.centerAngle?.toFixed(1)}°</Text></Text>
              <Text style={calculatorStyles.partNote}>💡 От угла прямоугольника до центра</Text>
            </View>

            {/* Полка 2 часть 2 - ДОБАВЛЕНО */}
            <View style={calculatorStyles.partCard}>
              <Text style={calculatorStyles.partTitle}>📏 Полка №2 - Часть 2</Text>
              <Text style={calculatorStyles.partDetail}>Длина: <Text style={calculatorStyles.highlight}>{shelf2?.part2?.length?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.partDetail}>Торец у стенки: <Text style={calculatorStyles.highlight}>{shelf2?.part2?.wallAngle}°</Text> (прямой рез)</Text>
              <Text style={calculatorStyles.partDetail}>Угол запила в центре: <Text style={calculatorStyles.highlight}>{shelf2?.part2?.centerAngle?.toFixed(1)}°</Text></Text>
              <Text style={calculatorStyles.partNote}>💡 От центра до противоположного угла</Text>
            </View>

            {/* Технические характеристики */}
            <View style={calculatorStyles.techCard}>
              <Text style={calculatorStyles.techTitle}>🔧 Технические данные:</Text>
              <Text style={calculatorStyles.techDetail}>Толщина ЛДСП: <Text style={calculatorStyles.highlight}>{LDSP_THICKNESS} мм</Text></Text>
              <Text style={calculatorStyles.techDetail}>Эффективная ширина: <Text style={calculatorStyles.highlight}>{dimensions?.effectiveWidth?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.techDetail}>Эффективная высота: <Text style={calculatorStyles.highlight}>{dimensions?.effectiveHeight?.toFixed(1)} мм</Text></Text>
              <Text style={calculatorStyles.techDetail}>Угол запила: <Text style={calculatorStyles.highlight}>{angles?.centerAngle?.toFixed(1)}°</Text></Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default CrossShelfCalculator;