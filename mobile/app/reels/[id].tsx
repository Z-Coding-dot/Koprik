import { useLocalSearchParams } from 'expo-router';
import { ReelsScreen } from '../../src/components/reels/ReelsScreen';

export default function ReelViewer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ReelsScreen initialId={id} />;
}
