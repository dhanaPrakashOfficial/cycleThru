import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Button,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import InputComponent from '../../components/InputComponent/InputComponent';
import PillButtonComponent from '../../components/PillButton/PillButtonComponent';

const HomeScreen = () => {
  const [formValues, setFormValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    extra1: '',
    extra2: '',
    extra3: '',
    extra4: '',
  });

  const [isFormValid, setFormValid] = useState(false);

  const inputRefs = useRef({}); // store refs for auto-focus

  // Check form validity whenever form values change
  useEffect(() => {
    const mandatoryFields = ['firstName', 'lastName', 'email', 'phone', 'zipCode'];
    const allFilled = mandatoryFields.every(field => formValues[field].trim() !== '');
    setFormValid(allFilled);
  }, [formValues]);

  const handleSubmit = () => {
    console.log('Form Values:', formValues);
    alert('Form submitted successfully!');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Home Screen (Live Validation)</Text>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          <InputComponent
            placeholder="First Name"
            type="name"
            value={formValues.firstName}
            onChangeText={v => setFormValues(prev => ({ ...prev, firstName: v }))}
            prefixText="👤"
            ref={ref => (inputRefs.current.firstName = ref)}
          />

          {/* <InputComponent
            placeholder="Last Name"
            type="name"
            value={formValues.lastName}
            onChangeText={v => setFormValues(prev => ({ ...prev, lastName: v }))}
            prefixText="👤"
            ref={ref => (inputRefs.current.lastName = ref)}
          />

          <InputComponent
            placeholder="Email"
            type="email"
            value={formValues.email}
            onChangeText={v => setFormValues(prev => ({ ...prev, email: v }))}
            keyboardType="email-address"
            prefixIcon="https://img.icons8.com/ios-filled/50/000000/email.png"
            ref={ref => (inputRefs.current.email = ref)}
          />

          <InputComponent
            placeholder="Phone"
            type="phone"
            value={formValues.phone}
            onChangeText={v => setFormValues(prev => ({ ...prev, phone: v }))}
            keyboardType="phone-pad"
            prefixText="+91"
            ref={ref => (inputRefs.current.phone = ref)}
          />

          <InputComponent
            placeholder="Address"
            type="text"
            value={formValues.address}
            onChangeText={v => setFormValues(prev => ({ ...prev, address: v }))}
            ref={ref => (inputRefs.current.address = ref)}
          />

          <InputComponent
            placeholder="City"
            type="text"
            value={formValues.city}
            onChangeText={v => setFormValues(prev => ({ ...prev, city: v }))}
            ref={ref => (inputRefs.current.city = ref)}
          />

          <InputComponent
            placeholder="Zip Code"
            type="zip"
            value={formValues.zipCode}
            onChangeText={v => setFormValues(prev => ({ ...prev, zipCode: v }))}
            keyboardType="numeric"
            ref={ref => (inputRefs.current.zipCode = ref)}
          />

          <InputComponent
            placeholder="Extra Field 1"
            type="text"
            value={formValues.extra1}
            onChangeText={v => setFormValues(prev => ({ ...prev, extra1: v }))}
          />

          <InputComponent
            placeholder="Extra Field 2"
            type="text"
            value={formValues.extra2}
            onChangeText={v => setFormValues(prev => ({ ...prev, extra2: v }))}
          />

          <InputComponent
            placeholder="Extra Field 3"
            type="text"
            value={formValues.extra3}
            onChangeText={v => setFormValues(prev => ({ ...prev, extra3: v }))}
          />

          <InputComponent
            placeholder="Extra Field 4"
            type="text"
            secureTextEntry={true}
            value={formValues.extra4}
            onChangeText={v => setFormValues(prev => ({ ...prev, extra4: v }))}
          /> */}

          <View style={{ marginTop: 20 }}>
            <Button title="Submit" onPress={handleSubmit} disabled={!isFormValid} />
          </View>

          <PillButtonComponent
  title="Submit"
  type="filled"
  fillColor="#4CAF50"
  prefixIcon="https://img.icons8.com/ios-filled/50/ffffff/checkmark.png"
  onPress={() => console.log('Pressed')}
/>

<PillButtonComponent
  title="Cancel"
  type="outlined"
  outlineColor="#F44336"
  textColor="#F44336"
  suffixIcon="https://img.icons8.com/ios-filled/50/000000/cancel.png"
  onPress={() => console.log('Cancel')}
  disabled={false}
/>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20, backgroundColor: '#ff0000ff' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 20 },
  scrollContent: { paddingBottom: 50 },
});
