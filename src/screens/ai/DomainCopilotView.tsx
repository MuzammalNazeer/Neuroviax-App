import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { api } from '../../services/api';

interface DomainCopilotViewProps {
  navigation: any;
  title: string;
  subtitle: string;
  domain: string;
  greeting: string;
  prompts: string[];
}

export const DomainCopilotView: React.FC<DomainCopilotViewProps> = ({
  navigation,
  title,
  subtitle,
  domain,
  greeting,
  prompts,
}) => {
  const [messages, setMessages] = useState([
    { id: '1', sender: 'assistant', text: greeting },
  ]);
  const [input, setInput] = useState('');

  const send = async (text?: string) => {
    const q = text || input.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { id: `u_${Date.now()}`, sender: 'user', text: q }]);
    if (!text) setInput('');
    const reply = await api.askCopilot(`[${domain}] ${q}`);
    setMessages((prev) => [...prev, { id: `a_${Date.now()}`, sender: 'assistant', text: reply }]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={title} subtitle={subtitle} showBack onBack={() => navigation.goBack()} />
      <View style={styles.promptBar}>
        {prompts.map((p, idx) => (
          <TouchableOpacity key={idx} style={styles.promptPill} onPress={() => send(p)}>
            <Text style={styles.promptText}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.sender === 'user' ? styles.userBubble : styles.botBubble]}>
            <Text style={styles.msgText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          placeholder={`Ask ${title}...`}
          placeholderTextColor={colors.placeholder}
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={() => send()}>
          <Ionicons name="send" size={18} color="#090d16" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  promptBar: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, padding: 12, width: '100%', maxWidth: 960, alignSelf: 'center' },
  promptPill: { backgroundColor: 'rgba(16,185,129,0.12)', borderWidth: 1, borderColor: 'rgba(16,185,129,0.3)', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 6 },
  promptText: { fontSize: 11, fontWeight: '700', color: colors.primaryLight },
  list: { padding: 16, width: '100%', maxWidth: 960, alignSelf: 'center' },
  bubble: { padding: 12, borderRadius: 12, marginBottom: 10, maxWidth: '85%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: 'rgba(16,185,129,0.2)', borderWidth: 1, borderColor: colors.primary },
  botBubble: { alignSelf: 'flex-start', backgroundColor: colors.cardBg, borderWidth: 1, borderColor: colors.cardBorder },
  msgText: { fontSize: 13, color: '#ffffff', lineHeight: 19 },
  inputBar: { flexDirection: 'row', padding: 12, borderTopWidth: 1, borderTopColor: colors.divider, width: '100%', maxWidth: 960, alignSelf: 'center', gap: 8 },
  input: { flex: 1, backgroundColor: colors.inputBg, borderRadius: 12, paddingHorizontal: 14, height: 44, color: '#ffffff', borderWidth: 1, borderColor: colors.inputBorder },
  sendBtn: { width: 44, height: 44, borderRadius: 12, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' },
});
