import React, { useState, useEffect } from 'react';
import { View, StatusBar, BackHandler } from 'react-native';
import CalculatorList from './src/components/CalculatorList';
import CrossShelfCalculator from './src/calculators/CrossShelfCalculator';
import ShelfDividerCalculator from './src/calculators/ShelfDividerCalculator';
import SawnCalculator from './src/calculators/SawnCalculator';
import BoxCalculator from './src/calculators/BoxCalculator';
import BasicCalculator from './src/calculators/BasicCalculator';
import LDSPCuttingCalculator from './src/calculators/LDSPCuttingCalculator';
import { appStyles } from './src/styles/GlobalStyles';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [currentCalculator, setCurrentCalculator] = useState(null);

  // Обработка аппаратной кнопки "Назад"
  useEffect(() => {
    const backAction = () => {
      if (currentScreen === 'calculator') {
        handleBack();
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, [currentScreen]);

  // Обновляем StatusBar при изменении экрана
  useEffect(() => {
    if (currentScreen === 'home') {
      StatusBar.setBarStyle('dark-content');
      StatusBar.setBackgroundColor('#f5f5f5');
    } else {
      StatusBar.setBarStyle('light-content');
      StatusBar.setBackgroundColor('#3498db');
    }
  }, [currentScreen]);

  // Объект для маппинга калькуляторов
  const calculatorComponents = {
    divider: ShelfDividerCalculator,
    cross: CrossShelfCalculator,
    spawn: SawnCalculator,
    box: BoxCalculator,
    basic: BasicCalculator,
    ldsp: LDSPCuttingCalculator,
  }; 

  const handleCalculatorSelect = (calculator) => {
    setCurrentCalculator(calculator);
    setCurrentScreen('calculator');
  };

  const handleBack = () => {
    setCurrentScreen('home');
    setCurrentCalculator(null);
  };

  if (currentScreen === 'calculator' && currentCalculator) {
    const CalculatorComponent = calculatorComponents[currentCalculator];
    if (CalculatorComponent) {
      return (
        <View style={{ flex: 1 }}>
          <CalculatorComponent onBack={handleBack} />
        </View>
      );
    }
  }

  return (
    <View style={appStyles.container}>
      <CalculatorList onSelectCalculator={handleCalculatorSelect} />
    </View>
  );
};

export default App;