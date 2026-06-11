import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

const OnboardingLayout = () => {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding-1" />
        <Stack.Screen name="onboarding-2" />
        <Stack.Screen name="onboarding-3" />
      </Stack>
    </>
  );
};

export default OnboardingLayout;
