import React, {useState} from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { uiColors } from "../theme/uiColors";
import { colors } from "../theme/colors";

const fruits = [
    { id: '1', name: 'Apple' },
    { id: '2', name: 'Banana' }, 
    { id: '3', name: 'Cherry' },
    { id: '4', name: 'Raspberry' },
    { id: '5', name: 'Mango' },
    { id: '6', name: 'Pineapple' },
    { id: '7', name: 'Orange' },
    { id: '8', name: 'Grapes' },

];

export default function FruitListScreen() {

    const [ selectedFruit, setSelectedFruit ] = useState(null);

    const renderItem = ({ item }) => {
        const isSelected = item.id === selectedFruit;
    
        return (
            <TouchableOpacity
                style={[
                    styles.item, isSelected && styles.itemSelected
                ]}
                onPress={() => setSelectedFruit(item.id)}
            >
                <Text 
                style={[
                    styles.itemText, isSelected && styles.itemTextSelected
                ]}>{item.name}</Text>

            </TouchableOpacity>
        );

    }; 

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Fruits list</Text>

        <FlatList
            data={fruits}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
        />
        </View>
    );
}

const styles = StyleSheet.create({

    container: {
    flex: 1,
    backgroundColor: colors.lightMidnightViolet,
    padding: 20,
    justifyContent: 'center',
    },

    title: {
    fontSize: 26,
    fontWeight: '700',
    color: uiColors.buttonText,
    marginBottom: 26,
    textAlign: 'center',
    marginTop: 26,
    backgroundColor: colors.darkMidnightViolet,
    padding: 10,
    borderRadius: 8,
    },

    item: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    width: '50%',
    backgroundColor: uiColors.button,
    justifyContent: 'center',
    alignItems: 'center',
    },

    itemSelected: {
    backgroundColor: uiColors.accent,
    },

    itemText: {
    fontSize: 18,
    color: colors.darkMidnightViolet,
    fontWeight: 'bold',
    },

    itemTextSelected: {
    color: uiColors.buttonText,
    fontWeight: '700',
    },
});
