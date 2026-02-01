import React, { useState } from 'react';
import { View, Text, SafeAreaView, FlatList, TextInput, TouchableOpacity, StatusBar, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import JobCard from 'components/JobCard';
import { jobs } from 'data/job';

// Categories for the filter pills
const CATEGORIES = ["ทั้งหมด", "Frontend", "Backend", "Mobile", "DevOps", "Design", "Data"];

const Index = () => {
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");
  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  // Responsive thresholds
  const isDesktop = width > 1024;
  const isTablet = width > 768;
  const isSmallPhone = width < 380;

  const numColumns = isDesktop ? 3 : isTablet ? 2 : 1;
  const gap = 20;
  const paddingHorizontal = 24;

  const maxContentWidth = 1152;
  const effectiveWidth = Math.min(width, maxContentWidth);
  const availableWidth = effectiveWidth - (paddingHorizontal * 2) - (gap * (numColumns - 1));
  const cardWidth = Math.floor(availableWidth / numColumns);

  const featuredCardWidth = isDesktop ? 420 : isTablet ? 360 : width * 0.88;

  const renderHeader = () => (
    <View className="pt-4 pb-4 w-full max-w-6xl mx-auto self-center">
      {/* Premium Top Bar with Gradient Accent */}
      <View className="px-6 mb-6">
        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center flex-1">
            <View
              className="w-16 h-16 bg-teal-600 rounded-3xl items-center justify-center relative overflow-hidden"
              style={{
                shadowColor: '#14b8a6',
                shadowOpacity: 0.5,
                shadowRadius: 16,
                shadowOffset: { width: 0, height: 8 }
              }}
            >
              <View className="absolute inset-0 bg-cyan-400 opacity-40" style={{ transform: [{ rotate: '45deg' }] }} />
              <View className="absolute inset-0 bg-blue-500 opacity-20" style={{ transform: [{ rotate: '-45deg' }] }} />
              <Text className="text-white font-black text-2xl z-10">C</Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-teal-600 text-xs font-black uppercase tracking-[0.15em]">
                ยินดีต้อนรับสู่
              </Text>
              <Text className="text-slate-900 text-2xl font-black tracking-tight" numberOfLines={1}>
                Chinabud
              </Text>
            </View>
          </View>
          <TouchableOpacity
            className="bg-gradient-to-br from-teal-50 to-cyan-50 p-4 rounded-3xl border-2 border-teal-100 relative ml-2"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.2,
              shadowRadius: 12,
              shadowOffset: { width: 0, height: 6 }
            }}
          >
            <Ionicons name="notifications" size={26} color="#14b8a6" />
            <View className="absolute top-2.5 right-2.5 w-3.5 h-3.5 bg-cyan-500 rounded-full border-2 border-white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Title with Gradient */}
      <View className="px-6 mb-8">
        <Text
          style={{ fontSize: isSmallPhone ? 36 : 48 }}
          className="font-black text-slate-900 leading-tight mb-3"
        >
          Chinabud{"\n"}
          <Text className="text-teal-600">Job Search</Text>
        </Text>
        <Text className="text-slate-500 text-lg font-semibold mt-1">
          🚀 ค้นพบโอกาสทองในฝันของคุณ
        </Text>
      </View>

      {/* Premium Search Bar with Gradient Border */}
      <View className="px-6 mb-10">
        <View className="relative">
          <View
            className="flex-row items-center bg-white h-18 px-6 rounded-[2rem] border-2 border-teal-100"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.2,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 10 }
            }}
          >
            <View className="bg-teal-50 p-2 rounded-full">
              <Ionicons name="search" size={24} color="#14b8a6" />
            </View>
            <TextInput
              placeholder="ค้นหางาน, บริษัท, ตำแหน่ง..."
              placeholderTextColor="#94a3b8"
              className="flex-1 ml-4 text-base text-slate-900 font-semibold"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            className="absolute right-2 top-2 bg-gradient-to-br from-teal-600 to-cyan-600 h-14 w-14 items-center justify-center rounded-[1.5rem]"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.5,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 6 }
            }}
          >
            <View className="absolute inset-0 bg-blue-500 opacity-20 rounded-[1.5rem]" />
            <Ionicons name="options" size={26} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Featured Jobs with Gradient Cards */}
      <View className="mb-10">
        <View className="flex-row justify-between items-center px-6 mb-6">
          <View>
            <Text className="text-3xl font-black text-slate-900">งานแนะนำ</Text>
            <Text className="text-teal-600 text-base font-bold mt-1">✨ คัดสรรพิเศษเพื่อคุณ</Text>
          </View>
          <TouchableOpacity className="bg-gradient-to-r from-teal-50 to-cyan-50 px-6 py-3 rounded-full border-2 border-teal-200">
            <Text className="text-teal-700 font-black text-sm">ดูทั้งหมด →</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 24, paddingRight: 24 }}
          snapToInterval={featuredCardWidth + 20}
          decelerationRate="fast"
        >
          {jobs.slice(0, 4).map((job, index) => {
            const colors = [
              { bg: '#0d9488', accent: '#06b6d4', glow: '#14b8a6' },
              { bg: '#0ea5e9', accent: '#6366f1', glow: '#3b82f6' },
              { bg: '#14b8a6', accent: '#10b981', glow: '#14b8a6' },
              { bg: '#6366f1', accent: '#8b5cf6', glow: '#6366f1' }
            ];
            const color = colors[index % colors.length];

            return (
              <TouchableOpacity
                key={`featured-${job.id}`}
                onPress={() => router.push(`/job/${job.id}`)}
                style={{
                  width: featuredCardWidth,
                  shadowColor: color.glow,
                  shadowOpacity: 0.4,
                  shadowRadius: 24,
                  shadowOffset: { width: 0, height: 12 }
                }}
                className="mr-5 rounded-[2.5rem] overflow-hidden"
              >
                <View className="h-64 p-6 justify-between relative" style={{ backgroundColor: color.bg }}>
                  {/* Enhanced Decorative Elements */}
                  <View className="absolute -right-12 -top-12 w-48 h-48 rounded-full" style={{ backgroundColor: color.accent, opacity: 0.3 }} />
                  <View className="absolute -left-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full" />
                  <View className="absolute right-10 bottom-10 w-24 h-24 bg-white/5 rounded-full" />

                  <View className="flex-row justify-between items-start z-10">
                    <View className="bg-white/30 p-4 rounded-3xl backdrop-blur-lg">
                      <Ionicons name="briefcase" size={32} color="white" />
                    </View>
                    <View className="bg-white/35 px-5 py-2.5 rounded-full backdrop-blur-sm">
                      <Text className="text-white text-xs font-black uppercase tracking-[0.1em]">
                        {job.type}
                      </Text>
                    </View>
                  </View>

                  <View className="z-10">
                    <Text className="text-white text-2xl font-black mb-2 tracking-tight" numberOfLines={2}>
                      {job.title}
                    </Text>
                    <Text className="text-white/95 text-lg font-bold mb-4" numberOfLines={1}>
                      {job.company}
                    </Text>

                    <View className="flex-row items-center justify-between mt-2 pt-5 border-t-2 border-white/25">
                      <View>
                        <Text className="text-white/90 text-xs font-bold mb-1.5">💰 เงินเดือน</Text>
                        <Text className="text-white font-black text-2xl">
                          {job.salary.split(' ')[0]}
                        </Text>
                      </View>
                      <View className="flex-row items-center bg-white/25 px-4 py-2.5 rounded-full backdrop-blur-sm">
                        <Ionicons name="location" size={16} color="white" />
                        <Text className="text-white text-sm font-bold ml-2">{job.location}</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Category Filter Pills with Gradient */}
      <View className="mb-8">
        <Text className="px-6 text-slate-900 text-xl font-black mb-5">หมวดหมู่งาน</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item}
          contentContainerStyle={{ paddingLeft: 24, paddingRight: 24 }}
          renderItem={({ item }) => {
            const isActive = activeCategory === item;
            return (
              <TouchableOpacity
                onPress={() => setActiveCategory(item)}
                className="mr-3"
                style={isActive ? {
                  shadowColor: '#14b8a6',
                  shadowOpacity: 0.4,
                  shadowRadius: 16,
                  shadowOffset: { width: 0, height: 6 }
                } : {}}
              >
                <View className={`px-7 py-3.5 rounded-2xl ${isActive ? 'bg-gradient-to-r from-teal-600 to-cyan-600' : 'bg-white border-2 border-teal-100'}`}>
                  <Text className={`font-black text-base ${isActive ? 'text-white' : 'text-slate-700'}`}>
                    {item}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Recent Jobs Title */}
      <View className="px-6 mb-5 flex-row justify-between items-center">
        <View>
          <Text className="text-3xl font-black text-slate-900">งานล่าสุด</Text>
          <Text className="text-teal-600 text-base font-bold mt-1">
            📋 พบ {jobs.length} ตำแหน่งงาน
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gradient-to-br from-teal-50 to-cyan-50 items-center">
      <SafeAreaView className="flex-1 w-full items-center">
        <StatusBar barStyle="dark-content" backgroundColor="#f0fdfa" />

        <View className="flex-1 w-full max-w-6xl">
          <FlatList
            key={numColumns}
            data={jobs}
            numColumns={numColumns}
            keyExtractor={(item) => item.id.toString()}
            columnWrapperStyle={numColumns > 1 ? { gap, paddingHorizontal } : undefined}
            renderItem={({ item }) => (
              <View
                style={numColumns > 1 ? { width: cardWidth, marginBottom: 20 } : undefined}
                className={numColumns === 1 ? 'px-6 mb-5' : ''}
              >
                <JobCard job={item} onPress={() => router.push(`/job/${item.id}`)} />
              </View>
            )}
            ListHeaderComponent={renderHeader}
            contentContainerStyle={{ paddingBottom: 60 }}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Index;
