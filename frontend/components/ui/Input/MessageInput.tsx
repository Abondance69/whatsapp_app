import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  Text,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { Audio } from "expo-av";
import { WhatsAppColors } from "@/constants/theme";

export default function MessageInput({ onSend }: any) {
  const [text, setText] = useState("");
  const [inputHeight, setInputHeight] = useState(40);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const recording = useRef<Audio.Recording | null>(null);
  const recordingInterval = useRef<ReturnType<typeof setInterval> | null>(null);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const handleSend = () => {
    if (!text.trim()) return;
    onSend({ text });
    setText("");
    setInputHeight(40);
  };

  const handleCamera = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission refusée",
          "Nous avons besoin de la permission pour accéder à la caméra"
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled && result.assets[0]) {
        const file = {
          uri: result.assets[0].uri,
          name: `photo_${Date.now()}.jpg`,
          type: "image/jpeg",
        };
        onSend({ file });
      }
    } catch (error) {
      console.error("Erreur caméra:", error);
      Alert.alert("Erreur", "Impossible d'ouvrir la caméra");
    }
  };

  const handleAttach = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const file = {
          uri: asset.uri,
          name: asset.name,
          type: asset.mimeType || "application/octet-stream",
        };
        onSend({ file });
      }
    } catch (error) {
      console.error("Erreur document picker:", error);
      Alert.alert("Erreur", "Impossible de sélectionner le fichier");
    }
  };

  const startRecording = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission refusée",
          "Nous avons besoin de la permission pour enregistrer de l'audio"
        );
        return;
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      recording.current = newRecording;
      setIsRecording(true);
      setRecordingDuration(0);

      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();

      recordingInterval.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Erreur démarrage enregistrement:", error);
      Alert.alert("Erreur", "Impossible de démarrer l'enregistrement");
    }
  };

  const stopRecording = async () => {
    try {
      if (!recording.current) return;

      setIsRecording(false);
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }

      await recording.current.stopAndUnloadAsync();
      const uri = recording.current.getURI();

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();

      if (uri) {
        const file = {
          uri,
          name: `audio_${Date.now()}.m4a`,
          type: "audio/m4a",
        };
        onSend({ file });
      }

      recording.current = null;
      setRecordingDuration(0);
    } catch (error) {
      console.error("Erreur arrêt enregistrement:", error);
      Alert.alert("Erreur", "Impossible d'arrêter l'enregistrement");
    }
  };

  const cancelRecording = async () => {
    try {
      if (!recording.current) return;

      setIsRecording(false);
      if (recordingInterval.current) {
        clearInterval(recordingInterval.current);
      }

      await recording.current.stopAndUnloadAsync();

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();

      recording.current = null;
      setRecordingDuration(0);
    } catch (error) {
      console.error("Erreur annulation enregistrement:", error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <View style={styles.container}>
      {isRecording ? (
        <Animated.View
          style={[
            styles.recordingBar,
            {
              transform: [
                {
                  translateX: slideAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [500, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <TouchableOpacity onPress={cancelRecording} style={styles.cancelButton}>
            <Ionicons name="trash-outline" size={24} color="#FF3B30" />
          </TouchableOpacity>

          <View style={styles.recordingInfo}>
            <View style={styles.recordingDot} />
            <Text style={styles.recordingTime}>{formatDuration(recordingDuration)}</Text>
            <Text style={styles.slideText}>← Glissez pour annuler</Text>
          </View>

          <TouchableOpacity onPress={stopRecording} style={styles.sendButton}>
            <Ionicons name="send" size={20} color="#fff" />
          </TouchableOpacity>
        </Animated.View>
      ) : (
        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.iconButton}>
            <Ionicons name="happy-outline" size={26} color="#8696A0" />
          </TouchableOpacity>

          <View style={[styles.inputContainer, { minHeight: 40, maxHeight: 100 }]}>
            <TextInput
              placeholder="Message"
              placeholderTextColor="#8696A0"
              style={[styles.input, { height: Math.max(40, Math.min(inputHeight + 16, 100)) }]}
              value={text}
              onChangeText={setText}
              multiline
              onContentSizeChange={(e) => {
                setInputHeight(e.nativeEvent.contentSize.height);
              }}
              blurOnSubmit={false}
              textAlignVertical="center"
            />
          </View>

          {text.trim() ? (
            <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
              <Ionicons name="send" size={20} color="#fff" />
            </TouchableOpacity>
          ) : (
            <View style={styles.actionsContainer}>
              <TouchableOpacity style={styles.iconButton} onPress={handleAttach}>
                <Ionicons name="attach-outline" size={24} color="#8696A0" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton} onPress={handleCamera}>
                <Ionicons name="camera-outline" size={24} color="#8696A0" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.micButton} onPress={startRecording}>
                <Ionicons name="mic" size={22} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#1F2C34",
    paddingBottom: Platform.OS === "ios" ? 20 : 6,
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  recordingBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 12,
    backgroundColor: "#1F2C34",
  },
  cancelButton: {
    padding: 8,
  },
  recordingInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#FF3B30",
    marginRight: 8,
  },
  recordingTime: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 12,
  },
  slideText: {
    color: "#8696A0",
    fontSize: 14,
  },
  iconButton: {
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flex: 1,
    backgroundColor: "#2A3942",
    borderRadius: 22,
    paddingHorizontal: 14,
    marginHorizontal: 6,
    justifyContent: "center",
  },
  input: {
    color: WhatsAppColors.text,
    fontSize: 16,
    lineHeight: 20,
    maxHeight: 100,
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  sendButton: {
    backgroundColor: "#00A884",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 2,
  },
  micButton: {
    backgroundColor: "#00A884",
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 2,
  },
});