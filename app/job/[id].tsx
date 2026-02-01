import { jobs } from 'data/job';
import { useLocalSearchParams, router } from 'expo-router';
import { View, Text, SafeAreaView, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const JobDetails = () => {
  const { id } = useLocalSearchParams();
  const job = jobs.find((j) => j.id.toString() === id);

  if (!job) {
    return (
      <SafeAreaView className="flex-1 bg-teal-50">
        <View className="flex-1 items-center justify-center p-6">
          <Ionicons name="alert-circle-outline" size={64} color="#14b8a6" />
          <Text className="text-xl font-bold text-slate-900 mt-4">ไม่พบงานนี้</Text>
          <TouchableOpacity
            onPress={() => router.back()}
            className="mt-6 bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-3 rounded-full"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.4,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 }
            }}
          >
            <Text className="text-white font-bold">กลับไปหน้าแรก</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const colors = [
    { bg: 'bg-teal-500', hex: '#14b8a6' },
    { bg: 'bg-cyan-500', hex: '#06b6d4' },
    { bg: 'bg-blue-500', hex: '#3b82f6' },
    { bg: 'bg-teal-600', hex: '#0d9488' },
    { bg: 'bg-sky-500', hex: '#0ea5e9' }
  ];
  const colorIndex = job.company.length % colors.length;
  const color = colors[colorIndex];

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-teal-50 to-cyan-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f0fdfa" />

      {/* Enhanced Navigation Bar */}
      <View className="flex-row justify-between items-center px-6 py-4">
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-white p-3 rounded-2xl border-2 border-teal-100"
          style={{
            shadowColor: '#14b8a6',
            shadowOpacity: 0.15,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 }
          }}
        >
          <Ionicons name="chevron-back" size={24} color="#0d9488" />
        </TouchableOpacity>
        <View>
          <Text className="text-xs text-teal-600 font-bold text-center">Chinabud</Text>
          <Text className="text-lg font-black text-slate-900">รายละเอียดงาน</Text>
        </View>
        <TouchableOpacity
          className="bg-white p-3 rounded-2xl border-2 border-teal-100"
          style={{
            shadowColor: '#14b8a6',
            shadowOpacity: 0.15,
            shadowRadius: 10,
            shadowOffset: { width: 0, height: 4 }
          }}
        >
          <Ionicons name="share-outline" size={24} color="#0d9488" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Premium Hero Section */}
        <View className="items-center px-6 pt-6 pb-8">
          <View
            className={`w-28 h-28 ${color.bg} rounded-[2rem] items-center justify-center relative overflow-hidden mb-6`}
            style={{
              shadowColor: color.hex,
              shadowOpacity: 0.5,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 10 }
            }}
          >
            <View className="absolute inset-0 bg-cyan-400 opacity-30" style={{ transform: [{ rotate: '45deg' }] }} />
            <View className="absolute inset-0 bg-blue-500 opacity-20" style={{ transform: [{ rotate: '-45deg' }] }} />
            <Text className="text-white font-black text-5xl z-10">{job.company.charAt(0)}</Text>
          </View>
          <Text className="text-3xl font-black text-slate-900 text-center mb-2 tracking-tight">{job.title}</Text>
          <Text className="text-teal-600 text-xl font-bold mb-8">{job.company}</Text>

          {/* Enhanced Info Pills */}
          <View className="flex-row justify-center flex-wrap gap-3">
            <View className="bg-gradient-to-r from-teal-50 to-cyan-50 px-6 py-3 rounded-full border-2 border-teal-200 flex-row items-center">
              <Ionicons name="location" size={18} color="#14b8a6" />
              <Text className="text-teal-700 font-black ml-2 text-sm">{job.location}</Text>
            </View>
            <View className="bg-gradient-to-r from-cyan-50 to-blue-50 px-6 py-3 rounded-full border-2 border-cyan-200 flex-row items-center">
              <Ionicons name="time" size={18} color="#06b6d4" />
              <Text className="text-cyan-700 font-black ml-2 text-sm">{job.type}</Text>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-6">
          {/* Premium Salary Card with Gradient */}
          <View
            className="bg-gradient-to-br from-teal-700 to-cyan-700 p-7 rounded-[2rem] flex-row justify-between items-center mb-8 relative overflow-hidden"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.4,
              shadowRadius: 20,
              shadowOffset: { width: 0, height: 10 }
            }}
          >
            <View className="absolute -right-10 -top-10 w-40 h-40 bg-cyan-400 opacity-20 rounded-full" />
            <View className="absolute -left-10 -bottom-10 w-40 h-40 bg-blue-500 opacity-15 rounded-full" />
            <View className="z-10">
              <Text className="text-teal-200 text-xs font-black uppercase tracking-[0.1em] mb-2">💰 เงินเดือนต่อเดือน</Text>
              <Text className="text-white text-3xl font-black">{job.salary}</Text>
            </View>
            <View className="bg-white/20 p-4 rounded-3xl backdrop-blur-sm z-10">
              <Ionicons name="wallet" size={32} color="white" />
            </View>
          </View>

          {/* Description with Modern Styling */}
          <View className="mb-8">
            <Text className="text-2xl font-black text-slate-900 mb-5">📝 รายละเอียดงาน</Text>
            <View className="bg-white p-6 rounded-[2rem] border-2 border-teal-100">
              <Text className="text-slate-600 text-base leading-7 font-medium">
                {job.description}
              </Text>
            </View>
          </View>

          {/* Requirements with Enhanced Design */}
          <View className="mb-8">
            <Text className="text-2xl font-black text-slate-900 mb-5">✅ คุณสมบัติที่ต้องการ</Text>
            <View className="bg-white p-6 rounded-[2rem] border-2 border-teal-100">
              {job.requirements.map((req, index) => (
                <View key={index} className="flex-row items-start mb-4 last:mb-0">
                  <View className="mt-2 w-2 h-2 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 mr-4" />
                  <Text className="flex-1 text-slate-600 text-base leading-6 font-medium">{req}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Premium Footer Apply Button */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg px-6 pt-5 pb-8 border-t-2 border-teal-100"
        style={{
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 30,
          shadowOffset: { width: 0, height: -10 }
        }}
      >
        <View className="flex-row gap-4">
          <TouchableOpacity
            className="w-16 h-16 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl border-2 border-teal-200 items-center justify-center"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.2,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 4 }
            }}
          >
            <Ionicons name="bookmark" size={26} color="#14b8a6" />
          </TouchableOpacity>
          <TouchableOpacity
            className="flex-1 bg-gradient-to-br from-teal-600 to-cyan-600 h-16 rounded-2xl items-center justify-center relative overflow-hidden"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.5,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 8 }
            }}
          >
            <View className="absolute inset-0 bg-blue-500 opacity-20" />
            <Text className="text-white font-black text-xl z-10">สมัครงานเลย 🚀</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default JobDetails;