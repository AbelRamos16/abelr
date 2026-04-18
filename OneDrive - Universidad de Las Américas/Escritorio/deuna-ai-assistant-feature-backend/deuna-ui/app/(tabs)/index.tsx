import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  Feather,
  Ionicons,
  MaterialCommunityIcons,
  AntDesign,
  MaterialIcons,
} from '@expo/vector-icons';

const COLORS = {
  purple: '#5B1FA6',
  purpleSoft: '#EDE3FA',
  text: '#1F1F1F',
  subtext: '#777B86',
  border: '#ECECEF',
  card: '#FFFFFF',
  bg: '#FFFFFF',
  lightCircle: '#F8F8F8',
  softGray: '#F5F5F7',
  disabled: '#D9D9DC',
};

type TopTab = 'cobrar' | 'gestionar';

function QuickAction({
  icon,
  line1,
  line2,
}: {
  icon: React.ComponentProps<typeof Feather>['name'];
  line1: string;
  line2: string;
}) {
  return (
    <TouchableOpacity style={styles.quickItem} activeOpacity={0.8}>
      <View style={styles.quickCircle}>
        <Feather name={icon} size={28} color="#181818" />
      </View>
      <Text style={styles.quickText}>{line1}</Text>
      <Text style={styles.quickText}>{line2}</Text>
    </TouchableOpacity>
  );
}

function NewsCard({ title }: { title: string }) {
  return (
    <TouchableOpacity style={styles.newsCard} activeOpacity={0.85}>
      <Text style={styles.newsTitle}>{title}</Text>

      <View style={styles.newsLogoBox}>
        <Text style={styles.newsLogoText}>d!</Text>
      </View>
    </TouchableOpacity>
  );
}

function ManageView() {
  return (
    <>
      <TouchableOpacity style={styles.balanceCard} activeOpacity={0.9}>
        <Text style={styles.balanceLabel}>Mi Saldo</Text>

        <View style={styles.balanceRow}>
          <View style={styles.balanceLeft}>
            <Text style={styles.balanceAmount}>$ ********</Text>
            <Feather name="eye-off" size={24} color="#111" />
          </View>

          <Feather name="chevron-right" size={25} color="#111" />
        </View>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Accesos rápidos</Text>

      <View style={styles.quickRow}>
        <QuickAction icon="arrow-down" line1="Recargar" line2="saldo" />
        <QuickAction icon="arrow-up" line1="Transferir" line2="saldo" />
        <QuickAction icon="dollar-sign" line1="Venta" line2="Manual" />
        <QuickAction icon="shield" line1="Verificar" line2="pago" />
      </View>

      <Text style={[styles.sectionTitle, { marginTop: 38 }]}>
        Novedades Deuna Negocios
      </Text>

      <View style={styles.newsRow}>
        <NewsCard title={'Agrega\nvendedores\na tu equipo'} />
        <NewsCard title={'Administra\ntus ventas\ncon tu caja'} />
      </View>
    </>
  );
}

function ChargeView() {
  const [amount, setAmount] = useState('0');
  const [chargeMode, setChargeMode] = useState<'qr' | 'manual'>('qr');

  const showAmount = useMemo(() => {
    if (!amount || amount === '') return '$ 0';
    return `$ ${amount}`;
  }, [amount]);

  const handlePress = (value: string) => {
    if (value === 'back') {
      if (amount.length <= 1) {
        setAmount('0');
      } else {
        setAmount(amount.slice(0, -1));
      }
      return;
    }

    if (value === ',') {
      if (amount.includes(',')) return;
      setAmount(amount + ',');
      return;
    }

    if (amount === '0') {
      setAmount(value);
    } else {
      setAmount(amount + value);
    }
  };

  const keys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    [',', '0', 'back'],
  ];

  return (
    <View style={styles.chargeContainer}>
      <View style={styles.amountBlock}>
        <Text style={styles.amountLabel}>Monto</Text>
        <Text style={styles.amountValue}>{showAmount}</Text>
      </View>

      <View style={styles.segmentWrap}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setChargeMode('qr')}
          style={[
            styles.segmentButton,
            chargeMode === 'qr' && styles.segmentButtonActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              chargeMode === 'qr' && styles.segmentTextActive,
            ]}
          >
            QR
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => setChargeMode('manual')}
          style={[
            styles.segmentButton,
            chargeMode === 'manual' && styles.segmentButtonActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              chargeMode === 'manual' && styles.segmentTextActive,
            ]}
          >
            Manual
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.reasonRow} activeOpacity={0.8}>
        <Text style={styles.reasonText}>Agregar motivo (opcional)</Text>
        <Feather name="chevron-right" size={24} color="#111" />
      </TouchableOpacity>

      <View style={styles.keypadWrap}>
        {keys.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.keyButton}
                activeOpacity={0.7}
                onPress={() => handlePress(item)}
              >
                {item === 'back' ? (
                  <MaterialIcons
                    name="backspace"
                    size={30}
                    color={COLORS.purple}
                  />
                ) : (
                  <Text style={styles.keyText}>{item}</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.continueButton} activeOpacity={0.9}>
        <Text style={styles.continueButtonText}>Continuar para Cobrar</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function HomeScreen() {
  const [activeTab, setActiveTab] = useState<TopTab>('gestionar');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="wallet-outline" size={15} color={COLORS.purple} />
            </View>

            <View>
              <View style={styles.nameRow}>
                <Text style={styles.hello}>Hola! Roberto</Text>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Admin</Text>
                </View>
              </View>

              <Text style={styles.fullName}>Ramos Sani Roberto Abel</Text>
            </View>
          </View>

          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconBtn}>
              <MaterialCommunityIcons
                name="qrcode-scan"
                size={24}
                color="#111"
              />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="bell" size={22} color="#111" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconBtn}>
              <Feather name="headphones" size={22} color="#111" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs superiores funcionales */}
        <View style={styles.topTabsWrap}>
          <View style={styles.topTabs}>
            <TouchableOpacity
              style={styles.topTabItem}
              activeOpacity={0.8}
              onPress={() => setActiveTab('cobrar')}
            >
              <Text
                style={
                  activeTab === 'cobrar'
                    ? styles.topTabActive
                    : styles.topTabInactive
                }
              >
                Cobrar
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.topTabItem}
              activeOpacity={0.8}
              onPress={() => setActiveTab('gestionar')}
            >
              <Text
                style={
                  activeTab === 'gestionar'
                    ? styles.topTabActive
                    : styles.topTabInactive
                }
              >
                Gestionar
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.topBorder} />

          <View
            style={[
              styles.activeLine,
              activeTab === 'cobrar'
                ? styles.activeLineLeft
                : styles.activeLineRight,
            ]}
          />
        </View>

        {activeTab === 'cobrar' ? <ChargeView /> : <ManageView />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    paddingBottom: 24,
  },

  headerRow: {
    paddingHorizontal: 22,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EFE8FB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  hello: {
    fontSize: 25,
    fontWeight: '700',
    color: COLORS.text,
    marginRight: 8,
  },
  badge: {
    backgroundColor: COLORS.purpleSoft,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 2,
  },
  badgeText: {
    color: COLORS.purple,
    fontSize: 12,
    fontWeight: '700',
  },
  fullName: {
    marginTop: 3,
    fontSize: 17,
    color: COLORS.subtext,
    fontWeight: '500',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
    paddingTop: 4,
  },
  iconBtn: {
    marginLeft: 12,
  },

  topTabsWrap: {
    marginTop: 28,
    position: 'relative',
  },
  topTabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 24,
    paddingBottom: 18,
  },
  topTabItem: {
    width: '50%',
    alignItems: 'center',
  },
  topTabInactive: {
    fontSize: 17,
    color: '#4F5561',
    fontWeight: '700',
  },
  topTabActive: {
    fontSize: 17,
    color: COLORS.purple,
    fontWeight: '700',
  },
  topBorder: {
    height: 1,
    backgroundColor: COLORS.border,
    width: '100%',
  },
  activeLine: {
    position: 'absolute',
    bottom: 0,
    width: '50%',
    height: 3,
    backgroundColor: COLORS.purple,
  },
  activeLineLeft: {
    left: 0,
  },
  activeLineRight: {
    right: 0,
  },

  /* Gestionar */
  balanceCard: {
    marginHorizontal: 22,
    marginTop: 32,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 28,
    borderWidth: 1,
    borderColor: '#F1F1F1',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  balanceLabel: {
    fontSize: 17,
    color: '#656B76',
    fontWeight: '500',
    marginBottom: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  balanceAmount: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111',
    marginRight: 12,
  },
  sectionTitle: {
    marginTop: 38,
    marginHorizontal: 22,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  quickRow: {
    marginTop: 18,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickItem: {
    width: 84,
    alignItems: 'center',
  },
  quickCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.lightCircle,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 11,
  },
  quickText: {
    fontSize: 12,
    color: '#4A5160',
    lineHeight: 17,
    textAlign: 'center',
    fontWeight: '500',
  },
  newsRow: {
    flexDirection: 'row',
    marginTop: 18,
    paddingHorizontal: 22,
  },
  newsCard: {
    width: 124,
    height: 158,
    backgroundColor: '#F8F8FA',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 12,
    marginRight: 14,
    justifyContent: 'space-between',
  },
  newsTitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#3D3561',
    fontWeight: '500',
  },
  newsLogoBox: {
    width: 44,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#00A7A7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  newsLogoText: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '800',
    marginTop: -1,
  },

  /* Cobrar */
  chargeContainer: {
    paddingTop: 12,
  },
  amountBlock: {
    alignItems: 'center',
    paddingTop: 24,
  },
  amountLabel: {
    fontSize: 18,
    color: '#7B7F8A',
    marginBottom: 8,
    fontWeight: '500',
  },
  amountValue: {
    fontSize: 72,
    lineHeight: 82,
    color: '#101010',
    fontWeight: '400',
  },
  segmentWrap: {
    marginTop: 22,
    marginHorizontal: 86,
    backgroundColor: '#F3F3F6',
    borderRadius: 16,
    flexDirection: 'row',
    padding: 3,
  },
  segmentButton: {
    flex: 1,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentButtonActive: {
    backgroundColor: COLORS.purple,
  },
  segmentText: {
    fontSize: 17,
    fontWeight: '500',
    color: COLORS.purple,
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },
  reasonRow: {
    marginTop: 22,
    height: 68,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  reasonText: {
    fontSize: 17,
    color: '#5A5F6B',
    fontWeight: '400',
  },
  keypadWrap: {
    paddingHorizontal: 42,
    paddingTop: 20,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  keyButton: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 27,
    color: COLORS.purple,
    fontWeight: '400',
  },
  continueButton: {
    marginTop: 86,
    marginHorizontal: 22,
    height: 78,
    borderRadius: 18,
    backgroundColor: COLORS.disabled,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    fontSize: 19,
    fontWeight: '700',
    color: '#5A5A5E',
  },
});