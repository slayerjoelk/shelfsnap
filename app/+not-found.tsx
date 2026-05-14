import { View, Text, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';

export default function NotFoundScreen() {
  return (
    <View className="flex-1 bg-slate-950 items-center justify-center px-8">
      <FontAwesome name="question-circle" size={64} color="#334155" />
      <Text className="text-white text-2xl font-bold mt-6">Page Not Found</Text>
      <Text className="text-slate-500 text-center mt-2">
        This screen doesn't exist.
      </Text>
      <Link href="/(tabs)" asChild>
        <Pressable className="mt-8 bg-shelf-500 px-6 py-3 rounded-xl active:opacity-80">
          <Text className="text-white font-semibold">Go Home</Text>
        </Pressable>
      </Link>
    </View>
  );
}
