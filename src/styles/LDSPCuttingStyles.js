import { StyleSheet } from 'react-native';
 
export const LDSPCuttingStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  calculatorContainer: {
    padding: 16,
    paddingBottom: 30,
  },
  inputSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
    fontWeight: '500',
  },
  helpText: {
    fontSize: 13,
    color: '#95a5a6',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  standardSizes: {
    marginBottom: 20,
  },
  sizeButtons: {
    flexDirection: 'row',
  },
  sizeButton: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 120,
  },
  sizeButtonText: {
    fontSize: 12,
    color: '#1976d2',
    textAlign: 'center',
    fontWeight: '500',
  },
  inputGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  inputGroup: {
    width: '48%',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: '#2c3e50',
    marginBottom: 5,
    fontWeight: '500',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  detailsHeader: {
    flexDirection: 'row',
    marginBottom: 10,
    paddingHorizontal: 5,
  },
  columnHeader: {
    flex: 1,
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 8,
  },
  detailInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 2,
  },
  nameInput: {
    flex: 1.5,
  },
  removeButton: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#ffebee',
  },
  removeButtonText: {
    fontSize: 16,
  },
  // Стили для выбора кромки
  edgeSelection: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  edgeTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  edgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  edgeLabel: {
    fontSize: 11,
    color: '#7f8c8d',
    width: 60,
    fontWeight: '500',
  },
  edgeButtons: {
    flexDirection: 'row',
    flex: 1,
  },
  edgeButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: '#ecf0f1',
    marginRight: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  edgeButtonSelected: {
    backgroundColor: '#3498db',
    borderColor: '#2980b9',
  },
  edgeButtonText: {
    fontSize: 10,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  edgeButtonTextSelected: {
    color: '#ffffff',
  },
  addButton: {
    backgroundColor: '#e8f5e8',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#c8e6c9',
  },
  addButtonText: {
    color: '#2e7d32',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  calculateButton: {
    flex: 2,
    backgroundColor: '#27ae60',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#27ae60',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  calculateButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#95a5a6',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  resultsSection: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  summaryCard: {
    backgroundColor: '#f3e5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  summaryText: {
    fontSize: 14,
    color: '#2c3e50',
    marginBottom: 8,
    width: '48%',
    fontWeight: '500',
  },
  exportButton: {
    backgroundColor: '#2196f3',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  exportButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  sheetsNavigation: {
    marginBottom: 20,
  },
  sheetTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#ecf0f1',
    borderRadius: 8,
    marginRight: 10,
  },
  sheetTabActive: {
    backgroundColor: '#3498db',
  },
  sheetTabText: {
    color: '#7f8c8d',
    fontWeight: '500',
  },
  sheetTabTextActive: {
    color: '#ffffff',
  },
  vizContainer: {
    marginVertical: 10,
    padding: 15,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  
  vizTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 12,
    textAlign: 'center',
  },
  
  vizSvgContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
    overflow: 'hidden', // Важно! Обрезаем содержимое по границам
    alignSelf: 'center', // Центрируем контейнер
  },
  
  vizSvg: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    width: '100%',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: 5,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  legendWaste: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  legendText: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  sheetDetails: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 15,
  },
  sheetDetailsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  detailInfoContainer: {
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 6,
  },
  detailInfo: {
    fontSize: 13,
    color: '#2c3e50',
    marginBottom: 2,
    lineHeight: 18,
  },
  edgeInfo: {
    fontSize: 12,
    color: '#27ae60',
    fontStyle: 'italic',
  },
  historyContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  expandIcon: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: 'bold',
  },
  historyContent: {
    maxHeight: 300,
  },
  historyItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fafafa',
  },
  historyTime: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  historyParams: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '500',
  },
  historyResult: {
    fontSize: 13,
    color: '#27ae60',
    fontWeight: 'bold',
  },
  clearHistoryButton: {
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#ffebee',
  },
  clearHistoryText: {
    color: '#d32f2f',
    fontSize: 14,
    fontWeight: '500',
  },
  joystickContainer: {
  alignItems: 'center',
  marginVertical: 10,
},
joystickMiddleRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
},
joystickButton: {
  paddingHorizontal: 12,
  paddingVertical: 8,
  borderRadius: 8,
  backgroundColor: '#ecf0f1',
  borderWidth: 1,
  borderColor: '#ddd',
  margin: 2,
  minWidth: 60,
  alignItems: 'center',
},
joystickButtonSelected: {
  backgroundColor: '#3498db',
  borderColor: '#2980b9',
},
joystickButtonText: {
  fontSize: 12,
  color: '#7f8c8d',
  fontWeight: '500',
},
joystickButtonTextSelected: {
  color: '#ffffff',
},
joystickTop: {
  marginBottom: 5,
},
joystickBottom: {
  marginTop: 5,
},
joystickLeft: {
  marginRight: 5,
},
joystickRight: {
  marginLeft: 5,
},
joystickCenter: {
  marginHorizontal: 10,
},
edgeLengths: {
  marginTop: 8,
  padding: 6,
  backgroundColor: '#e8f5e9',
  borderRadius: 6,
},
edgeLengthsText: {
  fontSize: 11,
  color: '#2e7d32',
  fontWeight: '500',
  textAlign: 'center',
},
// Добавьте эти стили в LDSPCuttingStyles.js

edgeSelectorOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.3)',
  justifyContent: 'center',
  alignItems: 'center',
},

edgeSelectorContainer: {
  backgroundColor: 'white',
  padding: 15,
  borderRadius: 10,
  elevation: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  minWidth: 120,
  position: 'absolute',
},

edgeSelectorTitle: {
  fontSize: 14,
  fontWeight: 'bold',
  marginBottom: 10,
  textAlign: 'center',
},

edgeSelectorButtons: {
  flexDirection: 'column',
  gap: 5,
},

edgeSelectorButton: {
  backgroundColor: '#f0f0f0',
  padding: 8,
  borderRadius: 5,
  alignItems: 'center',
},

edgeSelectorButtonText: {
  fontSize: 14,
  fontWeight: '500',
},

vizHelpText: {
  fontSize: 12,
  color: '#666',
  textAlign: 'center',
  marginTop: 10,
  fontStyle: 'italic',
},
// В LDSPCuttingStyles.js добавьте:
joystickThicknessText: {
  fontSize: 10,
  fontWeight: 'bold',
  color: '#fff',
  marginTop: 2,
},

edgeLengthsTotal: {
  fontSize: 12,
  fontWeight: 'bold',
  color: '#2c3e50',
  marginTop: 2,
},
// В LDSPCuttingStyles добавьте:
popupOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
},
popupContent: {
  backgroundColor: 'white',
  padding: 20,
  borderRadius: 10,
  minWidth: 250,
},
popupTitle: {
  fontSize: 16,
  fontWeight: 'bold',
  marginBottom: 15,
  textAlign: 'center',
},
popupOptions: {
  marginBottom: 15,
},
popupOption: {
  padding: 10,
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 5,
  marginBottom: 5,
},
popupOptionSelected: {
  backgroundColor: '#3498db',
  borderColor: '#3498db',
},
popupOptionText: {
  textAlign: 'center',
},
popupOptionTextSelected: {
  color: 'white',
  fontWeight: 'bold',
},
popupClose: {
  padding: 10,
  backgroundColor: '#e74c3c',
  borderRadius: 5,
},
popupCloseText: {
  color: 'white',
  textAlign: 'center',
  fontWeight: 'bold',
},

  
});