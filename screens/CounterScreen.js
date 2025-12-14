import React, { useState } from 'react';
import { Text, StyleSheet, Button, View } from 'react-native';
import { uiColors } from "../theme/uiColors";
import { colors } from "../theme/colors";

export default function CounterScreen() {

    const [count, setCount] = useState(0);
    return (

        <View style={styles.container}>
            <Text style={styles.title}> Counter </Text>

            <Text style={styles.count}>Number of clicks: {count} </Text>

            <Button title="Click me!" 
                onPress={() => setCount(count + 1)} 
            />

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
    flex: 1,
    backgroundColor: colors.lightBlue,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: uiColors.primary,
    marginBottom: 26,

  }, 

    count: {
    fontSize: 20,
    color: uiColors.primary,
    marginBottom: 16,
    
  },

});