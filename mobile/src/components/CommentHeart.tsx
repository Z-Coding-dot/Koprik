import { Ionicons } from '@expo/vector-icons';
import { Pressable } from 'react-native';
import { useColors } from '../theme/tokens';
import { useSocialStore } from '../store/useSocialStore';
export function CommentHeart({ id }: { id: string }) {
  const colors = useColors();
  const liked = useSocialStore((s) => s.likedCommentIds.includes(id));
  const toggle = useSocialStore((s) => s.toggleCommentLike);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: liked }}
      accessibilityLabel={liked ? 'Unlike comment' : 'Like comment'}
      hitSlop={8}
      style={{ padding: 5 }}
      onPress={() => toggle(id)}
    >
      <Ionicons
        name={liked ? 'heart' : 'heart-outline'}
        size={19}
        color={liked ? '#FF3040' : colors.muted}
      />
    </Pressable>
  );
}
