import { WhatsAppColors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState, useRef } from 'react';
import { useMessage } from '@/hooks/useMessage';
import { formatDate } from '@/utils';
import MessageInput from '@/components/ui/Input/MessageInput';
import AudioPlayer from '@/components/ui/AudioPlayer/AudioPlayer';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  RefreshControl,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MessageServices from '@/services/MessageServices';

export default function ChatScreen() {
  const { id: chatId } = useLocalSearchParams();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const { data: message, isLoading, isError, refetch } = useMessage(chatId);
  const [messages, setMessages] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [discussion, setDiscussion] = useState({
    firstname: 'Utilisateur',
    avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
    lastname: '',
    online: false,
    lastSeen: new Date(),
  });

  useEffect(() => {
    if (!message) return;
    setMessages(message.messages || []);
    setDiscussion(
      message.recipient || {
        firstname: 'Utilisateur',
        lastname: '',
        avatar: 'https://cdn-icons-png.flaticon.com/512/147/147144.png',
        online: false,
        lastSeen: new Date(),
      }
    );
    setTimeout(() => scrollToBottom(), 100);
  }, [message]);

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (error) {
      console.error("Erreur lors du rafraîchissement:", error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleSendMessage = async ({ text, file }: { text?: string; file?: any }) => {
    try {
      if (!chatId) return;

      const formData = new FormData();
      formData.append("chatId", String(chatId));
      if (text) formData.append("text", text);
      if (file) {
        formData.append("file", {
          uri: file.uri,
          name: file.name,
          type: file.type,
        } as any);
      }

      const messageServices = new MessageServices();
      const response = await messageServices.sendMessage(formData);

      if (response?.message) {
        setMessages((prev) => [...prev, response?.message]);
        setTimeout(() => scrollToBottom(), 100);
      }
    } catch (error: any) {
      console.error("Erreur d'envoi :", error.message);
    }
  };

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#00A884" style={{ flex: 1 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <Image source={{ uri: discussion.avatar }} style={styles.avatar} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.name}>{`${discussion.firstname} ${discussion.lastname}`}</Text>
            <Text style={styles.status}>
              {discussion.online ? 'en ligne' : `vu ${formatDate(discussion?.lastSeen)}`}
            </Text>
          </View>

          <View style={styles.headerIcons}>
            <Ionicons name="videocam-outline" size={22} color="#fff" style={styles.icon} />
            <Ionicons name="call-outline" size={22} color="#fff" style={styles.icon} />
            <Ionicons name="ellipsis-vertical" size={20} color="#fff" />
          </View>
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item: any, index) => item?._id?.toString?.() ?? `${index}`}
          contentContainerStyle={{ padding: 10, flexGrow: 1 }}
          onContentSizeChange={scrollToBottom}
          onLayout={scrollToBottom}
          renderItem={({ item }: any) => (
            <View
              style={[
                styles.messageWrapper,
                item.isAuthor ? styles.rightAlign : styles.leftAlign,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  item.isAuthor ? styles.myMessage : styles.theirMessage,
                ]}
              >
                {/* 💬 Message texte */}
                {item.text ? (
                  <Text style={styles.messageText}>{item.text}</Text>
                ) : null}

                {item.fileUrl && item.fileType === 'image' && (
                  <Image
                    source={{ uri: item.fileUrl }}
                    style={{ width: 200, height: 200, borderRadius: 8, marginTop: 4 }}
                    resizeMode="cover"
                  />
                )}

                {item.fileUrl && item.fileType === 'audio' && (
                  <AudioPlayer audioUrl={item.fileUrl} isMyMessage={item.isAuthor} />
                )}

                <Text style={styles.time}>
                  {new Date(item.createdAt).toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Text>
              </View>
            </View>
          )}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#00A884"
              colors={["#00A884", "#25D366"]}
              progressBackgroundColor="#202C33"
              titleColor="#8696A0"
              title="Actualisation des messages..."
            />
          }
        />

        <MessageInput onSend={handleSendMessage} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: WhatsAppColors.background, marginBottom: 40 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2C34',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.3,
    borderBottomColor: WhatsAppColors.border,
  },
  backButton: { marginRight: 6 },
  avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
  headerTextContainer: { flex: 1 },
  name: { color: WhatsAppColors.text, fontWeight: '600', fontSize: 16 },
  status: { color: WhatsAppColors.tabInactive, fontSize: 12 },
  headerIcons: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginHorizontal: 8 },
  messageWrapper: { flexDirection: 'row', marginVertical: 4 },
  leftAlign: { justifyContent: 'flex-start' },
  rightAlign: { justifyContent: 'flex-end' },
  bubble: {
    paddingVertical: 8,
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
});