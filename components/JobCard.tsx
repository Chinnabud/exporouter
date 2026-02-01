import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

const JobCard = ({ job, onPress }: any) => {
  // Premium teal-blue color palette for company logos
  const colors = [
    { bg: '#14b8a6', shadow: '#14b8a6' }, // teal-500
    { bg: '#0d9488', shadow: '#0d9488' }, // teal-600
    { bg: '#06b6d4', shadow: '#06b6d4' }, // cyan-500
    { bg: '#0ea5e9', shadow: '#0ea5e9' }, // sky-500
    { bg: '#3b82f6', shadow: '#3b82f6' }  // blue-500
  ];
  const colorIndex = job.company.length % colors.length;
  const color = colors[colorIndex];

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-white rounded-[2.5rem] overflow-hidden"
      style={{
        shadowColor: '#14b8a6',
        shadowOpacity: 0.2,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 10 }
      }}
    >
      {/* Card Body */}
      <View className="p-6">
        {/* Header with Logo and Bookmark */}
        <View className="flex-row justify-between items-start mb-5">
          <View className="flex-row items-center flex-1">
            <View
              className="w-16 h-16 rounded-3xl items-center justify-center relative overflow-hidden"
              style={{
                backgroundColor: color.bg,
                shadowColor: color.shadow,
                shadowOpacity: 0.5,
                shadowRadius: 16,
                shadowOffset: { width: 0, height: 8 }
              }}
            >
              <View className="absolute inset-0 bg-cyan-400 opacity-25" style={{ transform: [{ rotate: '45deg' }] }} />
              <View className="absolute inset-0 bg-blue-500 opacity-15" style={{ transform: [{ rotate: '-45deg' }] }} />
              <Text className="text-white font-black text-2xl z-10">{job.company.charAt(0)}</Text>
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-slate-900 text-xl font-black tracking-tight" numberOfLines={1}>
                {job.title}
              </Text>
              <Text className="text-slate-500 text-sm font-bold mt-1" numberOfLines={1}>
                {job.company}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            className="bg-teal-50 p-3 rounded-2xl border-2 border-teal-100"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.2,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 5 }
            }}
          >
            <Ionicons name="bookmark" size={22} color="#14b8a6" />
          </TouchableOpacity>
        </View>

        {/* Info Pills with Gradient */}
        <View className="flex-row items-center mb-6 flex-wrap gap-2">
          <View className="flex-row items-center bg-gradient-to-r from-teal-50 to-cyan-50 px-4 py-2.5 rounded-full border border-teal-200">
            <Ionicons name="location" size={16} color="#14b8a6" />
            <Text className="text-teal-700 text-xs ml-2 font-black">{job.location}</Text>
          </View>
          <View className="flex-row items-center bg-gradient-to-r from-cyan-50 to-blue-50 px-4 py-2.5 rounded-full border border-cyan-200">
            <Ionicons name="time" size={16} color="#06b6d4" />
            <Text className="text-cyan-700 text-xs ml-2 font-black">{job.type}</Text>
          </View>
        </View>

        {/* Salary and Action with Premium Button */}
        <View className="flex-row justify-between items-center pt-6 border-t-2 border-teal-50">
          <View>
            <Text className="text-slate-400 text-xs font-bold mb-2">💰 เงินเดือน</Text>
            <Text className="text-teal-600 font-black text-2xl">
              {job.salary.split(' ')[0]}{' '}
              <Text className="text-slate-400 font-bold text-sm">บาท</Text>
            </Text>
          </View>
          <TouchableOpacity
            className="bg-gradient-to-br from-teal-600 to-cyan-600 px-7 py-4 rounded-2xl flex-row items-center relative overflow-hidden"
            style={{
              shadowColor: '#14b8a6',
              shadowOpacity: 0.5,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 8 }
            }}
          >
            <View className="absolute inset-0 bg-blue-500 opacity-20" />
            <Text className="text-white font-black text-base mr-2 z-10">สมัครเลย</Text>
            <Ionicons name="arrow-forward" size={18} color="white" style={{ zIndex: 10 }} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default JobCard;