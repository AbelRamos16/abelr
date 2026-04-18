import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AntDesign, Feather, Ionicons } from '@expo/vector-icons';

const COLORS = {
  purple: '#5B1FA6',
  purpleSoft: '#F1E9FB',
  text: '#1C1C1E',
  gray: '#717784',
  border: '#ECECEF',
  soft: '#F8F8FA',
  green: '#2FA463',
  white: '#FFFFFF',
};

export default function CajaScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity>
            <AntDesign name="left" size={28} color="#111" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.selector}>
            <Text style={styles.selectorText}>Mi caja</Text>
            <AntDesign name="downcircle" size={22} color="#fff" />
          </TouchableOpacity>

          <View style={{ width: 28 }} />
        </View>

        <View style={styles.tabsWrap}>
          <View style={styles.tabsRow}>
            <View style={styles.tabItem}>
              <Text style={styles.tabActive}>Caja activa</Text>
            </View>
            <View style={styles.tabItem}>
              <Text style={styles.tabInactive}>Historial</Text>
            </View>
          </View>

          <View style={styles.borderLine} />
          <View style={styles.activeLine} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardLabel}>Mi caja</Text>
          <Text style={styles.cardAmount}>$100,00</Text>
        </View>

        <Text style={styles.totalText}>Total al 17/04/2026, 06:15 pm -</Text>

        <View style={styles.salesHeader}>
          <Text style={styles.salesTitle}>Mis ventas</Text>

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Agregar venta manual</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.saleRow}>
          <View style={styles.saleIcon}>
            <Feather name="dollar-sign" size={22} color="#111" />
          </View>

          <View style={styles.saleInfo}>
            <Text style={styles.saleTitle}>Venta manual - Efectivo</Text>
            <Text style={styles.saleDate}>17 Abr 8:04 pm</Text>
          </View>

          <Text style={styles.saleAmount}>+$ 100,00</Text>
        </View>

        <TouchableOpacity style={styles.closeButton}>
          <Ionicons name="checkmark-circle-outline" size={24} color="#fff" />
          <Text style={styles.closeButtonText}>Cerrar caja</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 22,
    paddingTop: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selector: {
    backgroundColor: '#000',
    borderRadius: 22,
    paddingHorizontal: 22,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  selectorText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  tabsWrap: {
    marginTop: 22,
    position: 'relative',
  },
  tabsRow: {
    flexDirection: 'row',
    paddingBottom: 18,
  },
  tabItem: {
    width: '50%',
    alignItems: 'center',
  },
  tabActive: {
    fontSize: 17,
    color: COLORS.purple,
    fontWeight: '700',
  },
  tabInactive: {
    fontSize: 17,
    color: '#5A6170',
    fontWeight: '700',
  },
  borderLine: {
    height: 1,
    backgroundColor: COLORS.border,
    width: '100%',
  },
  activeLine: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '50%',
    height: 3,
    backgroundColor: COLORS.purple,
  },
  card: {
    marginTop: 42,
    backgroundColor: COLORS.soft,
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 30,
  },
  cardLabel: {
    fontSize: 17,
    color: COLORS.gray,
    marginBottom: 8,
  },
  cardAmount: {
    fontSize: 37,
    fontWeight: '700',
    color: COLORS.text,
  },
  totalText: {
    marginTop: 28,
    textAlign: 'center',
    fontSize: 16,
    color: '#4F5562',
    fontWeight: '600',
  },
  salesHeader: {
    marginTop: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  salesTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  addButton: {
    backgroundColor: COLORS.purpleSoft,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  addButtonText: {
    color: COLORS.purple,
    fontSize: 15,
    fontWeight: '700',
  },
  saleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 26,
  },
  saleIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  saleInfo: {
    flex: 1,
  },
  saleTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  saleDate: {
    marginTop: 4,
    fontSize: 15,
    color: COLORS.gray,
  },
  saleAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.green,
  },
  closeButton: {
    position: 'absolute',
    left: 22,
    right: 22,
    bottom: 18,
    height: 62,
    borderRadius: 16,
    backgroundColor: COLORS.purple,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});