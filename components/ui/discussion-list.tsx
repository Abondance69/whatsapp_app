import { WhatsAppColors } from '@/constants/theme';
import React from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { discussions } from '../../data/discussions';
import { formatDate } from '../../utils/index';

export default function Discussions() {
  return (
    <View style={styles.container}>
      <FlatList
        data={discussions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => console.log('pressed', item.id)}
          >
            <Image source={{ uri: item.avatar }} style={styles.avatar} />

            <View style={styles.textContainer}>
              <View style={styles.row}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.date}>{formatDate(item.date)}</Text>
              </View>
              <Text numberOfLines={1} style={styles.message}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WhatsAppColors.background,
    paddingHorizontal: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 26,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    borderBottomColor: WhatsAppColors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    color: WhatsAppColors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  date: {
    color: WhatsAppColors.tabInactive,
    fontSize: 13,
  },
  message: {
    color: WhatsAppColors.tabInactive,
    marginTop: 2,
    fontSize: 14,
  },
  separator: {
    height: 0.5,
    backgroundColor: WhatsAppColors.border,
  },
});
