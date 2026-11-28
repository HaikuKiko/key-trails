import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/core/ui/button';
import { Screen } from '@/core/ui/screen';
import { ThemedText } from '@/core/ui/themed-text';
import { Spacing } from '@/core/ui/theme';
import { friendlyConnectionMessage } from '@/core/app/connection';
import { useLiveSession } from '@/core/live/use-live-session';
import { tourOf } from '@/lib/tour-live';
import { TourHostLive } from '@/screens/tour-host-live';
import { TourStudentLive } from '@/screens/tour-student-live';

/** A live tour: shows the teacher's screen or the group's phone. */
export default function LiveSessionRoute() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const { state, applySession, applyParticipants, retry } = useLiveSession(code);

  if (state.status === 'loading') {
    return (
      <Screen>
        <ThemedText themeColor="textSecondary">Connecting…</ThemedText>
      </Screen>
    );
  }

  if (state.status === 'error') {
    return (
      <Screen>
        <View style={styles.message}>
          <ThemedText type="subtitle">Can&apos;t open this session</ThemedText>
          <ThemedText themeColor="textSecondary">{friendlyConnectionMessage(state.message)}</ThemedText>
        </View>
        <Button label="Try again" onPress={retry} />
        <Button
          label="Back"
          variant="secondary"
          onPress={() => router.replace({ pathname: '/join/[code]', params: { code: String(code) } })}
        />
      </Screen>
    );
  }

  const { session, participants, userId } = state;
  const tour = tourOf(session);

  if (!tour) {
    return (
      <Screen>
        <View style={styles.message}>
          <ThemedText type="subtitle">This isn&apos;t a tour</ThemedText>
          <ThemedText themeColor="textSecondary">Ask your teacher for the tour&apos;s code.</ThemedText>
        </View>
      </Screen>
    );
  }

  if (session.host_id === userId) {
    return (
      <TourHostLive
        tour={tour}
        session={session}
        participants={participants}
        onSession={applySession}
        onParticipants={applyParticipants}
      />
    );
  }

  const me = participants.find((p) => p.user_id === userId);

  if (!me) {
    return (
      <Screen>
        <View style={styles.message}>
          <ThemedText type="subtitle">You&apos;re not in this session</ThemedText>
          <ThemedText themeColor="textSecondary">
            Enter your name to join.
          </ThemedText>
        </View>
        <Button
          label="Join this session"
          onPress={() => router.replace({ pathname: '/join/[code]', params: { code: session.code } })}
        />
      </Screen>
    );
  }

  return <TourStudentLive tour={tour} session={session} me={me} />;
}

const styles = StyleSheet.create({
  message: {
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
});
