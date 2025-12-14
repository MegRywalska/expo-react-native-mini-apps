import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import { uiColors } from "../theme/uiColors";
import { colors } from "../theme/colors";


export default function TipCalculatorScreen() {

    const [amountText, setAmountText] = useState("");
    const amount = Number(amountText.replace(",", ".")) || 0;
    const [people, setPeople] = useState(0);
    const [tipPercent, setTipPercent] = useState(20);

    const tipValue = (amount * tipPercent) / 100;
    const total = amount + tipValue;
    const perPerson = people ? (total / people).toFixed(2) : "0.00";        

    return (

        <View style={styles.container}>
            <View style={styles.resultBox}>
                <Text style= {styles.label}>Tyle płaci każda osoba:</Text>
                <Text style={styles.resultValue}>{perPerson}</Text>
            </View>

            <View style={styles.card}>

                <Text style={styles.label}>Do zapłaty:</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={amountText}
                    onChangeText={(v) => setAmountText(v)}
                />

                <Text style={styles.label}>Liczba osób:</Text>
                <View style={styles.row}>
                    <TouchableOpacity
                        style={styles.roundedButton}
                        onPress={() => setPeople(Math.max(1, people - 1))}
                    >
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.peopleCount}>{people}</Text>

                    <TouchableOpacity
                        style={styles.roundedButton}
                        onPress={() => setPeople(Math.max(1, people + 1))}
                    >
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>

                </View>

                <Text style={styles.label}>Napiwek: {tipPercent}%</Text>
                <Slider
                    minimumValue={0}
                    maximumValue={50}
                    step={1}
                    value={tipPercent}
                    onValueChange={setTipPercent}
                    minimumTrackTintColor={colors.darkMidnightViolet}
                    maximumTrackTintColor={colors.offWhite}
                    thumbTintColor={colors.midnightViolet}
                />
            </View>
        </View> 


    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: uiColors.backgroundSecondary,
    padding: 20,
    // justifyContent: "center", 
  },

  resultBox: {
    backgroundColor: uiColors.surfaceSecondary,
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
    marginTop: 40,
    height: 120,

  },

  resultLabel: {
    fontSize: 20,
    justifyContent: "center",
    alignContent: "center",
    color: uiColors.textSecondary,
    
  },

  resultValue: {
    fontSize: 36,
    fontWeight: "700",
  },

  card: {
    backgroundColor: uiColors.surfaceSecondary,
    padding: 20,
    borderRadius: 16,
  },

  label: {
    fontSize: 20,
    marginTop: 16,
    color: uiColors.textSecondary,
  },

  input: {
    backgroundColor: colors.offWhite,
    padding: 10,
    borderRadius: 8,
    marginTop: 6,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
  },

   roundedButton:{
    backgroundColor: uiColors.button,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  peopleText: {
    fontSize: 20,
    fontWeight: "600",
  },

  buttonText: {
    color: uiColors.buttonText,
    fontSize: 24,
    fontWeight: "700",
  },

    peopleCount: {  
    fontSize: 20,
    color: uiColors.textSecondary,
    fontWeight: "700",
  },
});
