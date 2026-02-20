import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView className="flex-1">
      <View className="flex items-center justify-center">
        <Link href="/" className="mb-4 rounded-md bg-blue-500 p-2">
          <Text className="text-white">Home</Text>
        </Link>
        <Link href="/(tabs)/about" className="mb-4 rounded-md bg-blue-500 p-2">
          <Text className="text-white">About</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
}
