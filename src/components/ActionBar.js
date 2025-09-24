import React from 'react';
import { View, Text, TouchableOpacity, Platform, StatusBar, Dimensions } from 'react-native';

const ActionBar = ({ title, onBack, showBackButton = true }) => {
  const statusBarHeight = StatusBar.currentHeight || 0;
  
  // Для Android API 30+ нужны дополнительные отступы
  const getAndroidPadding = () => {
    if (Platform.OS === 'android' && Platform.Version >= 30) {
      return statusBarHeight;
    }
    return 0;
  };

  return (
    <View style={[styles.container, { paddingTop: getAndroidPadding() }]}>
      <View style={styles.content}>
        {showBackButton && (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>‹ Назад</Text>
          </TouchableOpacity>
        )}
        
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        
        {showBackButton && <View style={styles.placeholder} />}
      </View>
    </View>
  );
};

const styles = {
  container: {
    backgroundColor: '#3498db',
    paddingHorizontal: 16,
    paddingBottom: 12,
    // paddingTop будет вычисляться динамически
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56, // Фиксированная высота контента
  },
  backButton: {
    padding: 8,
    minWidth: 60,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  title: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  placeholder: {
    width: 60,
  },
};

export default ActionBar;