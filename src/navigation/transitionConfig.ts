// src/navigation/transitions.ts
import {
  CardStyleInterpolators,
  StackNavigationOptions,
  StackCardStyleInterpolator,
} from '@react-navigation/stack';
import { Animated, Easing, Platform } from 'react-native';

/**
 * Local simplified transition spec types
 */
type TransitionSpecLike = {
  animation: 'timing' | 'spring';
  config: Record<string, any>;
};

type TransitionPair = {
  open: TransitionSpecLike;
  close: TransitionSpecLike;
};

/**
 * 🎞 Simple Fade interpolator
 */
export const FadeInterpolator: StackCardStyleInterpolator = ({ current }) => ({
  cardStyle: { opacity: current.progress },
});

/**
 * ✨ Simple Smooth Fade interpolator
 * - Clean fade without any scale effects
 */
export const SmoothFadeInterpolator: StackCardStyleInterpolator = ({ current }) => ({
  cardStyle: {
    opacity: current.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    }),
  },
});

/**
 * ✨ Buttery Smooth Fade + Scale interpolator
 * — Slight zoom-in and bounce feel with fade
 */
export const ButteryInterpolator: StackCardStyleInterpolator = ({
  current,
  next,
}) => {
  const progress = Animated.add(
    current.progress,
    next ? next.progress.interpolate({ inputRange: [0, 1], outputRange: [0, 1] }) : 0,
  );

  return {
    cardStyle: {
      opacity: progress.interpolate({
        inputRange: [0, 0.5, 1],
        outputRange: [0, 0.8, 1],
      }),
      transform: [
        {
          scale: progress.interpolate({
            inputRange: [0, 0.7, 1],
            outputRange: [0.95, 1.02, 1],
          }),
        },
      ],
    },
  };
};

/**
 * 🕒 Transition timing presets
 */
export const FadeTransitionSpec: TransitionPair = {
  open: {
    animation: 'timing',
    config: {
      duration: 600,
      easing: Easing.inOut(Easing.ease),
    },
  },
  close: {
    animation: 'timing',
    config: {
      duration: 400,
      easing: Easing.out(Easing.ease),
    },
  },
};

/**
 * 🕒 Simple Smooth Fade Transition
 * - Faster and cleaner fade without bounce
 */
export const SmoothFadeTransitionSpec: TransitionPair = {
  open: {
    animation: 'timing',
    config: {
      duration: 200,
      easing: Easing.inOut(Easing.ease),
    },
  },
  close: {
    animation: 'timing',
    config: {
      duration: 250,
      easing: Easing.out(Easing.ease),
    },
  },
};

/**
 * 🌈 Buttery spring-based timing with rebound feel
 */
export const ButteryTransitionSpec: TransitionPair = {
  open: {
    animation: 'spring',
    config: {
      stiffness: 200,
      damping: 22,
      mass: 0.9,
      overshootClamping: false,
      restDisplacementThreshold: 0.02,
      restSpeedThreshold: 0.02,
    },
  },
  close: {
    animation: 'spring',
    config: {
      stiffness: 250,
      damping: 25,
      mass: 1,
      overshootClamping: false,
    },
  },
};

/**
 * ⚙️ All Transition Presets (with IntelliSense)
 */
export const TransitionPresets = {
  // Simple clean fade
  fade: {
    cardStyleInterpolator: FadeInterpolator,
    transitionSpec: {
      open: FadeTransitionSpec.open,
      close: FadeTransitionSpec.close,
    },
    gestureEnabled: true,
    gestureDirection: 'horizontal',
  } as StackNavigationOptions,

  // Simple smooth fade (clean and fast)
  smoothFade: {
    cardStyleInterpolator: SmoothFadeInterpolator,
    transitionSpec: {
      open: SmoothFadeTransitionSpec.open,
      close: SmoothFadeTransitionSpec.close,
    },
    gestureEnabled: true,
    gestureDirection: 'horizontal',
  } as StackNavigationOptions,

  slideFromRight: {
    cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
    transitionSpec: {
      open: FadeTransitionSpec.open,
      close: FadeTransitionSpec.close,
    },
    gestureEnabled: true,
  } as StackNavigationOptions,

  slideUp: {
    cardStyleInterpolator: CardStyleInterpolators.forVerticalIOS,
    transitionSpec: {
      open: FadeTransitionSpec.open,
      close: FadeTransitionSpec.close,
    },
  } as StackNavigationOptions,

  butterySmooth: {
    cardStyleInterpolator: ButteryInterpolator,
    transitionSpec: {
      open: ButteryTransitionSpec.open,
      close: ButteryTransitionSpec.close,
    },
    gestureEnabled: false,
  } as StackNavigationOptions,
} as const;

/**
 * ✅ Platform-aware default
 */
export const DefaultTransition: StackNavigationOptions = Platform.select({
  ios: TransitionPresets.smoothFade,
  android: TransitionPresets.smoothFade,
})!;

