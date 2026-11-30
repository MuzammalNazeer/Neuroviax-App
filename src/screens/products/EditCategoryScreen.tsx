import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { showAlert } from '../../utils/alert';

export const EditCategoryScreen: React.FC<{ route: any; navigation: any }> = ({ route, navigation }) => {
  const cat = route?.params?.category || { name: 'AI Edge Hardware', code: 'AI-HW' };
  const [name, setName] = useState(cat.name);
  const [code, setCode] = useState(cat.code);

  const handleUpdate = () => {
    if (!name.trim()) {
      showAlert('Required', 'Category name is required.');
      return;
    }
    showAlert('Category Updated', `Updated "${name}" (${code}).`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  const handleDelete = () => {
    showAlert('Delete Category', `Delete "${name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        title="Edit Category"
        subtitle={cat.code}
        showBack
        onBack={() => navigation.goBack()}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <Input label="Category Name" value={name} onChangeText={setName} icon="folder-outline" />
        <Input label="Category Code" value={code} onChangeText={setCode} icon="code-slash-outline" />
        <Button title="Save Category Changes" variant="primary" size="lg" icon="save-outline" onPress={handleUpdate} style={{ marginTop: 12 }} />
        <Button title="Delete Category" variant="danger" size="md" icon="trash-outline" onPress={handleDelete} style={{ marginTop: 12 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, width: '100%', maxWidth: 640, alignSelf: 'center' },
});
