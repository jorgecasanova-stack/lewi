import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Audio } from 'expo-av';

export default function App() {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [audioUri, setAudioUri] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  async function startRecording() {
    const permission = await Audio.requestPermissionsAsync();
    if (!permission.granted) return;

    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });

    const result = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
    setRecording(result.recording);
    setIsRecording(true);
  }

  async function stopRecording() {
    if (!recording) return;
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setAudioUri(uri);
    setRecording(null);
    setIsRecording(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.logo}>Lewi</Text>
        <Text style={styles.subtitle}>Notas editoriales por voz</Text>
      </View>

      <TouchableOpacity
        style={[styles.recordButton, isRecording && styles.recording]}
        onPress={isRecording ? stopRecording : startRecording}
      >
        <Text style={styles.recordButtonText}>{isRecording ? 'Parar y guardar' : 'Empezar nota'}</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Estado</Text>
        <Text style={styles.cardText}>
          {isRecording ? 'Grabando audio...' : audioUri ? 'Audio guardado localmente. Próximo paso: subirlo y transcribirlo.' : 'Listo para empezar.'}
        </Text>
        {audioUri && <Text style={styles.uri}>{audioUri}</Text>}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f4ef',
    padding: 24,
  },
  header: {
    marginTop: 40,
    marginBottom: 48,
  },
  logo: {
    fontSize: 48,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 18,
    marginTop: 8,
  },
  recordButton: {
    backgroundColor: '#111',
    padding: 28,
    borderRadius: 28,
    alignItems: 'center',
  },
  recording: {
    backgroundColor: '#7a1f1f',
  },
  recordButtonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#fff',
    marginTop: 32,
    padding: 20,
    borderRadius: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 16,
  },
  uri: {
    marginTop: 12,
    fontSize: 12,
  },
});
