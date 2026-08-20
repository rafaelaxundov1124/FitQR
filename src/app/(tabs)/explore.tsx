import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabInset } from '@/constants/theme';

type TipKartiProps = { emoji: string; baslik: string; metn: string };

function TipKarti({ emoji, baslik, metn }: TipKartiProps) {
  return (
    <View style={styles.kart}>
      <Text style={styles.kartEmoji}>{emoji}</Text>
      <View style={styles.kartMetn}>
        <Text style={styles.kartBasliq}>{baslik}</Text>
        <Text style={styles.kartAcıqlama}>{metn}</Text>
      </View>
    </View>
  );
}

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[
        styles.container,
        { paddingTop: insets.top + 16, paddingBottom: insets.bottom + BottomTabInset + 24 },
      ]}
    >
      <Text style={styles.bashliq}>Kəşfet</Text>
      <Text style={styles.altBasliq}>Sağlam həyat üçün məsləhətlər</Text>

      <Text style={styles.bolmeAdi}>Qidalanma</Text>
      <TipKarti
        emoji="🥗"
        baslik="Protein prioriteti"
        metn="Hər öyünd protein mənbəyi daxil edin. Çəki × 2 qram protein hədəf götürün."
      />
      <TipKarti
        emoji="💧"
        baslik="Su için"
        metn="Gün ərzində ən az 8 stəkan (2 litr) su içmək orqanizmi hidratlaşdırır."
      />
      <TipKarti
        emoji="🌾"
        baslik="Karbohidrat seçimi"
        metn="Sadə şəkərlər yerinə tam taxıl, tərəvəz və meyvə seçin."
      />

      <Text style={styles.bolmeAdi}>Məşq</Text>
      <TipKarti
        emoji="🏃"
        baslik="Kardio"
        metn="Həftədə 3–5 gün 30 dəqiqə orta intensivlikli kardio ürək sağlamlığını artırır."
      />
      <TipKarti
        emoji="🏋️"
        baslik="Güc məşqi"
        metn="Həftədə 2–3 gün çəki məşqi əzələ kütləsini qoruyur və metabolizmi sürətləndirir."
      />

      <Text style={styles.bolmeAdi}>Sağlamlıq</Text>
      <TipKarti
        emoji="😴"
        baslik="Yuxu"
        metn="Gecədə 7–9 saat yuxu bərpa üçün vacibdir. Yuxu çatışmazlığı çəki artımına gətirib çıxarır."
      />
      <TipKarti
        emoji="🧘"
        baslik="Stress idarəsi"
        metn="Kortizol hormonu stres zamanı artar və yağ yığılmasını sürətləndirir. Meditasiya kömək edir."
      />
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
    gap: 12,
  },
  bashliq: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  altBasliq: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  bolmeAdi: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
    letterSpacing: 0.5,
    marginTop: 8,
    marginBottom: -4,
  },
  kart: {
    backgroundColor: '#111',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'flex-start',
  },
  kartEmoji: {
    fontSize: 28,
    marginTop: 2,
  },
  kartMetn: {
    flex: 1,
    gap: 4,
  },
  kartBasliq: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  kartAcıqlama: {
    color: '#888',
    fontSize: 13,
    lineHeight: 18,
  },
});
