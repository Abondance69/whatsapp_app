import Discussions from '@/components/ui/discussion-list';
import { WhatsAppColors } from '@/constants/theme';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Discussions />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    flex: 1,
    backgroundColor: WhatsAppColors.background,
  },
  text: {
    color: 'red'
  }
});