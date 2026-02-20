import { Text, View } from 'react-native';

export default function About() {
  return (
    <View className="flex gap-2">
      <Text className="text-center text-xl font-semibold">About</Text>
      <Text className="text-2xl text-red-500">
        This is just a boiler plate for nativewind and expo with src folder structure
      </Text>
    </View>
  );
}
