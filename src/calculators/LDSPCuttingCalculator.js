import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, PanResponder, BackHandler, StatusBar, Dimensions, Alert, Platform } from 'react-native';
import Svg, { Rect, G, Text as SvgText, Defs, Pattern, Path } from 'react-native-svg';
import ActionBar from '../components/ActionBar';
import { LDSPCuttingStyles } from '../styles/LDSPCuttingStyles';

// Убираем проблемные импорты и создаем заглушки
const FileSystem = {
  documentDirectory: 'file:///documents/',
  writeAsStringAsync: async (uri, data) => {
    console.log('FileSystem mock: writing to', uri);
    return Promise.resolve();
  },
  EncodingType: {
    UTF8: 'utf8'
  }
};

const Sharing = {
  isAvailableAsync: async () => false,
  shareAsync: async (uri) => {
    console.log('Sharing mock: sharing', uri);
    Alert.alert('Экспорт', `Файл готов: ${uri}\n\nВ реальном приложении файл будет доступен для скачивания.`);
    return Promise.resolve();
  }
};

// Инициализируем глобальное хранилище для истории раскроя
if (!global.cuttingHistory) {
  global.cuttingHistory = [];
}

// Функция получения цвета
const getColor = (index) => {
  const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
  return colors[index % colors.length];
};

// В компоненте EdgeSelection - исправляем все кнопки
const EdgeSelection = ({ detail, onEdgeChange, onOpenPopup }) => {
  const isSideEnabled = (side) => {
    return detail.edges[side].enabled;
  };

  const getActiveThickness = (side) => {
    return detail.edges[side].thickness;
  };

  const hasAnyEdge = Object.values(detail.edges).some(edge => edge.enabled);

  if (!hasAnyEdge && (!detail.width || !detail.height)) {
    return null;
  }

  // Функция для переключения кромки (вкл/выкл)
  const toggleEdge = (side) => {
    const newEdges = { ...detail.edges };
    const wasEnabled = newEdges[side].enabled;
    newEdges[side].enabled = !wasEnabled;
    
    if (newEdges[side].enabled && newEdges[side].thickness === '0') {
      newEdges[side].thickness = '0.4';
    }
    
    onEdgeChange('edges', newEdges);
    
    // Показываем попап ТОЛЬКО когда кромка ВКЛЮЧАЕТСЯ (становится синей)
    if (!wasEnabled && newEdges[side].enabled) {
      onOpenPopup(detail.name, side);
    }
  };

  // Функция для переключения всех кромок
  const toggleAllEdges = () => {
    const newEdges = { ...detail.edges };
    const allEnabled = Object.values(newEdges).every(edge => edge.enabled);
    
    Object.keys(newEdges).forEach(side => {
      newEdges[side].enabled = !allEnabled;
      if (!allEnabled && newEdges[side].thickness === '0') {
        newEdges[side].thickness = '0.4';
      }
    });
    
    onEdgeChange('edges', newEdges);
    
    // Показываем попап ТОЛЬКО когда кромки ВКЛЮЧАЮТСЯ (становятся синими)
    if (!allEnabled) {
      onOpenPopup(detail.name, 'all');
    }
  };

  return (
    <View style={LDSPCuttingStyles.edgeSelection}>
      <Text style={LDSPCuttingStyles.edgeTitle}>Кромка для {detail.name}:</Text>
      
      <View style={LDSPCuttingStyles.joystickContainer}>
        {/* Верхняя кнопка */}
        <TouchableOpacity
          style={[
            LDSPCuttingStyles.joystickButton,
            LDSPCuttingStyles.joystickTop,
            isSideEnabled('top') && LDSPCuttingStyles.joystickButtonSelected
          ]}
          onPress={() => toggleEdge('top')}
        >
          <Text style={[
            LDSPCuttingStyles.joystickButtonText,
            isSideEnabled('top') && LDSPCuttingStyles.joystickButtonTextSelected
          ]}>
            Верх
          </Text>
          {isSideEnabled('top') && (
            <Text style={LDSPCuttingStyles.joystickThicknessText}>
              {getActiveThickness('top')}мм
            </Text>
          )}
        </TouchableOpacity>
        
        <View style={LDSPCuttingStyles.joystickMiddleRow}>
          {/* Левая кнопка */}
          <TouchableOpacity
            style={[
              LDSPCuttingStyles.joystickButton,
              LDSPCuttingStyles.joystickLeft,
              isSideEnabled('left') && LDSPCuttingStyles.joystickButtonSelected
            ]}
            onPress={() => toggleEdge('left')}
          >
            <Text style={[
              LDSPCuttingStyles.joystickButtonText,
              isSideEnabled('left') && LDSPCuttingStyles.joystickButtonTextSelected
            ]}>
              Лево
            </Text>
            {isSideEnabled('left') && (
              <Text style={LDSPCuttingStyles.joystickThicknessText}>
                {getActiveThickness('left')}мм
              </Text>
            )}
          </TouchableOpacity>
          
          {/* Центр (все стороны) */}
          <TouchableOpacity
            style={[
              LDSPCuttingStyles.joystickButton,
              LDSPCuttingStyles.joystickCenter
            ]}
            onPress={() => toggleAllEdges()}
          >
            <Text style={LDSPCuttingStyles.joystickButtonText}>
              Все
            </Text>
          </TouchableOpacity>
          
          {/* Правая кнопка */}
          <TouchableOpacity
            style={[
              LDSPCuttingStyles.joystickButton,
              LDSPCuttingStyles.joystickRight,
              isSideEnabled('right') && LDSPCuttingStyles.joystickButtonSelected
            ]}
            onPress={() => toggleEdge('right')}
          >
            <Text style={[
              LDSPCuttingStyles.joystickButtonText,
              isSideEnabled('right') && LDSPCuttingStyles.joystickButtonTextSelected
            ]}>
              Право
            </Text>
            {isSideEnabled('right') && (
              <Text style={LDSPCuttingStyles.joystickThicknessText}>
                {getActiveThickness('right')}мм
              </Text>
            )}
          </TouchableOpacity>
        </View>
        
        {/* Нижняя кнопка */}
        <TouchableOpacity
          style={[
            LDSPCuttingStyles.joystickButton,
            LDSPCuttingStyles.joystickBottom,
            isSideEnabled('bottom') && LDSPCuttingStyles.joystickButtonSelected
          ]}
          onPress={() => toggleEdge('bottom')}
        >
          <Text style={[
            LDSPCuttingStyles.joystickButtonText,
            isSideEnabled('bottom') && LDSPCuttingStyles.joystickButtonTextSelected
          ]}>
            Низ
          </Text>
          {isSideEnabled('bottom') && (
            <Text style={LDSPCuttingStyles.joystickThicknessText}>
              {getActiveThickness('bottom')}мм
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Улучшенная функция расчета неиспользованного пространства
const calculateWasteAreas = (sheet, margin, bladeWidth) => {
  const wasteAreas = [];
  const usedAreas = [];
  
  // Собираем все использованные области (детали + отступы между ними)
  sheet.details.forEach(detail => {
    usedAreas.push({
      x: detail.x - bladeWidth/2,
      y: detail.y - bladeWidth/2,
      width: detail.width + bladeWidth,
      height: detail.height + bladeWidth
    });
  });
  
  // Простой алгоритм поиска свободных прямоугольных областей
  const sheetWidth = sheet.width;
  const sheetHeight = sheet.height;
  
  // Разбиваем лист на сетку для поиска свободных областей
  const gridSize = 50; // шаг сетки в мм
  const grid = [];
  
  // Заполняем сетку: true - занято, false - свободно
  for (let x = margin; x <= sheetWidth - margin; x += gridSize) {
    for (let y = margin; y <= sheetHeight - margin; y += gridSize) {
      const cellX = x;
      const cellY = y;
      const cellWidth = Math.min(gridSize, sheetWidth - margin - x);
      const cellHeight = Math.min(gridSize, sheetHeight - margin - y);
      
      let isOccupied = false;
      
      // Проверяем, пересекается ли ячейка с какой-либо деталью
      for (const usedArea of usedAreas) {
        if (cellX < usedArea.x + usedArea.width &&
            cellX + cellWidth > usedArea.x &&
            cellY < usedArea.y + usedArea.height &&
            cellY + cellHeight > usedArea.y) {
          isOccupied = true;
          break;
        } 
      }
      
      if (!isOccupied && cellWidth > 10 && cellHeight > 10) {
        wasteAreas.push({
          x: cellX,
          y: cellY,
          width: cellWidth,
          height: cellHeight,
          area: cellWidth * cellHeight
        });
      }
    }
  }
  
  // Объединяем соседние области для лучшей визуализации
  const mergedAreas = [];
  wasteAreas.forEach(area => {
    const similarArea = mergedAreas.find(a => 
      Math.abs(a.x - area.x) < gridSize * 2 && 
      Math.abs(a.y - area.y) < gridSize * 2 &&
      Math.abs(a.width - area.width) < gridSize &&
      Math.abs(a.height - area.height) < gridSize
    );
    
    if (similarArea) {
      // Расширяем существующую область
      similarArea.x = Math.min(similarArea.x, area.x);
      similarArea.y = Math.min(similarArea.y, area.y);
      similarArea.width = Math.max(similarArea.x + similarArea.width, area.x + area.width) - similarArea.x;
      similarArea.height = Math.max(similarArea.y + similarArea.height, area.y + area.height) - similarArea.y;
      similarArea.area = similarArea.width * similarArea.height;
    } else {
      mergedAreas.push({...area});
    }
  });
  
  return mergedAreas.filter(area => area.area > 1000); // Показываем только области больше 1000 мм²
};

const EdgePopup = ({ isVisible, onClose, side, currentThickness, onThicknessChange }) => {
  const edgeOptions = [
    { value: '0', label: 'Выключить' },
    { value: '0.4', label: '0.4мм' },
    { value: '1', label: '1мм' },
    { value: '2', label: '2мм' }
  ];

  if (!isVisible) return null;

  const sideLabels = {
    top: 'Верхняя',
    bottom: 'Нижняя', 
    left: 'Левая',
    right: 'Правая',
    all: 'Все стороны'
  };

  const handleThicknessChange = (thickness) => {
    onThicknessChange(thickness);
    // Не закрываем попап автоматически после выбора
  };

  return (
    <View style={LDSPCuttingStyles.popupOverlay}>
      <TouchableOpacity 
        style={LDSPCuttingStyles.popupOverlay}
        onPress={onClose}
        activeOpacity={1}
      >
        <View style={LDSPCuttingStyles.popupContent} onStartShouldSetResponder={() => true}>
          <Text style={LDSPCuttingStyles.popupTitle}>
            Толщина кромки для {sideLabels[side]} стороны
          </Text>
          
          <View style={LDSPCuttingStyles.popupOptions}>
            {edgeOptions.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  LDSPCuttingStyles.popupOption,
                  currentThickness === option.value && LDSPCuttingStyles.popupOptionSelected
                ]}
                onPress={() => handleThicknessChange(option.value)}
              >
                <Text style={[
                  LDSPCuttingStyles.popupOptionText,
                  currentThickness === option.value && LDSPCuttingStyles.popupOptionTextSelected
                ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <TouchableOpacity style={LDSPCuttingStyles.popupClose} onPress={onClose}>
            <Text style={LDSPCuttingStyles.popupCloseText}>Закрыть</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
};


// Компонент визуализации
const CuttingVisualization = ({ sheet, index, screenWidth, bladeWidth, margin }) => {
  const cardPadding = 30; // Отступы карточки
  const vizWidth = screenWidth - cardPadding * 2; // Ширина с учетом отступов
  const vizHeight = 280; // Фиксированная высота
  
  // Базовый масштаб для подгонки листа в область просмотра
  const baseScaleX = vizWidth / sheet.width;
  const baseScaleY = vizHeight / sheet.height;
  const baseScale = Math.min(baseScaleX, baseScaleY) * 0.85; // Уменьшаем немного для отступов
  
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const lastTouchDistance = useRef(null);
  const lastTap = useRef(0);

  // Минимальный и максимальный масштаб
  const minScale = 1;
  const maxScale = 2.5; // Уменьшил максимальный зум

  // Рассчитываем эффективность
  const usedArea = sheet.details.reduce((sum, detail) => sum + (detail.width * detail.height), 0);
  const sheetArea = sheet.width * sheet.height;
  const efficiency = ((usedArea / sheetArea) * 100).toFixed(1);

  // Фактический масштаб с учетом зумирования
  const actualScale = baseScale * scale;

  // Размеры листа в масштабе
  const sheetScaledWidth = sheet.width * actualScale;
  const sheetScaledHeight = sheet.height * actualScale;

  // Центрирование с учетом границ
  const baseCenterX = (vizWidth - sheetScaledWidth) / 2;
  const baseCenterY = (vizHeight - sheetScaledHeight) / 2;

  // Функция для ограничения смещения в пределах видимой области
  const getBoundedOffset = () => {
    if (scale <= 1) {
      return { x: 0, y: 0 }; // При масштабе 1x смещение запрещено
    }
    
    // Ограничиваем смещение так, чтобы лист не выходил за границы
    const maxOffsetX = Math.max(0, (sheetScaledWidth - vizWidth) / 2);
    const maxOffsetY = Math.max(0, (sheetScaledHeight - vizHeight) / 2);
    
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, offset.x)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, offset.y))
    };
  };

  const boundedOffset = getBoundedOffset();

  // Обработчики жестов
  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    
    onPanResponderMove: (evt, gestureState) => {
      // Зумирование двумя пальцами
      if (evt.nativeEvent.touches.length === 2) {
        const touch1 = evt.nativeEvent.touches[0];
        const touch2 = evt.nativeEvent.touches[1];
        
        const distance = Math.sqrt(
          Math.pow(touch2.pageX - touch1.pageX, 2) + 
          Math.pow(touch2.pageY - touch1.pageY, 2)
        );
        
        if (lastTouchDistance.current !== null) {
          const scaleFactor = distance / lastTouchDistance.current;
          const newScale = Math.max(minScale, Math.min(maxScale, scale * scaleFactor));
          
          // Сбрасываем смещение при изменении масштаба для центрирования
          if (newScale !== scale) {
            setOffset({ x: 0, y: 0 });
          }
          setScale(newScale);
        }
        
        lastTouchDistance.current = distance;
      } 
      // Панорамирование одним пальцем (только при увеличении)
      else if (evt.nativeEvent.touches.length === 1 && scale > 1) {
        setOffset({
          x: offset.x + gestureState.dx / scale,
          y: offset.y + gestureState.dy / scale
        });
      }
    },
    
    onPanResponderRelease: () => {
      lastTouchDistance.current = null;
    },
    
    onPanResponderTerminate: () => {
      lastTouchDistance.current = null;
    },
    
    onPanResponderGrant: () => {
      // Двойной тап для сброса
      const now = Date.now();
      if (now - lastTap.current < 300 && scale > 1) {
        setOffset({ x: 0, y: 0 });
        setScale(1);
      }
      lastTap.current = now;
    }
  });

  // Упрощенная функция расчета отходов
  const calculateSimpleWaste = () => {
    const used = sheet.details.reduce((sum, detail) => sum + (detail.width * detail.height), 0);
    const total = sheet.width * sheet.height;
    return total - used;
  };

  const wasteArea = calculateSimpleWaste();

  return (
    <View style={LDSPCuttingStyles.vizContainer}>
      <Text style={LDSPCuttingStyles.vizTitle}>
        Лист {index + 1} | Использовано: {efficiency}% | Отходы: {(wasteArea/1000000).toFixed(3)} м²
        {scale > 1 && ` | Масштаб: ${scale.toFixed(1)}x`}
      </Text>
      
      {/* Контейнер с фиксированными размерами */}
      <View 
        style={[LDSPCuttingStyles.vizSvgContainer, { width: vizWidth, height: vizHeight }]}
        {...panResponder.panHandlers}
      >
        <Svg width={vizWidth} height={vizHeight}>
          {/* Фон */}
          <Rect
            x={0}
            y={0}
            width={vizWidth}
            height={vizHeight}
            fill="#f8f9fa"
            stroke="#ddd"
            strokeWidth="1"
          />
          
          {/* Основной лист - центрированный с учетом смещения */}
          <Rect
            x={baseCenterX + boundedOffset.x}
            y={baseCenterY + boundedOffset.y}
            width={sheetScaledWidth}
            height={sheetScaledHeight}
            fill="#ffffff"
            stroke="#3498db"
            strokeWidth="2"
          />
          
          {/* Область с отступами */}
          <Rect
            x={baseCenterX + margin * actualScale + boundedOffset.x}
            y={baseCenterY + margin * actualScale + boundedOffset.y}
            width={(sheet.width - margin * 2) * actualScale}
            height={(sheet.height - margin * 2) * actualScale}
            fill="none"
            stroke="#27ae60"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
          
          {/* Детали */}
          {sheet.details.map((detail, i) => {
            const rectX = baseCenterX + detail.x * actualScale + boundedOffset.x;
            const rectY = baseCenterY + detail.y * actualScale + boundedOffset.y;
            const rectWidth = detail.width * actualScale;
            const rectHeight = detail.height * actualScale;
            
            // Проверяем, чтобы деталь не выходила за границы SVG
            if (rectX < 0 || rectY < 0 || 
                rectX + rectWidth > vizWidth || 
                rectY + rectHeight > vizHeight) {
              return null;
            }
            
            if (rectWidth < 2 || rectHeight < 2) return null;
            
            const centerXPos = rectX + rectWidth / 2;
            const centerYPos = rectY + rectHeight / 2;
            const showText = rectWidth > 15 && rectHeight > 15;

            return (
              <G key={i}>
                <Rect
                  x={rectX}
                  y={rectY}
                  width={rectWidth}
                  height={rectHeight}
                  fill={getColor(i)}
                  stroke="#2c3e50"
                  strokeWidth={Math.max(0.5, 1 / scale)}
                />
                
                {showText && (
                  <SvgText
                    x={centerXPos}
                    y={centerYPos}
                    fill="#ffffff"
                    fontSize={Math.max(8, 10 / scale)}
                    textAnchor="middle"
                    alignmentBaseline="middle"
                    fontWeight="bold"
                    stroke="#2c3e50"
                    strokeWidth={0.3}
                  >
                    {i + 1}
                  </SvgText>
                )}
              </G>
            );
          })}
        </Svg>
        
        {/* Подсказка жестов */}
        <Text style={LDSPCuttingStyles.gestureHint}>
          {scale > 1 
            ? '🔍 Два пальца - масштаб • Один палец - перемещение • Двойной тап - сброс' 
            : '🔍 Два пальца для увеличения'
          }
        </Text>
      </View>
    </View>
  );
};



// Функция расчета общей длины кромки
const calculateTotalEdgeLength = (detail) => {
  if (!detail.width || !detail.height || !detail.edges) return 0;
  
  const width = parseInt(detail.width);
  const height = parseInt(detail.height);
  
  let totalLength = 0;
  
  if (detail.edges.top?.enabled) totalLength += width;
  if (detail.edges.bottom?.enabled) totalLength += width;
  if (detail.edges.left?.enabled) totalLength += height;
  if (detail.edges.right?.enabled) totalLength += height;
  
  return totalLength;
};

const LDSPCuttingCalculator = ({ onBack }) => {
  const { width: screenWidth } = Dimensions.get('window');
  
  const [popupVisible, setPopupVisible] = useState(false);
  const [popupDetailName, setPopupDetailName] = useState('');
  const [popupSide, setPopupSide] = useState(null);
  const [popupDetailIndex, setPopupDetailIndex] = useState(null);

  // Все хуки должны вызываться в одинаковом порядке при каждом рендере
  const [sheetWidth, setSheetWidth] = useState('2800');
  const [sheetHeight, setSheetHeight] = useState('2070');
  const [sheetThickness, setSheetThickness] = useState('16');
  const [margin, setMargin] = useState('10');
  const [details, setDetails] = useState([{ 
    width: '', 
    height: '', 
    quantity: '1', 
    name: 'Деталь 1',
    edges: {
        top: { enabled: false, thickness: '0.4' },
        bottom: { enabled: false, thickness: '0.4' },
        left: { enabled: false, thickness: '0.4' },
        right: { enabled: false, thickness: '0.4' }
    }
  }]);
  const [cuttingHistory, setCuttingHistory] = useState([]);
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [results, setResults] = useState(null);
  const [sawBladeWidth, setSawBladeWidth] = useState('3');
  const [selectedSheet, setSelectedSheet] = useState(0);

  const openEdgePopup = useCallback((detailName, side, detailIndex) => {
  console.log('Opening popup:', { detailName, side, detailIndex });
  setPopupDetailName(detailName);
  setPopupSide(side);
  setPopupDetailIndex(detailIndex);
  setPopupVisible(true);
}, []);

const closeEdgePopup = useCallback(() => {
  console.log('Closing popup');
  setPopupVisible(false);
  setPopupDetailName('');
  setPopupSide(null);
  setPopupDetailIndex(null);
}, []);

const handleEdgeThicknessChange = useCallback((thickness) => {
  if (popupDetailIndex !== null) {
    setDetails(prevDetails => {
      const newDetails = [...prevDetails];
      const detail = newDetails[popupDetailIndex];
      
      if (popupSide === 'all') {
        // Применить ко всем сторонам
        const newEdges = { ...detail.edges };
        Object.keys(newEdges).forEach(side => {
          newEdges[side].thickness = thickness;
          newEdges[side].enabled = thickness !== '0';
        });
        newDetails[popupDetailIndex] = { ...detail, edges: newEdges };
      } else {
        // Применить к конкретной стороне
        const newEdges = { ...detail.edges };
        newEdges[popupSide].thickness = thickness;
        newEdges[popupSide].enabled = thickness !== '0';
        newDetails[popupDetailIndex] = { ...detail, edges: newEdges };
      }
      
      return newDetails;
    });
  }
  // Закрываем попап после выбора толщины
  closeEdgePopup();
}, [popupDetailIndex, popupSide, closeEdgePopup]);

  // Загрузка истории - должен быть первым useEffect
  useEffect(() => {
    loadHistory();
  }, []);

  // Сохранение истории
  useEffect(() => {
    saveHistory();
  }, [cuttingHistory]);

  // Обработка кнопки назад
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  // Используем useCallback для стабильных ссылок на функции
  const loadHistory = useCallback(() => {
    try {
      if (global.cuttingHistory && Array.isArray(global.cuttingHistory)) {
        setCuttingHistory(global.cuttingHistory);
      }
    } catch (error) {
      console.error('Ошибка загрузки истории:', error);
    }
  }, []);

  const saveHistory = useCallback(() => {
    try {
      global.cuttingHistory = cuttingHistory;
    } catch (error) {
      console.error('Ошибка сохранения истории:', error);
    }
  }, [cuttingHistory]);

  const clearHistory = useCallback(() => {
    setCuttingHistory([]);
    global.cuttingHistory = [];
  }, []);

  const addDetail = useCallback(() => {
    setDetails(prevDetails => [...prevDetails, { 
      width: '', 
      height: '', 
      quantity: '1', 
      name: `Деталь ${prevDetails.length + 1}`,
      edges: {
        top: { enabled: false, thickness: '0.4' },
        bottom: { enabled: false, thickness: '0.4' },
        left: { enabled: false, thickness: '0.4' },
        right: { enabled: false, thickness: '0.4' }
      }
    }]);
  }, []);

  const removeDetail = useCallback((index) => {
    if (details.length > 1) {
      setDetails(prevDetails => prevDetails.filter((_, i) => i !== index));
    }
  }, [details.length]);

  const updateDetail = useCallback((index, field, value) => {
    setDetails(prevDetails => {
      const newDetails = [...prevDetails];
      newDetails[index][field] = value;
      return newDetails;
    });
  }, []);

  const resetCalculator = useCallback(() => {
    setDetails([{ 
      width: '', 
      height: '', 
      quantity: '1', 
      name: 'Деталь 1',
      edges: {
        top: { enabled: false, thickness: '0.4' },
        bottom: { enabled: false, thickness: '0.4' },
        left: { enabled: false, thickness: '0.4' },
        right: { enabled: false, thickness: '0.4' }
      }
    }]);
    setResults(null);
    setSelectedSheet(0);
  }, []);

  const toggleHistory = useCallback(() => {
    setIsHistoryExpanded(prev => !prev);
  }, []);

  // Функция экспорта данных
  const exportData = useCallback(async () => {
    if (!results) {
      Alert.alert('Ошибка', 'Сначала выполните расчет раскроя');
      return;
    }

    try {
      let exportText = 'РАСКРОЙ ЛДСП - ОТЧЕТ\n\n';
      exportText += `Дата создания: ${new Date().toLocaleString()}\n`;
      exportText += `Размер листа: ${sheetWidth}x${sheetHeight}мм\n`;
      exportText += `Толщина ЛДСП: ${sheetThickness}мм\n`;
      exportText += `Отступ от края: ${margin}мм\n`;
      exportText += `Ширина пропила: ${sawBladeWidth}мм\n\n`;
      
      exportText += `Общее количество листов: ${results.totalSheets}\n`;
      exportText += `Эффективность раскроя: ${results.efficiency}%\n`;
      exportText += `Общее количество деталей: ${results.totalDetails}\n\n`;
      
      // Детали с кромками
      exportText += 'ДЕТАЛИ ДЛЯ РАСКРОЯ:\n';
      exportText += '===================\n';
      details.forEach((detail, index) => {
        if (detail.width && detail.height && detail.quantity) {
          exportText += `${index + 1}. ${detail.name}: ${detail.width}x${detail.height}мм - ${detail.quantity}шт.\n`;
          const edgeSides = [];
          if (detail.edges.top.enabled) edgeSides.push('верх');
          if (detail.edges.bottom.enabled) edgeSides.push('низ');
          if (detail.edges.left.enabled) edgeSides.push('лево');
          if (detail.edges.right.enabled) edgeSides.push('право');
          
          if (edgeSides.length > 0) {
            exportText += `   Кромка: ${edgeSides.join(', ')} (${calculateTotalEdgeLength(detail)}мм)\n`;
          }
        }
      });
      
      exportText += '\nРАСКРОЙ ПО ЛИСТАМ:\n';
      exportText += '==================\n';
      
      results.sheets.forEach((sheet, sheetIndex) => {
        const wasteAreas = calculateWasteAreas(sheet, parseInt(margin), parseInt(sawBladeWidth));
        const totalWasteArea = wasteAreas.reduce((sum, area) => sum + area.area, 0);
        
        exportText += `\nЛИСТ ${sheetIndex + 1}:\n`;
        exportText += `Размер: ${sheet.width}x${sheet.height}мм\n`;
        exportText += `Деталей: ${sheet.details.length}шт.\n`;
        exportText += `Отходы: ${(totalWasteArea/1000000).toFixed(2)} м²\n\n`;
        
        sheet.details.forEach((detail, detailIndex) => {
          exportText += `${detailIndex + 1}. ${detail.name} (${detail.width}x${detail.height}мм)\n`;
          exportText += `   Позиция: X=${detail.x}мм, Y=${detail.y}мм\n`;
          const originalDetail = details.find(d => d.name === detail.name);
          if (originalDetail) {
            const edgeSides = [];
            if (originalDetail.edges.top.enabled) edgeSides.push('верх');
            if (originalDetail.edges.bottom.enabled) edgeSides.push('низ');
            if (originalDetail.edges.left.enabled) edgeSides.push('лево');
            if (originalDetail.edges.right.enabled) edgeSides.push('право');
            
            if (edgeSides.length > 0) {
              exportText += `   Кромка: ${edgeSides.join(', ')}\n`;
            }
          }
          exportText += '\n';
        });
      });

      // Для веб-версии или мока
      if (Platform.OS === 'web') {
        // Создаем blob и скачиваем
        const blob = new Blob([exportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `раскрой_лдсп_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        Alert.alert('Успех', 'Файл успешно скачан');
      } else {
        // Мок для мобильного приложения
        const fileUri = FileSystem.documentDirectory + `раскрой_лдсп_${Date.now()}.txt`;
        await FileSystem.writeAsStringAsync(fileUri, exportText);
        
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(fileUri);
        } else {
          Alert.alert('Экспорт завершен', 
            'Данные готовы для экспорта. В реальном приложении файл будет доступен для скачивания.\n\n' +
            'Содержимое:\n' + exportText.substring(0, 500) + '...');
        }
      }
    } catch (error) {
      console.error('Ошибка экспорта:', error);
      Alert.alert('Ошибка', 'Не удалось экспортировать данные: ' + error.message);
    }
  }, [results, details, sheetWidth, sheetHeight, sheetThickness, margin, sawBladeWidth]);

  // Вспомогательная функция для получения текстового описания сторон кромки
  const getEdgeSidesLabel = (detail) => {
    if (!detail.edges) return 'Нет';
    
    const sides = [];
    if (detail.edges.top?.enabled) sides.push('Верх');
    if (detail.edges.bottom?.enabled) sides.push('Низ');
    if (detail.edges.left?.enabled) sides.push('Лево');
    if (detail.edges.right?.enabled) sides.push('Право');
    
    return sides.length > 0 ? sides.join(', ') : 'Нет';
  };

  // Функция для получения длин кромок в текстовом формате
  const getEdgeLengthsText = (detail) => {
    if (!detail.width || !detail.height || !detail.edges) return '';
    
    const width = parseInt(detail.width);
    const height = parseInt(detail.height);
    
    let lengths = [];
    
    if (detail.edges.top?.enabled) lengths.push(`верх: ${width}мм`);
    if (detail.edges.bottom?.enabled) lengths.push(`низ: ${width}мм`);
    if (detail.edges.left?.enabled) lengths.push(`лево: ${height}мм`);
    if (detail.edges.right?.enabled) lengths.push(`право: ${height}мм`);
    
    return lengths.join(', ');
  };

  // Стандартные размеры листов
  const standardSizes = [
    { width: 2800, height: 2070, label: '2800×2070мм' },
    { width: 2750, height: 1830, label: '2750×1830мм' },
    { width: 2440, height: 1830, label: '2440×1830мм' },
    { width: 3500, height: 1750, label: '3500×1750мм' }
  ];

  const applyStandardSize = useCallback((width, height) => {
    setSheetWidth(width.toString());
    setSheetHeight(height.toString());
  }, []);

  // Улучшенный алгоритм раскроя с отступами от края листа
  const calculateOptimalCutting = useCallback((sheetWidth, sheetHeight, details, bladeWidth, margin) => {
    const usableWidth = sheetWidth - margin * 2; // Отступ от края цельного листа
    const usableHeight = sheetHeight - margin * 2; // Отступ от края цельного листа

    let allDetails = [];
    details.forEach(detail => {
      const quantity = parseInt(detail.quantity);
      for (let i = 0; i < quantity; i++) {
        allDetails.push({
          width: parseInt(detail.width),
          height: parseInt(detail.height),
          name: detail.name || `Деталь ${i+1}`,
          id: `${detail.name || 'detail'}-${i}`,
          edges: detail.edges
        });
      }
    });

    allDetails.sort((a, b) => (b.width * b.height) - (a.width * a.height));

    let sheets = [];
    let currentSheet = {
      width: sheetWidth,
      height: sheetHeight,
      usableWidth: usableWidth,
      usableHeight: usableHeight,
      usedArea: 0,
      details: [],
      currentX: margin, // Начинаем с отступа от края
      currentY: margin, // Начинаем с отступа от края
      currentRowHeight: 0
    };

    const canPlaceInCurrentPosition = (sheet, detail) => {
      return (sheet.currentX + detail.width <= sheet.width - margin) &&
             (sheet.currentY + detail.height <= sheet.height - margin);
    };

    const placeDetail = (sheet, detail, rotated) => {
      const width = rotated ? detail.height : detail.width;
      const height = rotated ? detail.width : detail.height;

      const placedDetail = {
        ...detail,
        x: sheet.currentX,
        y: sheet.currentY,
        width: width,
        height: height,
        rotated: rotated
      };

      sheet.details.push(placedDetail);
      sheet.usedArea += width * height;

      // Обновляем позицию для следующей детали
      sheet.currentX += width + bladeWidth;
      sheet.currentRowHeight = Math.max(sheet.currentRowHeight, height);

      // Если не помещается в текущей строке, переходим на новую строку с отступом от края
      if (sheet.currentX + width > sheet.width - margin) {
        sheet.currentX = margin; // Возвращаемся к отступу от левого края
        sheet.currentY += sheet.currentRowHeight + bladeWidth;
        sheet.currentRowHeight = 0;
      }
    };

    for (let detail of allDetails) {
      let placed = false;

      // Пробуем разместить без поворота
      if (detail.width <= currentSheet.usableWidth && detail.height <= currentSheet.usableHeight) {
        if (canPlaceInCurrentPosition(currentSheet, { ...detail, width: detail.width, height: detail.height })) {
          placeDetail(currentSheet, detail, false);
          placed = true;
        }
      }

      // Пробуем разместить с поворотом
      if (!placed && detail.height <= currentSheet.usableWidth && detail.width <= currentSheet.usableHeight) {
        if (canPlaceInCurrentPosition(currentSheet, { ...detail, width: detail.height, height: detail.width })) {
          placeDetail(currentSheet, detail, true);
          placed = true;
        }
      }

      if (!placed) {
        // Начинаем новый лист
        sheets.push({ ...currentSheet });
        currentSheet = {
          width: sheetWidth,
          height: sheetHeight,
          usableWidth: usableWidth,
          usableHeight: usableHeight,
          usedArea: 0,
          details: [],
          currentX: margin, // Отступ от края для нового листа
          currentY: margin, // Отступ от края для нового листа
          currentRowHeight: 0
        };
        
        // Пытаемся разместить на новом листе
        if (detail.width <= currentSheet.usableWidth && detail.height <= currentSheet.usableHeight) {
          placeDetail(currentSheet, detail, false);
        } else if (detail.height <= currentSheet.usableWidth && detail.width <= currentSheet.usableHeight) {
          placeDetail(currentSheet, detail, true);
        }
      }
    }

    if (currentSheet.details.length > 0) {
      sheets.push(currentSheet);
    }

    const totalSheetArea = sheetWidth * sheetHeight;
    const totalUsedArea = sheets.reduce((sum, sheet) => sum + sheet.usedArea, 0);
    const efficiency = Math.round((totalUsedArea / (totalSheetArea * sheets.length)) * 100);

    return {
      sheets: sheets,
      totalSheets: sheets.length,
      efficiency: efficiency,
      totalDetails: allDetails.length,
      materialUsage: Math.round(totalUsedArea / 1000000)
    };
  }, []);

  const calculateCutting = useCallback(() => {
    if (!sheetWidth || !sheetHeight) {
      alert('Укажите размеры листа ЛДСП');
      return;
    }

    const sheetW = parseInt(sheetWidth);
    const sheetH = parseInt(sheetHeight);
    const bladeWidth = parseInt(sawBladeWidth);
    const sheetMargin = parseInt(margin);

    if (sheetW <= 0 || sheetH <= 0 || bladeWidth < 0 || sheetMargin < 0) {
      alert('Все параметры должны быть положительными числами');
      return;
    }

    const validDetails = details.filter(detail => 
      detail.width && detail.height && detail.quantity && 
      parseInt(detail.width) > 0 && parseInt(detail.height) > 0 && parseInt(detail.quantity) > 0
    );

    if (validDetails.length === 0) {
      alert('Добавьте хотя бы одну деталь с корректными размерами');
      return;
    }

    const cuttingPlan = calculateOptimalCutting(sheetW, sheetH, validDetails, bladeWidth, sheetMargin);
    setResults(cuttingPlan);
    setSelectedSheet(0);

    const historyEntry = {
      timestamp: new Date().toLocaleString(),
      sheetSize: `${sheetW}x${sheetH}мм`,
      thickness: sheetThickness,
      margin: sheetMargin,
      details: validDetails,
      results: cuttingPlan
    };

    setCuttingHistory(prev => [historyEntry, ...prev.slice(0, 9)]);
  }, [sheetWidth, sheetHeight, sawBladeWidth, margin, details, sheetThickness, calculateOptimalCutting]);

  // Рендер компонента
  return (
    <View style={LDSPCuttingStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3498db" />
      <ActionBar title="Калькулятор раскроя ЛДСП" onBack={onBack} />
      
    {/* Всплывающее окно выбора толщины кромки */}
<EdgePopup
  isVisible={popupVisible}
  onClose={closeEdgePopup}
  side={popupSide}
  currentThickness={
    popupDetailIndex !== null && popupSide ? 
    details[popupDetailIndex].edges[popupSide]?.thickness || '0.4' 
    : '0.4'
  }
  onThicknessChange={handleEdgeThicknessChange}
/>

      <ScrollView style={LDSPCuttingStyles.scrollView}>
        <View style={LDSPCuttingStyles.calculatorContainer}>
          {/* Параметры листа */}
          <View style={LDSPCuttingStyles.inputSection}>
            <Text style={LDSPCuttingStyles.sectionTitle}>📐 Параметры листа ЛДСП</Text>
            
            <View style={LDSPCuttingStyles.standardSizes}>
              <Text style={LDSPCuttingStyles.subtitle}>Стандартные размеры:</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={LDSPCuttingStyles.sizeButtons}>
                  {standardSizes.map((size, index) => (
                    <TouchableOpacity
                      key={index}
                      style={LDSPCuttingStyles.sizeButton}
                      onPress={() => applyStandardSize(size.width, size.height)}
                    >
                      <Text style={LDSPCuttingStyles.sizeButtonText}>{size.label}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </View>

            <View style={LDSPCuttingStyles.inputGrid}>
              <View style={LDSPCuttingStyles.inputGroup}>
                <Text style={LDSPCuttingStyles.label}>Ширина листа (мм)</Text>
                <TextInput style={LDSPCuttingStyles.input} value={sheetWidth} onChangeText={setSheetWidth} keyboardType="numeric" />
              </View>
              <View style={LDSPCuttingStyles.inputGroup}>
                <Text style={LDSPCuttingStyles.label}>Высота листа (мм)</Text>
                <TextInput style={LDSPCuttingStyles.input} value={sheetHeight} onChangeText={setSheetHeight} keyboardType="numeric" />
              </View>
              <View style={LDSPCuttingStyles.inputGroup}>
                <Text style={LDSPCuttingStyles.label}>Толщина (мм)</Text>
                <TextInput style={LDSPCuttingStyles.input} value={sheetThickness} onChangeText={setSheetThickness} keyboardType="numeric" />
              </View>
              <View style={LDSPCuttingStyles.inputGroup}>
                <Text style={LDSPCuttingStyles.label}>Отступ от края (мм)</Text>
                <TextInput style={LDSPCuttingStyles.input} value={margin} onChangeText={setMargin} keyboardType="numeric" />
              </View>
              <View style={LDSPCuttingStyles.inputGroup}>
                <Text style={LDSPCuttingStyles.label}>Ширина пропила (мм)</Text>
                <TextInput style={LDSPCuttingStyles.input} value={sawBladeWidth} onChangeText={setSawBladeWidth} keyboardType="numeric" />
              </View>
            </View>
          </View>

          {/* Детали для раскроя */}
          <View style={LDSPCuttingStyles.inputSection}>
            <Text style={LDSPCuttingStyles.sectionTitle}>✂️ Детали для раскроя</Text>
            <Text style={LDSPCuttingStyles.helpText}>Укажите размеры и количество деталей</Text>
            
            <View style={LDSPCuttingStyles.detailsHeader}>
              <Text style={LDSPCuttingStyles.columnHeader}>Ширина</Text>
              <Text style={LDSPCuttingStyles.columnHeader}>Высота</Text>
              <Text style={LDSPCuttingStyles.columnHeader}>Кол-во</Text>
              <View style={LDSPCuttingStyles.columnHeader}></View>
            </View>

            {details.map((detail, index) => (
              <View key={index}>
                <View style={LDSPCuttingStyles.detailRow}>
                  <TextInput
                    style={LDSPCuttingStyles.detailInput}
                    value={detail.width}
                    onChangeText={(text) => updateDetail(index, 'width', text)}
                    placeholder="500"
                    keyboardType="numeric"
                  />
                  <TextInput
                    style={LDSPCuttingStyles.detailInput}
                    value={detail.height}
                    onChangeText={(text) => updateDetail(index, 'height', text)}
                    placeholder="700"
                    keyboardType="numeric"
                  />
                  <TextInput
                    style={LDSPCuttingStyles.detailInput}
                    value={detail.quantity}
                    onChangeText={(text) => updateDetail(index, 'quantity', text)}
                    placeholder="1"
                    keyboardType="numeric"
                  />
                  {details.length > 1 && (
                    <TouchableOpacity style={LDSPCuttingStyles.removeButton} onPress={() => removeDetail(index)}>
                      <Text style={LDSPCuttingStyles.removeButtonText}>🗑️</Text>
                    </TouchableOpacity>
                  )}
                </View>
                
                {/* Название детали под строкой ввода */}
                <View style={LDSPCuttingStyles.detailNameRow}>
                  <TextInput
                    style={LDSPCuttingStyles.detailNameInput}
                    value={detail.name}
                    onChangeText={(text) => updateDetail(index, 'name', text)}
                    placeholder="Название детали"
                  />
                </View>
                
                {/* Показываем выбор кромки только если есть размеры ИЛИ уже выбраны кромки */}
                {(detail.width && detail.height) || 
                    Object.values(detail.edges).some(edge => edge.enabled) ? (
                    <EdgeSelection 
                        detail={detail} 
                        onEdgeChange={(field, value) => updateDetail(index, field, value)}
                        onOpenPopup={(detailName, side) => openEdgePopup(detailName, side, index)}
                    />
                    ) : null}
              </View>
            ))}

            <TouchableOpacity style={LDSPCuttingStyles.addButton} onPress={addDetail}>
              <Text style={LDSPCuttingStyles.addButtonText}>+ Добавить деталь</Text>
            </TouchableOpacity>

            <View style={LDSPCuttingStyles.buttonRow}>
              <TouchableOpacity style={LDSPCuttingStyles.calculateButton} onPress={calculateCutting}>
                <Text style={LDSPCuttingStyles.calculateButtonText}>🧮 Рассчитать раскрой</Text>
              </TouchableOpacity>
              <TouchableOpacity style={LDSPCuttingStyles.resetButton} onPress={resetCalculator}>
                <Text style={LDSPCuttingStyles.resetButtonText}>🔄 Сбросить</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Результаты расчета */}
          {results && (
            <View style={LDSPCuttingStyles.resultsSection}>
              <Text style={LDSPCuttingStyles.sectionTitle}>📊 Результаты раскроя</Text>
              
              <View style={LDSPCuttingStyles.summaryCard}>
                <Text style={LDSPCuttingStyles.summaryTitle}>Сводка:</Text>
                <View style={LDSPCuttingStyles.summaryGrid}>
                  <Text style={LDSPCuttingStyles.summaryText}>📦 Листов: {results.totalSheets}</Text>
                  <Text style={LDSPCuttingStyles.summaryText}>📈 Эффективность: {results.efficiency}%</Text>
                  <Text style={LDSPCuttingStyles.summaryText}>🔢 Деталей: {results.totalDetails}</Text>
                  <Text style={LDSPCuttingStyles.summaryText}>📐 Площадь: {results.materialUsage} м²</Text>
                </View>
                
                {/* Кнопка экспорта */}
                <TouchableOpacity style={LDSPCuttingStyles.exportButton} onPress={exportData}>
                  <Text style={LDSPCuttingStyles.exportButtonText}>📤 Экспорт данных</Text>
                </TouchableOpacity>
              </View>

              {/* Навигация по листам */}
              {results.sheets.length > 1 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={LDSPCuttingStyles.sheetsNavigation}>
                  {results.sheets.map((_, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[LDSPCuttingStyles.sheetTab, selectedSheet === index && LDSPCuttingStyles.sheetTabActive]}
                      onPress={() => setSelectedSheet(index)}
                    >
                      <Text style={[LDSPCuttingStyles.sheetTabText, selectedSheet === index && LDSPCuttingStyles.sheetTabTextActive]}>
                        Лист {index + 1}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}

              {/* Визуализация */}
              {results.sheets[selectedSheet] && (
                <CuttingVisualization 
                sheet={results.sheets[selectedSheet]} 
                index={selectedSheet}
                screenWidth={screenWidth}
                bladeWidth={sawBladeWidth}
                margin={margin}
                />
              )}

              {/* Список деталей для текущего листа */}
              <View style={LDSPCuttingStyles.sheetDetails}>
                <Text style={LDSPCuttingStyles.sheetDetailsTitle}>Детали на листе {selectedSheet + 1}:</Text>
                {results.sheets[selectedSheet]?.details.map((detail, index) => {
                  const originalDetail = details.find(d => d.name === detail.name);
                  return (
                    <View key={index} style={LDSPCuttingStyles.detailInfoContainer}>
                      <Text style={LDSPCuttingStyles.detailInfo}>
                        • {detail.name}: {detail.width}×{detail.height}мм 
                        {detail.rotated && ' (повернута)'} 
                        - Позиция: ({detail.x}мм, {detail.y}мм)
                      </Text>
                      {originalDetail && (
                        <Text style={LDSPCuttingStyles.edgeInfo}>
                          Кромка: {getEdgeSidesLabel(originalDetail)} ({getEdgeLengthsText(originalDetail)})
                        </Text>
                      )}
                    </View>
                  );
                })}
              </View>
            </View>
          )}

          {/* История раскроя */}
          {cuttingHistory.length > 0 && (
            <View style={LDSPCuttingStyles.historyContainer}>
                <View style={LDSPCuttingStyles.historyHeader}>
                <TouchableOpacity 
                    style={LDSPCuttingStyles.historyTitleButton}
                    onPress={toggleHistory}
                >
                    <Text style={LDSPCuttingStyles.historyTitle}>
                    📋 История раскроя ({cuttingHistory.length})
                    </Text>
                    <Text style={LDSPCuttingStyles.expandIcon}>
                    {isHistoryExpanded ? '▼' : '▶'}
                    </Text>
                </TouchableOpacity>
                
                {/* Кнопка очистить историю - всегда видна */}
                <TouchableOpacity 
                    style={LDSPCuttingStyles.clearHistoryHeaderButton}
                    onPress={clearHistory}
                >
                    <Text style={LDSPCuttingStyles.clearHistoryHeaderText}>Очистить</Text>
                </TouchableOpacity>
                </View>
                
                {isHistoryExpanded && (
                <View style={LDSPCuttingStyles.historyContent}>
                    {cuttingHistory.map((item, index) => (
                    <TouchableOpacity 
                        key={index} 
                        style={LDSPCuttingStyles.historyItem} 
                        onPress={() => {
                        setResults(item.results);
                        setSheetWidth(item.sheetSize.split('x')[0]);
                        setSheetHeight(item.sheetSize.split('x')[1].replace('мм', ''));
                        setSheetThickness(item.thickness);
                        setMargin(item.margin.toString());
                        }}
                    >
                        <Text style={LDSPCuttingStyles.historyTime}>{item.timestamp}</Text>
                        <Text style={LDSPCuttingStyles.historyParams}>Лист: {item.sheetSize}</Text>
                        <Text style={LDSPCuttingStyles.historyResult}>
                        Эффективность: {item.results.efficiency}%
                        </Text>
                    </TouchableOpacity>
                    ))}
                    
                    {/* Дублирующая кнопка очистить в развернутом состоянии */}
                    <TouchableOpacity 
                    style={LDSPCuttingStyles.clearHistoryButton} 
                    onPress={clearHistory}
                    >
                    <Text style={LDSPCuttingStyles.clearHistoryText}>Очистить всю историю</Text>
                    </TouchableOpacity>
                </View>
                )}
            </View>
            )}
        </View>
      </ScrollView>
      
    </View>
  );
};

export default LDSPCuttingCalculator;