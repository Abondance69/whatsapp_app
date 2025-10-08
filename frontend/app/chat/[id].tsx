import { WhatsAppColors } from '@/constants/theme';
import { discussions } from '@/data/discussions';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const discussion = discussions.find((d) => d.id === id);

  if (!discussion) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.error}>Discussion introuvable</Text>
        </View>
      </SafeAreaView>

    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        {/* ✅ HEADER WhatsApp */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Image source={{ uri: discussion.avatar }} style={styles.avatar} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.name}>{discussion.name}</Text>
            <Text style={styles.status}>en ligne</Text>
          </View>

          <View style={styles.headerIcons}>
            <Ionicons name="videocam-outline" size={22} color="#fff" style={styles.icon} />
            <Ionicons name="call-outline" size={22} color="#fff" style={styles.icon} />
            <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
          </View>
        </View>

        {/* ✅ LISTE DES MESSAGES */}
        <FlatList
          data={discussion.messages}
          keyExtractor={(msg) => msg.id.toString()}
          contentContainerStyle={{ padding: 10 }}
          renderItem={({ item }) => (
            <View
              style={[
                styles.messageWrapper,
                item.fromMe ? styles.rightAlign : styles.leftAlign,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  item.fromMe ? styles.myMessage : styles.theirMessage,
                ]}
              >
                <Text style={styles.messageText}>{item.text}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
            </View>
          )}
        />

        <View style={styles.inputBar}>
          <Ionicons name="happy-outline" size={26} color="#8696A0" />
          <TextInput
            placeholder="Message"
            placeholderTextColor="#8696A0"
            style={styles.input}
          />
          <Ionicons name="attach-outline" size={24} color="#8696A0" />
          <Ionicons name="camera-outline" size={24} color="#8696A0" />
          <TouchableOpacity style={styles.sendButton}>
            <Ionicons name="mic" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: WhatsAppColors.background, },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  error: { color: 'red', fontSize: 16 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2C34',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.3,
    borderBottomColor: WhatsAppColors.border,
    elevation: 4,
    borderWidth: 3,
    borderColor: WhatsAppColors.primary,
  },
  backButton: { marginRight: 6 },
  avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
  headerTextContainer: { flex: 1, color: "red" },
  name: { color: WhatsAppColors.text, fontWeight: '600', fontSize: 16 },
  status: { color: WhatsAppColors.tabInactive, fontSize: 12 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginHorizontal: 8 },

  // MESSAGES
  messageWrapper: { flexDirection: 'row', marginVertical: 4 },
  leftAlign: { justifyContent: 'flex-start' },
  rightAlign: { justifyContent: 'flex-end' },
  bubble: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    maxWidth: '75%',
  },
  myMessage: { backgroundColor: '#005C4B', borderTopRightRadius: 0 },
  theirMessage: { backgroundColor: '#202C33', borderTopLeftRadius: 0 },
  messageText: { color: '#E9EDEF', fontSize: 15 },
  time: {
    color: '#8696A0',
    fontSize: 11,
    alignSelf: 'flex-end',
    marginTop: 2,
  },

  // INPUT BAR
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2C34',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    marginHorizontal: 8,
    color: WhatsAppColors.text,
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: '#00A884',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
});
