import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@/context/auth';
import { BottomTabInset } from '@/constants/theme';

function hesablaKalori(ceki: number, boy: number, yas: number, cins: 'kisi' | 'qadin'): number {
  const GKH =
    cins === 'kisi'
      ? 66 + 13.7 * ceki + 5 * boy * 100 - 6.8 * yas
      : 655 + 9.6 * ceki + 1.8 * boy * 100 - 4.7 * yas;
  return Math.round(GKH * 1.2);
}

type MetricCardProps = {
  emoji: string;
  baslik: string;
  deger: string;
  vahid: string;
  renk: string;
};

function MetricCard({ emoji, baslik, deger, vahid, renk }: MetricCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: renk, borderLeftWidth: 3 }]}>
      <Text style={styles.cardEmoji}>{emoji}</Text>
      <Text style={styles.cardBaslik}>{baslik}</Text>
      <Text style={[styles.cardDeger, { color: renk }]}>{deger}</Text>
      <Text style={styles.cardVahid}>{vahid}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();

  if (!user) return null;

  const kalori = hesablaKalori(user.ceki, user.boy, user.yas, user.cins);

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + BottomTabInset + 24 },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.salam}>Salam, {user.ad} 👋</Text>
          <Text style={styles.tarix}>Bugünkü məlumatlar</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Çıx</Text>
        </TouchableOpacity>
      </View>

      {/* Kalori banner */}
      <View style={styles.kaloriBanner}>
        <Text style={styles.kaloriLabel}>Gündəlik Kalori Ehtiyacı</Text>
        <Text style={styles.kaloriDeger}>{kalori}</Text>
        <Text style={styles.kaloriVahid}>kkal / gün</Text>
      </View>

      {/* Sağlamlıq göstəriciləri */}
      <Text style={styles.bolmeBasliq}>Sağlamlıq Göstəriciləri</Text>
      <View style={styles.cardGrid}>
        <MetricCard emoji="❤️" baslik="Nəbz" deger="72" vahid="döyüş/dəq" renk="#FF5252" />
        <MetricCard emoji="🩸" baslik="Qan şəkəri" deger="5.4" vahid="mmol/L" renk="#FF9800" />
      </View>

      {/* Bədən məlumatları */}
      <Text style={styles.bolmeBasliq}>Bədən Məlumatları</Text>
      <View style={styles.melumatSatir}>
        <View style={styles.melumatKutu}>
          <Text style={styles.melumatDeger}>{user.ceki} kq</Text>
          <Text style={styles.melumatAd}>Çəki</Text>
        </View>
        <View style={styles.melumatAyirici} />
        <View style={styles.melumatKutu}>
          <Text style={styles.melumatDeger}>{user.boy} m</Text>
          <Text style={styles.melumatAd}>Boy</Text>
        </View>
        <View style={styles.melumatAyirici} />
        <View style={styles.melumatKutu}>
          <Text style={styles.melumatDeger}>{user.yas} il</Text>
          <Text style={styles.melumatAd}>Yaş</Text>
        </View>
      </View>

      {/* Sürət seçimi */}
      <Text style={styles.bolmeBasliq}>Məşq Planı (Kalori Hədəfi)</Text>
      <View style={styles.mesqSatir}>
        {[
          { ad: 'Yavaş', ferq: -300, renk: '#2196F3' },
          { ad: 'Orta', ferq: -500, renk: '#4CAF50' },
          { ad: 'Sürətli', ferq: -700, renk: '#FF5252' },
        ].map(s => (
          <View key={s.ad} style={[styles.mesqKutu, { borderColor: s.renk }]}>
            <Text style={[styles.mesqKalori, { color: s.renk }]}>{kalori + s.ferq}</Text>
            <Text style={styles.mesqAd}>{s.ad}</Text>
            <Text style={styles.mesqVahid}>kkal</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    paddingHorizontal: 20,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  salam: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  tarix: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  logoutText: {
    color: '#888',
    fontSize: 14,
  },
  kaloriBanner: {
    backgroundColor: '#0d1f0d',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1a3d1a',
  },
  kaloriLabel: {
    color: '#4CAF50',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  kaloriDeger: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#fff',
    lineHeight: 64,
  },
  kaloriVahid: {
    color: '#666',
    fontSize: 14,
    marginTop: 4,
  },
  bolmeBasliq: {
    color: '#888',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: -4,
  },
  cardGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 14,
    padding: 16,
    gap: 2,
  },
  cardEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  cardBaslik: {
    color: '#888',
    fontSize: 12,
  },
  cardDeger: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 2,
  },
  cardVahid: {
    color: '#555',
    fontSize: 11,
  },
  melumatSatir: {
    backgroundColor: '#111',
    borderRadius: 14,
    flexDirection: 'row',
    padding: 20,
  },
  melumatKutu: {
    flex: 1,
    alignItems: 'center',
  },
  melumatAyirici: {
    width: 1,
    backgroundColor: '#222',
  },
  melumatDeger: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  melumatAd: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
  mesqSatir: {
    flexDirection: 'row',
    gap: 10,
  },
  mesqKutu: {
    flex: 1,
    backgroundColor: '#111',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  mesqKalori: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  mesqAd: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },
  mesqVahid: {
    color: '#555',
    fontSize: 10,
    marginTop: 2,
  },
});
