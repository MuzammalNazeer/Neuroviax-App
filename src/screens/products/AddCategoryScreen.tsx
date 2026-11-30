import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const AddCategoryScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (!name.trim()) {
      showAlert('Required', 'Please enter a category name.');
      return;
    }
    showAlert('Category Added', `Category "${name}" created successfully.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Add Category"
        subtitle="New Product Classification"
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Category Name *" placeholder="e.g. Smart Sensors" value={name} onChangeText={setName} icon="folder-outline" />
        <Input label="Category Code" placeholder="e.g. SNS-01" value={code} onChangeText={setCode} icon="code-slash-outline" />
        <Input label="Description" placeholder="Short description for catalog..." value={description} onChangeText={setDescription} icon="document-text-outline" />
        <Button title="Create Category" variant="primary" size="lg" icon="checkmark-circle-outline" onPress={handleSave} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
