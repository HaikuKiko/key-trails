import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/core/ui/button';
import { Screen } from '@/core/ui/screen';
import { ThemedText } from '@/core/ui/themed-text';
import { PRODUCT_NAME, RETENTION_DAYS } from '@/constants/product';
import { Spacing } from '@/core/ui/theme';

/** The privacy page, in plain English. */
export default function PrivacyRoute() {
  return (
    <Screen>
      <ThemedText type="subtitle">Privacy</ThemedText>
      <ThemedText themeColor="textSecondary">
        {PRODUCT_NAME} runs walking tours for groups. We keep as little as possible, and only to run your tours.
      </ThemedText>

      <Part title="What we store">
        <Line>The group name you type when you join (for example &quot;Team Mai&quot;), and which tour you joined.</Line>
        <Line>Your group&apos;s work: the text you write, and the photos and recordings you add at each stop.</Line>
        <Line>
          A random ID that your browser keeps, so that you stay in the tour if you reload the page. It is not linked to
          your name in any other way.
        </Line>
        <Line>If you use the contact page: your email address and your message.</Line>
      </Part>

      <Part title="Your location">
        <Line>Your phone uses its location only while a tour is running, to open each stop when you get there.</Line>
        <Line>
          Adult groups never send their location: the teacher only sees which stops a group has done.
        </Line>
        <Line>
          Groups marked under 18 share only their newest place with the supervising adults (no trail). It is deleted
          when the tour ends.
        </Line>
      </Part>

      <Part title="Who can see it">
        <Line>Only the teacher who ran the tour and the groups in that tour.</Line>
        <Line>Photos and recordings are in private storage: there are no public links.</Line>
        <Line>The solo try-out keeps everything on your phone only. Nothing is sent.</Line>
      </Part>

      <Part title="Where it is kept">
        <Line>In a Supabase database in the European Union (Paris, France).</Line>
        <Line>
          The website is delivered by Cloudflare. Like every website, these services keep short technical logs (such as
          IP addresses) for security and to keep things running.
        </Line>
      </Part>

      <Part title="How long">
        <Line>Tours, and the group names in them, are deleted automatically after {RETENTION_DAYS} days.</Line>
        <Line>Contact messages are kept until we have answered them, or until you ask us to delete them.</Line>
      </Part>

      <Part title="Deleting your data, or asking a question">
        <Line>
          Use the contact page. Tell us the tour code and your group name, and we will delete your work as soon as we
          can (and always within a month).
        </Line>
      </Part>

      <View style={styles.buttons}>
        <Button label="Contact us" onPress={() => router.push('/contact')} />
        <Button
          label="Back"
          variant="secondary"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      </View>
    </Screen>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.part}>
      <ThemedText type="smallBold">{title}</ThemedText>
      {children}
    </View>
  );
}

function Line({ children }: { children: ReactNode }) {
  return (
    <View style={styles.line}>
      <ThemedText themeColor="textSecondary">•</ThemedText>
      <ThemedText style={styles.lineText}>{children}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  part: {
    gap: Spacing.one,
  },
  line: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  lineText: {
    flex: 1,
  },
  buttons: {
    gap: Spacing.two,
  },
});
