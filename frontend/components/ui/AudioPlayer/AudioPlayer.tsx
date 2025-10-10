import React, { useState, useEffect, useRef } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";

interface AudioPlayerProps {
  audioUrl: string;
  isMyMessage?: boolean;
}

export default function AudioPlayer({ audioUrl, isMyMessage = false }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const sound = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    loadAudio();
    return () => {
      unloadAudio();
    };
  }, [audioUrl]);

  const loadAudio = async () => {
    try {
      setIsLoading(true);
      
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
      });

      const { sound: audioSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: false },
        onPlaybackStatusUpdate
      );
      
      sound.current = audioSound;
      setIsLoading(false);
    } catch (error) {
      console.error("Erreur chargement audio:", error);
      setIsLoading(false);
    }
  };

  const unloadAudio = async () => {
    if (sound.current) {
      try {
        await sound.current.unloadAsync();
        sound.current = null;
      } catch (error) {
        console.error("Erreur déchargement audio:", error);
      }
    }
  };

  const onPlaybackStatusUpdate = (status: any) => {
    if (status.isLoaded) {
      setDuration(status.durationMillis || 0);
      setPosition(status.positionMillis || 0);
      setIsPlaying(status.isPlaying);

      if (status.didJustFinish) {
        setIsPlaying(false);
        setPosition(0);
        if (sound.current) {
          sound.current.setPositionAsync(0);
        }
      }
    }
  };

  const playPauseAudio = async () => {
    try {
      if (!sound.current) return;

      if (isPlaying) {
        await sound.current.pauseAsync();
      } else {
        if (position >= duration - 100) {
          await sound.current.setPositionAsync(0);
        }
        await sound.current.playAsync();
      }
    } catch (error) {
      console.error("Erreur lecture audio:", error);
    }
  };

  const onSliderValueChange = async (value: number) => {
    if (sound.current) {
      try {
        await sound.current.setPositionAsync(value);
      } catch (error) {
        console.error("Erreur changement position:", error);
      }
    }
  };

  const formatTime = (millis: number) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <View style={[styles.container, isMyMessage ? styles.myMessage : styles.theirMessage]}>
      <TouchableOpacity 
        onPress={playPauseAudio} 
        style={[
          styles.playButton,
          isMyMessage ? styles.playButtonMy : styles.playButtonTheir
        ]}
        disabled={isLoading}
      >
        {isLoading ? (
          <Ionicons name="hourglass" size={20} color={isMyMessage ? "#fff" : "#00A884"} />
        ) : (
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={20}
            color={isMyMessage ? "#fff" : "#00A884"}
          />
        )}
      </TouchableOpacity>

      <View style={styles.audioInfo}>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={position}
          onSlidingComplete={onSliderValueChange}
          minimumTrackTintColor={isMyMessage ? "#fff" : "#00A884"}
          maximumTrackTintColor={isMyMessage ? "#ffffff60" : "#8696A060"}
          thumbTintColor={isMyMessage ? "#fff" : "#00A884"}
          disabled={isLoading}
        />
        
        <View style={styles.timeContainer}>
          <Text style={[styles.timeText, { color: isMyMessage ? "#E9EDEF" : "#8696A0" }]}>
            {formatTime(position)}
          </Text>
          <Text style={[styles.timeText, { color: isMyMessage ? "#ffffff80" : "#8696A080" }]}>
            {" / "}
          </Text>
          <Text style={[styles.timeText, { color: isMyMessage ? "#ffffff80" : "#8696A080" }]}>
            {formatTime(duration)}
          </Text>
        </View>
      </View>

      {/* Icône micro */}
      <View style={styles.micIcon}>
        <Ionicons 
          name="mic" 
          size={18} 
          color={isMyMessage ? "#ffffff60" : "#8696A060"} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 8,
    minWidth: 220,
    maxWidth: 280,
  },
  myMessage: {
    backgroundColor: "transparent",
  },
  theirMessage: {
    backgroundColor: "transparent",
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  playButtonMy: {
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  playButtonTheir: {
    backgroundColor: "rgba(0,168,132,0.15)",
  },
  audioInfo: {
    flex: 1,
  },
  slider: {
    width: "100%",
    height: 24,
    marginTop: -4,
  },
  timeContainer: {
    flexDirection: "row",
    marginTop: -6,
    marginLeft: 2,
  },
  timeText: {
    fontSize: 11,
  },
  micIcon: {
    marginLeft: 6,
  },
});