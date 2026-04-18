import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, ScrollView } from 'react-native';

export default function WhatsAppImageScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>WhatsApp Image</Text>
          <Text style={styles.subtitle}>2026-04-18 at 9.02.25 AM</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contenido</Text>
          <Text style={styles.cardText}>
            Esta es una pestaña para gestionar imágenes de WhatsApp
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#ECECEF',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F1F1F',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#7A808D',
    fontWeight: '500',
  },
  card: {
    marginHorizontal: 24,
    marginTop: 20,
    backgroundColor: '#F8F8FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F1F1F',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    color: '#5A5F6B',
    lineHeight: 22,
  },
});
