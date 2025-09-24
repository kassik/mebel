import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, Switch, TouchableOpacity, BackHandler, StatusBar, Dimensions } from 'react-native';
import Svg, { Rect, Line, Text as SvgText } from 'react-native-svg';
import { calculatorStyles } from '../styles/GlobalStyles';
import ActionBar from '../components/ActionBar';

const ShelfDividerCalculator = ({ onBack }) => {
  const [height, setHeight] = useState('1200');
  const [shelfCount, setShelfCount] = useState('5');
  const [hasPlinth, setHasPlinth] = useState(false);
  const [plinthHeight, setPlinthHeight] = useState('100');
  const [ldspThickness, setLdspThickness] = useState('16');
  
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

  const { width: screenWidth } = Dimensions.get('window');
  const cabinetWidth = Math.min(screenWidth - 40, 300);

  const calculateShelves = () => {
    const h = parseFloat(height);
    const count = parseFloat(shelfCount);
    const thickness = parseFloat(ldspThickness);
    const plinth = hasPlinth ? parseFloat(plinthHeight) : 0;

    if (!h || !count || h <= 0 || count <= 0 || thickness <= 0) {
      return { error: 'Введите корректные значения' };
    }

    const totalShelfThickness = count * thickness;
    const availableHeightForGaps = h - plinth - totalShelfThickness;
    const gapCount = count - 1;
    const pureGapBetweenShelves = availableHeightForGaps / gapCount;

    const shelfPositions = [];
    const distances = [];
    
    let currentPurePosition = 0;
    let currentPositionWithThickness = plinth;

    if (hasPlinth) {
      shelfPositions.push({
        name: 'Цоколь',
        purePosition: 0,
        thickness: 0,
        totalPosition: 0,
        height: plinth,
        type: 'plinth'
      });
      currentPurePosition = plinth;
    }

    for (let i = 0; i < count; i++) {
      const shelfType = i === 0 ? 'Дно' : i === count - 1 ? 'Крышка' : `Полка ${i}`;
      
      shelfPositions.push({
        name: shelfType,
        purePosition: currentPurePosition,
        thickness: thickness,
        totalPosition: currentPositionWithThickness,
        type: i === 0 ? 'bottom' : i === count - 1 ? 'top' : 'shelf'
      });
      
      if (i < count - 1) {
        if (i === 0 && hasPlinth) {
          distances.push({
            from: 'Цоколь',
            to: 'Дно',
            pureGap: pureGapBetweenShelves,
            thickness: thickness,
            totalDistance: pureGapBetweenShelves + thickness
          });
        } else {
          const fromName = i === 0 ? 'Низ' : (i === 1 && hasPlinth ? 'Дно' : `Полка ${i}`);
          const toName = i === 0 ? 'Дно' : `Полка ${i + 1}`;
          
          distances.push({
            from: fromName,
            to: toName,
            pureGap: pureGapBetweenShelves,
            thickness: thickness,
            totalDistance: pureGapBetweenShelves + thickness
          });
        }
        
        currentPurePosition += pureGapBetweenShelves;
        currentPositionWithThickness += pureGapBetweenShelves + thickness;
      }
    }

    if (hasPlinth) {
      distances.unshift({
        from: 'Низ',
        to: 'Цоколь',
        pureGap: plinth,
        thickness: 0,
        totalDistance: plinth,
        isPlinth: true
      });
    }

    return {
      totalHeight: h,
      shelfCount: count,
      ldspThickness: thickness,
      hasPlinth: hasPlinth,
      plinthHeight: plinth,
      pureGapBetweenShelves: pureGapBetweenShelves,
      shelfPositions: shelfPositions,
      distances: distances,
      error: null
    };
  };

  const { totalHeight, shelfCount: count, ldspThickness: thickness, 
          hasPlinth: hasPlinthResult, plinthHeight: plinth, 
          pureGapBetweenShelves, shelfPositions, distances, error } = calculateShelves();

  const formatNumber = (num) => {
    return Number.isInteger(num) ? num.toString() : num.toFixed(1);
  };

  // Функция для рендеринга визуализации шкафа
  const renderCabinetVisualization = () => {
    const cabinetHeight = 200; // Фиксированная высота для визуализации
    const scaleFactor = cabinetHeight / totalHeight;
    const shelfThicknessVisual = Math.max(2, thickness * scaleFactor);
    
    return (
      <View style={calculatorStyles.visualizationContainer}>
        <Text style={calculatorStyles.visualizationTitle}>📐 Визуализация шкафа</Text>
        <Svg width={cabinetWidth} height={cabinetHeight + 40} style={calculatorStyles.cabinetSvg}>
          {/* Боковые линии (пунктирные) - более толстые */}
          <Line
            x1={10}
            y1={20}
            x2={10}
            y2={20 + cabinetHeight}
            stroke="#34495e"
            strokeWidth="3"
            strokeDasharray="5,5"
          />
          <Line
            x1={cabinetWidth - 10}
            y1={20}
            x2={cabinetWidth - 10}
            y2={20 + cabinetHeight}
            stroke="#34495e"
            strokeWidth="3"
            strokeDasharray="5,5"
          />
          
          {/* Верхняя и нижняя линии */}
          <Line
            x1={10}
            y1={20}
            x2={cabinetWidth - 10}
            y2={20}
            stroke="#34495e"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          <Line
            x1={10}
            y1={20 + cabinetHeight}
            x2={cabinetWidth - 10}
            y2={20 + cabinetHeight}
            stroke="#34495e"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
          
          {/* Цоколь */}
          {hasPlinthResult && (
            <Rect
              x={15}
              y={20 + cabinetHeight - (plinth * scaleFactor)}
              width={cabinetWidth - 30}
              height={plinth * scaleFactor}
              fill="#95a5a6"
              stroke="#7f8c8d"
              strokeWidth="1"
            />
          )}
          
          {/* Полки */}
          {shelfPositions.map((shelf, index) => {
            if (shelf.type === 'plinth') return null;
            
            const yPosition = 20 + cabinetHeight - (shelf.totalPosition * scaleFactor);
            
            return (
              <Rect
                key={index}
                x={15}
                y={yPosition - shelfThicknessVisual}
                width={cabinetWidth - 30}
                height={shelfThicknessVisual}
                fill={shelf.type === 'bottom' ? '#3498db' : 
                      shelf.type === 'top' ? '#e74c3c' : '#2ecc71'}
                stroke={shelf.type === 'bottom' ? '#2980b9' : 
                        shelf.type === 'top' ? '#c0392b' : '#27ae60'}
                strokeWidth="1"
              />
            );
          })}
          
          {/* Подписи по центру каждой полки */}
          {shelfPositions.map((shelf, index) => {
            if (shelf.type === 'plinth') {
              const yPosition = 23 + cabinetHeight - (plinth * scaleFactor / 2);
              return (
                <SvgText
                  key={index}
                  x={cabinetWidth / 2}
                  y={yPosition}
                  fill="#fff"
                  fontSize="10"
                  textAnchor="middle"
                  fontWeight="bold"
                >
                  Цоколь
                </SvgText>
              );
            }
            
            const yPosition = 15 + cabinetHeight - (shelf.totalPosition * scaleFactor) - (shelfThicknessVisual / 2);
            return (
              <SvgText
                key={index}
                x={cabinetWidth / 2}
                y={yPosition}
                fill="#2c3e50"
                fontSize="10"
                textAnchor="middle"
                fontWeight="bold"
              >
                {shelf.name}
              </SvgText>
            );
          })}
          
          {/* Высота шкафа */}
          <Line
            x1={cabinetWidth - 10}  // Одинаковый X для вертикали
            y1={15}                 // Начало выше
            x2={cabinetWidth - 10}  // Одинаковый X для вертикали  
            y2={25}                 // Конец ниже
            stroke="#34495e"
            strokeWidth="1"
          />
          <Line
            x1={cabinetWidth - 15}
            y1={20 + cabinetHeight}
            x2={cabinetWidth - 5}
            y2={20 + cabinetHeight}
            stroke="#34495e"
            strokeWidth="1"
          />
          <Line
            x1={cabinetWidth - 10}
            y1={20}
            x2={cabinetWidth - 10}
            y2={20 + cabinetHeight}
            stroke="#34495e"
            strokeWidth="1"
          />
          <SvgText
            x={cabinetWidth - 10}
            y={30 + cabinetHeight / 2}
            fill="#34495e"
            fontSize="10"
            textAnchor="middle"
            fontWeight="bold"
            transform={`rotate(-90, ${cabinetWidth - 10}, ${20 + cabinetHeight / 2})`}
          >
            {totalHeight}мм
          </SvgText>
        </Svg>
        
        <View style={calculatorStyles.legend}>
          <View style={calculatorStyles.legendItem}>
            <View style={[calculatorStyles.legendColor, { backgroundColor: '#3498db' }]} />
            <Text style={calculatorStyles.legendText}>Дно</Text>
          </View>
          <View style={calculatorStyles.legendItem}>
            <View style={[calculatorStyles.legendColor, { backgroundColor: '#2ecc71' }]} />
            <Text style={calculatorStyles.legendText}>Полки</Text>
          </View>
          <View style={calculatorStyles.legendItem}>
            <View style={[calculatorStyles.legendColor, { backgroundColor: '#e74c3c' }]} />
            <Text style={calculatorStyles.legendText}>Крышка</Text>
          </View>
          {hasPlinthResult && (
            <View style={calculatorStyles.legendItem}>
              <View style={[calculatorStyles.legendColor, { backgroundColor: '#95a5a6' }]} />
              <Text style={calculatorStyles.legendText}>Цоколь</Text>
            </View>
          )}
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
      <ScrollView  style={calculatorStyles.scrollView}
        contentContainerStyle={calculatorStyles.scrollContent}>
        <Text style={calculatorStyles.title}>Калькулятор разделения полок</Text>
        <Text style={calculatorStyles.subtitle}>Расчет равномерного распределения полок</Text>
        
        
        <View style={calculatorStyles.inputGroup}>
          <Text style={calculatorStyles.label}>Высота шкафа (мм):</Text>
          <TextInput
            style={calculatorStyles.input}
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
            placeholder="1200"
          />
          
          <Text style={calculatorStyles.label}>Количество полок:</Text>
          <TextInput
            style={calculatorStyles.input}
            keyboardType="numeric"
            value={shelfCount}
            onChangeText={setShelfCount}
            placeholder="5"
          />
          
          <Text style={calculatorStyles.label}>Толщина ЛДСП (мм):</Text>
          <TextInput
            style={calculatorStyles.input}
            keyboardType="numeric"
            value={ldspThickness}
            onChangeText={setLdspThickness}
            placeholder="16"
          />
          
          <View style={calculatorStyles.switchContainer}>
            <Text style={calculatorStyles.label}>Цоколь:</Text>
            <Switch
              value={hasPlinth}
              onValueChange={setHasPlinth}
              trackColor={{ false: '#ddd', true: '#27ae60' }}
              thumbColor={hasPlinth ? '#fff' : '#f4f3f4'}
            />
          </View>
          
          {hasPlinth && (
            <>
              <Text style={calculatorStyles.label}>Высота цоколя (мм):</Text>
              <TextInput
                style={calculatorStyles.input}
                keyboardType="numeric"
                value={plinthHeight}
                onChangeText={setPlinthHeight}
                placeholder="100"
              />
            </>
          )}
        </View>
        {/* Визуализация шкафа */}
        {!error && renderCabinetVisualization()}
        {error ? (
          <View style={calculatorStyles.errorContainer}>
            <Text style={calculatorStyles.error}>
              {error}
            </Text>
          </View>
        ) : (
          
          <View style={calculatorStyles.resultsContainer}>
              <Text style={calculatorStyles.resultTitle}>Результаты расчета:</Text>
              
              <View style={calculatorStyles.blueCard}>
              <Text style={calculatorStyles.blueTitle}>📊 Общие данные:</Text>
              <Text style={calculatorStyles.blueDetail}>Общая высота: <Text style={calculatorStyles.blueHighlight}>{totalHeight} мм</Text></Text>
              <Text style={calculatorStyles.blueDetail}>Количество полок: <Text style={calculatorStyles.blueHighlight}>{count} шт.</Text></Text>
              <Text style={calculatorStyles.blueDetail}>Толщина ЛДСП: <Text style={calculatorStyles.blueHighlight}>{thickness} мм</Text></Text>
              <Text style={calculatorStyles.blueDetail}>Цоколь: <Text style={calculatorStyles.blueHighlight}>{hasPlinthResult ? 'Да' : 'Нет'}</Text></Text>
              {hasPlinthResult && (
                  <Text style={calculatorStyles.blueDetail}>Высота цоколя: <Text style={calculatorStyles.blueHighlight}>{plinth} мм</Text></Text>
              )}
              <Text style={calculatorStyles.blueDetail}>Чистый зазор между полками: <Text style={calculatorStyles.blueHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text></Text>
              </View>

              <View style={{ marginTop: 16 }} />

              <View style={calculatorStyles.greenCard}>
              <Text style={calculatorStyles.greenTitle}>📏 Расстояния для разметки:</Text>
              {distances.map((distance, index) => (
                  <Text key={index} style={calculatorStyles.greenDetail}>
                  {distance.from} → {distance.to}: 
                  {distance.isPlinth ? (
                    <Text style={calculatorStyles.greenHighlight}> {formatNumber(distance.totalDistance)} мм</Text>
                  ) : (
                    <>
                      <Text style={calculatorStyles.greenHighlight}> {formatNumber(distance.pureGap)} мм</Text>
                      <Text style={calculatorStyles.greenSmallText}> + ЛДСП {distance.thickness}мм</Text>
                      <Text style={calculatorStyles.greenDetail}> = </Text>
                      <Text style={calculatorStyles.greenHighlight}> {formatNumber(distance.totalDistance)} мм</Text>
                    </>
                  )}
                  </Text>
              ))}
              </View>

              <View style={{ marginTop: 16 }} />

              <View style={calculatorStyles.orangeCard}>
              <Text style={calculatorStyles.orangeTitle}>📐 Позиции полок (от низа):</Text>
              {shelfPositions.map((shelf, index) => (
                  <View key={index} style={calculatorStyles.shelfItem}>
                    {shelf.type === 'plinth' ? (
                      <Text style={calculatorStyles.orangeDetail}>
                        <Text style={calculatorStyles.orangeDetail}>{shelf.name}: </Text>
                        <Text style={calculatorStyles.orangeHighlight}>0 - {shelf.height} мм</Text>
                      </Text>
                    ) : (
                      <Text style={calculatorStyles.orangeDetail}>
                        <Text style={calculatorStyles.orangeDetail}>{shelf.name}: </Text>
                        <Text style={calculatorStyles.orangeHighlight}>{formatNumber(shelf.purePosition)} мм</Text> 
                        <Text style={calculatorStyles.orangeSmallText}> + {shelf.thickness}мм </Text>
                        <Text style={calculatorStyles.orangeDetail}> = </Text>
                        <Text style={calculatorStyles.orangeHighlight}>{formatNumber(shelf.totalPosition)} мм</Text>
                      </Text>
                    )}
                  </View>
              ))}
              </View>

              <View style={{ marginTop: 16 }} />

              <View style={calculatorStyles.purpleCard}>
              <Text style={calculatorStyles.purpleTitle}>💡 Инструкция по разметке:</Text>
              {hasPlinthResult ? (
                <>
                  <Text style={calculatorStyles.purpleDetail}>1. От низа до цоколя: <Text style={calculatorStyles.purpleHighlight}>{plinth} мм</Text> (установите цоколь)</Text>
                  <Text style={calculatorStyles.purpleDetail}>2. От цоколя до дна: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text> + дно {thickness}мм</Text>
                  <Text style={calculatorStyles.purpleDetail}>3. От дна до следующей полки: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text> + полка {thickness}мм</Text>
                  <Text style={calculatorStyles.purpleDetail}>4. Все последующие расстояния: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text></Text>
                </>
              ) : (
                <>
                  <Text style={calculatorStyles.purpleDetail}>1. От низа до дна: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text> + дно {thickness}мм</Text>
                  <Text style={calculatorStyles.purpleDetail}>2. От дна до следующей полки: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text> + полка {thickness}мм</Text>
                  <Text style={calculatorStyles.purpleDetail}>3. Все последующие расстояния: <Text style={calculatorStyles.purpleHighlight}>{formatNumber(pureGapBetweenShelves)} мм</Text></Text>
                </>
              )}
              
              <View style={{ marginTop: 8 }} />
              
              <Text style={calculatorStyles.redImportantNote}>
                ⚠️ ВАЖНО: После каждой отметки добавляйте полку толщиной {thickness} мм
              </Text>
              </View>
          </View>
          )}
      </ScrollView>
    </View>
  );
};

export default ShelfDividerCalculator;