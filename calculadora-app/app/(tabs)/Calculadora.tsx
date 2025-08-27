import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function CalculatorScreen() {
  const [display, setDisplay] = useState('');
  const [firstNumber, setFirstNumber] = useState<string | null>(null);
  const [operator, setOperator] = useState<string | null>(null);

  const handleNumber = (num: string) => {
    setDisplay(display + num);
  };

  const handleOperator = (op: string) => {
    if (display === '') return;
    if (firstNumber === null) {
      setFirstNumber(display);
      setOperator(op);
      setDisplay('');
    }
  };

  const calculateResult = () => {
    if (firstNumber === null || operator === null || display === '') return;

    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(display);
    let result = 0;

    switch (operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        if (num2 === 0) {
          Alert.alert('Error', 'No se puede dividir entre 0');
          return;
        }
        result = num1 / num2;
        break;
    }

    setDisplay(result.toString());
    setFirstNumber(null);
    setOperator(null);
  };

  const clear = () => {
    setDisplay('');
    setFirstNumber(null);
    setOperator(null);
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['C']
  ];

  return (
    <View style={styles.container}>
      {/* Pantalla */}
      <View style={styles.display}>
        <Text style={styles.displayText}>{display || '0'}</Text>
      </View>

      {/* Botones */}
      <View style={styles.buttonsContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={[styles.button, btn === 'C' ? styles.clearButton : null]}
                onPress={() => {
                  if (btn === 'C') {
                    clear();
                  } else if (btn === '=') {
                    calculateResult();
                  } else if (['+', '-', '*', '/'].includes(btn)) {
                    handleOperator(btn);
                  } else {
                    handleNumber(btn);
                  }
                }}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D9D9D9',
    padding: 10,
  },
  display: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#6B6E6E',
    padding: 20,
    borderRadius: 10,
  },
  displayText: {
    fontSize: 48,
    color: '#fff',
  },
  buttonsContainer: {
    flex: 2,
    justifyContent: 'space-around',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: '#B15AEA',
    flex: 1,
    margin: 5,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 28,
    color: '#fff',
  },
  clearButton: {
    backgroundColor: '#46D8f2',
  },
});
