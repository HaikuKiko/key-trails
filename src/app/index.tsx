import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PRODUCT_NAME, PRODUCT_SENTENCE } from '@/constants/product';
import { Button } from '@/core/ui/button';
import { Screen } from '@/core/ui/screen';
import { ThemedText } from '@/core/ui/themed-text';
import { Spacing } from '@/core/ui/theme';

/** The start page: try a tour on one phone, watch the demo, or run a tour with a group. */
export default function HomeRoute() {
  return (
    <Screen>
      <View style={styles.intro}>
        <ThemedText type="title">{PRODUCT_NAME}</ThemedText>
        <ThemedText themeColor="textSecondary">{PRODUCT_SENTENCE}</ThemedText>
      </View>
      <Button label="📱 Try a tour on this phone" onPress={() => router.push('/tour-solo')} />
      <Button label="👀 Watch the demo" variant="secondary" onPress={() => router.push('/tour-demo')} />
      <Button label="🗺️ Run a tour with a group" variant="secondary" onPress={() => router.push('/tour')} />
      <Button label="📽️ Tour results" variant="secondary" onPress={() => router.push('/tour-results')} />
      <Button label="Join a tour with a code" variant="secondary" onPress={() => router.push('/join')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { gap: Spacing.two, paddingVertical: Spacing.four },
});
