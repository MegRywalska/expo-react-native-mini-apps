
import React, { useState } from "react";
import { View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity, } from 'react-native';
import {SvgXml} from 'react-native-svg';
import { uiColors } from "../theme/uiColors";

const waveSvg = `
<svg  data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" >
<path  d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" class="shape-fill" fill="#36558F" fill-opacity="1">
</path>
<path  d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" class="shape-fill" fill="#36558F" fill-opacity="1">
</path>
<path  d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" class="shape-fill" fill="#36558F" fill-opacity="1">
</path>
</svg>
`;


export default function RegistrationScreen() {
  
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [gender, setGender] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{9,10}$/;
  const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  const validateForm = () => {
  let newErrors = {};

    if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email address";
    }

    if (!phoneRegex.test(phone)) {
      newErrors.phone = "Phone number must be 9 or 10 digits";
    }

    if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must have 8 characters, uppercase, lowercase, number and special character";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <ScrollView style={styles.container}>
      <SvgXml xml={waveSvg} width="100%" height={100} />

      <Text style={styles.title}>Registration Screen</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor={uiColors.placeholderText}
      />
      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor={uiColors.placeholderText}
      />  

      <TextInput
        style={styles.input}
        placeholder="Country"
        placeholderTextColor={uiColors.placeholderText}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        placeholderTextColor={uiColors.placeholderText}
      />
      {errors.email && <Text style={{ color: 'red' }}>{errors.email}</Text>}

      <TextInput
        style={styles.input}
        placeholder="Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        placeholderTextColor={uiColors.placeholderText}
      />
      {errors.phone && <Text style={{ color: 'red' }}>{errors.phone}</Text>}

      <Text style={styles.label}>Gender</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.genderOption, gender === "male" && styles.genderOptionActive,]}
          onPress={() => setGender("male")}>
          <Text style={[styles.genderText, gender === "male" && styles.genderTextActive,]}>Male</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.genderOption, gender === "female" && styles.genderOptionActive,]}
          onPress={() => setGender("female")}>
          <Text style={[styles.genderText, gender === "female" && styles.genderTextActive,]}>Female</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.label}>Date of birth</Text>
      <View style={styles.row}>
        <TextInput style={styles.dateInput} placeholder="DD" placeholderTextColor={uiColors.placeholderText} />
        <TextInput style={styles.dateInput} placeholder="MM" placeholderTextColor={uiColors.placeholderText} />
        <TextInput style={styles.dateInput} placeholder="YYYY" placeholderTextColor={uiColors.placeholderText} />   
      </View>

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor={uiColors.placeholderText}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      {errors.password && <Text style={{ color: 'red' }}>{errors.password}</Text>}

      <View style={styles.checkboxRow}>
        <TouchableOpacity
          style={[styles.checkboxBox, acceptedTerms && styles.checkboxBoxActive]}
          onPress = {() => setAcceptedTerms(!acceptedTerms)}
        >
          {acceptedTerms && <Text style={styles.checkboxCheck}>✓</Text>}
        </TouchableOpacity>

        <Text style={styles.checkboxText}>I agree to the Terms and Conditions</Text>
      </View>


      <TouchableOpacity style={styles.registerButton}
        onPress={() => {
          if (validateForm()) alert("Form okey");
        }}>

        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}
    
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: uiColors.background,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: uiColors.primary,
    marginBottom: 16,
  }, 

  input: {
    backgroundColor: uiColors.surface,
    color: uiColors.text,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    fontSize: 20,
  },
  
  label: {  
    marginTop: 12,
    marginBottom: 6,
    color: uiColors.text,
    fontSize: 20,
    fontWeight: '600',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

genderOption: {
  backgroundColor: uiColors.surface,
  padding: 12,
  borderRadius: 10,
  width: "48%",
  alignItems: "center",
},

genderOptionActive: {
  backgroundColor: uiColors.primary,
},

genderText: {
  color: uiColors.text,
  fontWeight: "600",
},

genderTextActive: {
  color: uiColors.buttonText,
},

  dateInput: {
    backgroundColor: uiColors.surface,
    color: uiColors.text,
    padding: 12,
    borderRadius: 8,
    width: '30%',
    textAlign: 'center',
  },

  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  
  checkboxBox: {
  width: 24,
  height: 24,
  borderWidth: 2,
  borderColor: uiColors.primary,
  borderRadius: 6,
  alignItems: "center",
  justifyContent: "center",
},

checkboxBoxActive: {
  backgroundColor: uiColors.primary,
},

checkboxCheck: {
  color: uiColors.buttonText,
  fontWeight: "700",
},
  
  checkboxText: {
    marginLeft: 10,
    color: uiColors.text,
  },

  registerButton: {
    backgroundColor: uiColors.button,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },

  buttonText: {
    color: uiColors.buttonText,
    fontSize: 16,
    padding: 15,
    fontWeight: '700',
  },

  errorText: {
  color: "red",
  fontSize: 12,
  marginBottom: 8,
},

});