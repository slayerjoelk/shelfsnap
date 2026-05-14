import { useState, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Image,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import * as ImageManipulator from 'expo-image-manipulator';
import { useInventory } from '@/lib/useInventory';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Other');
  const [quantity, setQuantity] = useState('1');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const cameraRef = useRef<CameraView>(null);
  const router = useRouter();
  const { addItem, categories } = useInventory();

  if (!permission) return <View className="flex-1 bg-slate-950" />;

  if (!permission.granted) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center px-8">
        <FontAwesome name="camera" size={48} color="#334155" />
        <Text className="text-white text-xl font-bold mt-6">Camera Access</Text>
        <Text className="text-slate-400 text-center mt-2">
          We need camera access to scan and catalog your items.
        </Text>
        <Pressable
          onPress={requestPermission}
          className="mt-6 bg-shelf-500 px-6 py-3 rounded-xl active:opacity-80"
        >
          <Text className="text-white font-semibold">Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    const pic = await cameraRef.current.takePictureAsync({ quality: 0.8 });
    if (pic?.uri) {
      // Compress
      const compressed = await ImageManipulator.manipulateAsync(
        pic.uri,
        [{ resize: { width: 800 } }],
        { compress: 0.7, format: ImageManipulator.SaveFormat.JPEG }
      );
      setPhoto(compressed.uri);
    }
  };

  const saveItem = async () => {
    if (!name.trim()) {
      Alert.alert('Missing Name', 'Please enter an item name.');
      return;
    }
    await addItem({
      name: name.trim(),
      category,
      quantity: parseInt(quantity) || 1,
      location: location.trim() || undefined,
      notes: notes.trim() || undefined,
      imageUri: photo || undefined,
      createdAt: new Date().toISOString(),
    });
    router.back();
  };

  if (photo) {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 bg-slate-950"
      >
        <ScrollView className="flex-1">
          <View className="px-4 pt-4">
            <Pressable
              onPress={() => setPhoto(null)}
              className="self-start flex-row items-center mb-4 active:opacity-70"
            >
              <FontAwesome name="arrow-left" size={18} color="#94a3b8" />
              <Text className="text-slate-400 ml-2">Retake Photo</Text>
            </Pressable>

            <Image
              source={{ uri: photo }}
              className="w-full h-56 rounded-2xl bg-slate-800"
              resizeMode="cover"
            />

            <View className="mt-4 space-y-3">
              <View className="bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
                <Text className="text-slate-500 text-xs mb-1">ITEM NAME *</Text>
                <TextInput
                  placeholder="e.g. Organic Almond Butter"
                  placeholderTextColor="#475569"
                  value={name}
                  onChangeText={setName}
                  className="text-white text-lg font-semibold"
                  autoFocus
                />
              </View>

              <View className="bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
                <Text className="text-slate-500 text-xs mb-1">CATEGORY</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View className="flex-row gap-2 py-1">
                    {categories.map((cat) => (
                      <Pressable
                        key={cat}
                        onPress={() => setCategory(cat)}
                        className={`px-4 py-2 rounded-full border ${
                          category === cat
                            ? 'bg-shelf-500 border-shelf-500'
                            : 'bg-slate-800 border-slate-600'
                        }`}
                      >
                        <Text
                          className={`text-sm font-medium ${
                            category === cat ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          {cat}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </ScrollView>
              </View>

              <View className="flex-row gap-3">
                <View className="flex-1 bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
                  <Text className="text-slate-500 text-xs mb-1">QUANTITY</Text>
                  <TextInput
                    placeholder="1"
                    placeholderTextColor="#475569"
                    value={quantity}
                    onChangeText={setQuantity}
                    keyboardType="number-pad"
                    className="text-white text-base"
                  />
                </View>
                <View className="flex-1 bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
                  <Text className="text-slate-500 text-xs mb-1">LOCATION</Text>
                  <TextInput
                    placeholder="Pantry A3"
                    placeholderTextColor="#475569"
                    value={location}
                    onChangeText={setLocation}
                    className="text-white text-base"
                  />
                </View>
              </View>

              <View className="bg-slate-850 rounded-xl px-4 py-3 border border-slate-700/50">
                <Text className="text-slate-500 text-xs mb-1">NOTES</Text>
                <TextInput
                  placeholder="Expiry date, brand, etc."
                  placeholderTextColor="#475569"
                  value={notes}
                  onChangeText={setNotes}
                  multiline
                  numberOfLines={3}
                  className="text-white text-base"
                  textAlignVertical="top"
                />
              </View>
            </View>

            <Pressable
              onPress={saveItem}
              className="mt-6 mb-8 bg-shelf-500 py-4 rounded-xl items-center active:opacity-80"
            >
              <Text className="text-white font-bold text-lg">Save to Inventory</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  return (
    <View className="flex-1 bg-black">
      <CameraView ref={cameraRef} className="flex-1" facing={facing}>
        <View className="flex-1 justify-between">
          <View className="flex-row justify-between items-center p-6 pt-12">
            <Pressable
              onPress={() => router.back()}
              className="w-10 h-10 bg-black/40 rounded-full items-center justify-center"
            >
              <FontAwesome name="times" size={20} color="#fff" />
            </Pressable>
            <Pressable
              onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
              className="w-10 h-10 bg-black/40 rounded-full items-center justify-center"
            >
              <FontAwesome name="refresh" size={20} color="#fff" />
            </Pressable>
          </View>

          <View className="items-center pb-8">
            <Text className="text-white/70 text-sm mb-4">Center item in frame</Text>
            <Pressable
              onPress={takePhoto}
              className="w-20 h-20 rounded-full border-4 border-white/80 bg-white/20 items-center justify-center active:scale-95"
            >
              <View className="w-16 h-16 rounded-full bg-white" />
            </Pressable>
          </View>
        </View>
      </CameraView>
    </View>
  );
}
