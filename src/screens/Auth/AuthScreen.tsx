import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import InputComponent from '../../components/InputComponent/InputComponent';
import PillButtonComponent from '../../components/PillButton/PillButtonComponent';
import { useColors } from '../../utils/theme/hooks.ts'; // import the hook

const AuthScreen = () => {
  const colors = useColors(); // get current colors automatically

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.logoWrapper}></View>

      <Text style={{ color: colors.text, fontSize: 20, fontWeight: '600' }}>
        Welcome to CycleThru
      </Text>
      <Text style={{ color: colors.text, marginBottom: 20 }}>
        From Start to Finish we ride together
      </Text>

      <InputComponent type="phone" placeholder={'Mobile Number'} />

      <PillButtonComponent
        title={'Get OTP'}
        onPress={() => {
          console.log('HI');
        }}
      />
    </View>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  logoWrapper: {
    height: 100,
    width: 100,
    backgroundColor: 'red',
    marginBottom: 20,
  },
});
