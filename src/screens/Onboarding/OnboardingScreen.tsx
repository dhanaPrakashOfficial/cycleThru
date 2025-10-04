import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from '../../utils/theme';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { typography } from '../../utils/theme/typography';
import PillButtonComponent from '../../components/PillButton';
import { FlatList } from 'react-native-gesture-handler';
import { useNavigation } from '@react-navigation/native';
import { ROUTES } from '../../navigation/routes';

const OnboardingScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const [selectedAge, setSelectedAge] = useState<number | null>(27);
  const ageRange = Array.from({ length: 60 }, (_, i) => i + 10); // 10–69

  const handleNext = () => {
    // Save the selection and move to the next onboarding step
    navigation.navigate(ROUTES.ONBOARDING_STEP2); // Update this route as needed
  };

  const renderAgeItem = ({ item }: { item: number }) => {
    const isSelected = selectedAge === item;
    return (
      <TouchableOpacity
        onPress={() => setSelectedAge(item)}
        style={[
          styles.ageItem,
          {
            backgroundColor: isSelected ? colors.primary : 'transparent',
          },
        ]}
      >
        <Text
          style={[
            styles.ageText,
            { color: isSelected ? colors.black : colors.text },
          ]}
        >
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View
          style={[styles.progressSegment, { backgroundColor: colors.primary }]}
        />
        <View style={[styles.progressSegment, { opacity: 0.3 }]} />
        <View style={[styles.progressSegment, { opacity: 0.3 }]} />
        <View style={[styles.progressSegment, { opacity: 0.3 }]} />
      </View>

      {/* Step Info */}
      <Text style={[typography.subtitle, { color: colors.text }]}>
        Step 1 of 4
      </Text>
      <Text
        style={[
          typography.title,
          { color: colors.text, marginVertical: verticalScale(20) },
        ]}
      >
        How old are you?
      </Text>

      {/* Scrollable Age List */}
      <FlatList
        data={ageRange}
        keyExtractor={(item) => item.toString()}
        renderItem={renderAgeItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.ageList}
      />

      {/* Next Button */}
      <PillButtonComponent
        title="Next"
        textColor={colors.black}
        btnType="filled"
        style={styles.nextButton}
        onPress={handleNext}
        disabled={selectedAge === null}
      />
    </View>
  );
};

export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: moderateScale(20),
  },
  progressBarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: verticalScale(20),
    width: '60%',
  },
  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginHorizontal: 3,
    backgroundColor: '#444',
  },
  ageList: {
    alignItems: 'center',
  },
  ageItem: {
    paddingVertical: verticalScale(6),
    paddingHorizontal: moderateScale(20),
    borderRadius: moderateScale(8),
    marginVertical: 2,
  },
  ageText: {
    fontSize: moderateScale(18),
    fontWeight: '500',
  },
  nextButton: {
    width: '100%',
    marginTop: verticalScale(30),
  },
});
