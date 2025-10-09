// components/ui/Input/MessageInput.tsx
import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WhatsAppColors } from "@/constants/theme";

export default function MessageInput({ onSend }: any) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend({ text }); // ✅ passe bien la valeur
    setText("");
  };

  return (
    <View style={styles.inputBar}>
      <Ionicons name="happy-outline" size={26} color="#8696A0" />
      <TextInput
        placeholder="Message"
        placeholderTextColor="#8696A0"
        style={styles.input}
        value={text}
        onChangeText={setText}
        multiline
      />
      <Ionicons name="attach-outline" size={24} color="#8696A0" />
      <Ionicons name="camera-outline" size={24} color="#8696A0" />
      <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
        <Ionicons name="send" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1F2C34",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    marginHorizontal: 8,
    color: WhatsAppColors.text,
    fontSize: 15,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: "#00A884",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },
});
