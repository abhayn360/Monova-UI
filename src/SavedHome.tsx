import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  FlatList,
  ListRenderItemInfo,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
  FadeIn,
  ZoomIn,
  ZoomOut,
  Layout,
} from 'react-native-reanimated';

type InventoryItem = {
  id: string;
  title: string;
  type: 'Bottom' | 'Top' | 'Accessory';
  occasion: 'Work' | 'Leisure' | 'Design';
  img: string;
};

const SCREEN_WIDTH = Dimensions.get('window').width;
const TAB_NAMES = ['Collections', 'Outfits', 'Items'] as const;

const FILTERS = [
  { label: 'Add new', icon: 'plus' },
  { label: 'Work', icon: 'briefcase', color: '#f5ede8' },
  { label: 'Leisure', icon: 'beach', color: '#e8f5ed' },
  { label: 'Design', icon: 'palette', color: '#fde8ef' },
];

const inventory: InventoryItem[] = [
  // Work occasion (3 collections)
  {
    id: '1',
    title: 'Pleated Pants',
    type: 'Bottom',
    occasion: 'Work',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbpy55DsiZtgLD7girCF86s1ULHDE4WaJtSQ&s',
  },
  {
    id: '2',
    title: 'Classic Shirt',
    type: 'Top',
    occasion: 'Work',
    img: 'https://imagescdn.louisphilippe.com/img/app/product/9/928912-13792844.jpg?auto=format&w=180',
  },
  {
    id: '3',
    title: 'Leather Handbag',
    type: 'Accessory',
    occasion: 'Work',
    img: 'https://www.leatherworldonline.net/cdn/shop/products/6107VF0z48L._UL1100.jpg?v=1662633592&width=1445',
  },
  {
    id: '4',
    title: 'Black Skirt',
    type: 'Bottom',
    occasion: 'Work',
    img: 'https://m.media-amazon.com/images/I/818GzpAyz5L._UY1100_.jpg',
  },
  {
    id: '5',
    title: 'Silk Bottom',
    type: 'Top',
    occasion: 'Work',
    img: 'https://cdn.shopify.com/s/files/1/0582/2270/6885/files/off-white_regular_fit_trousers_480x480.webp?v=1731412144',
  },
  {
    id: '6',
    title: 'Leather Boots',
    type: 'Accessory',
    occasion: 'Work',
    img: 'https://static.wixstatic.com/media/c3d152_eadba156d6cb43429e871ae6a1f2c5dc~mv2.png/v1/fill/w_480,h_480,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c3d152_eadba156d6cb43429e871ae6a1f2c5dc~mv2.png',
  },
  {
    id: '7',
    title: 'Tie Waist Pants',
    type: 'Bottom',
    occasion: 'Work',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqmpm4OhtlaiQVtowawFBc7ws1T03Em-k6x53rHZ54wWhSelPahMsEM5gtGWvAZGn3v9I&usqp=CAU',
  },
  {
    id: '8',
    title: 'Formal Shirt',
    type: 'Top',
    occasion: 'Work',
    img: 'https://www.alayacotton.in/cdn/shop/files/03.jpg?v=1739189048&width=1100',
  },
  {
    id: '9',
    title: 'Classic Purse',
    type: 'Accessory',
    occasion: 'Work',
    img: 'https://img.tatacliq.com/images/i20//658Wx734H/MP000000024058694_658Wx734H_202410131432521.jpeg',
  },
  // Leisure occasion (3 collections)
  {
    id: '10',
    title: 'Denim Shorts',
    type: 'Bottom',
    occasion: 'Leisure',
    img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '11',
    title: 'Crop Top',
    type: 'Top',
    occasion: 'Leisure',
    img: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '12',
    title: 'Beach Tote',
    type: 'Accessory',
    occasion: 'Leisure',
    img: 'https://nobero.com/cdn/shop/files/JoggersWebImages-0004.webp?v=1717763160',
  },
  {
    id: '13',
    title: 'Casual ',
    type: 'Bottom',
    occasion: 'Leisure',
    img: 'https://imagescdn.louisphilippe.com/img/app/product/4/480275-3494189.jpg',
  },
  {
    id: '14',
    title: 'Sleeveless Top',
    type: 'Top',
    occasion: 'Leisure',
    img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '15',
    title: 'Sandals',
    type: 'Accessory',
    occasion: 'Leisure',
    img: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '16',
    title: 'Skater Skirt',
    type: 'Bottom',
    occasion: 'Leisure',
    img: 'https://thumblr.uniid.it/product/359509/abe3add0689a.jpg?width=3840&format=webp&q=75',
  },
  {
    id: '17',
    title: 'Floral Top',
    type: 'Top',
    occasion: 'Leisure',
    img: 'https://www.copycatz.in/wp-content/uploads/2024/05/Germany-Home-2014-Retro-Vintage-Jersey.jpeg',
  },
  {
    id: '18',
    title: 'Wide Brim Hat',
    type: 'Accessory',
    occasion: 'Leisure',
    img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80',
  },
  // Design occasion (3 collections)
  {
    id: '19',
    title: 'Printed Pants',
    type: 'Bottom',
    occasion: 'Design',
    img: 'https://www.jiomart.com/images/product/original/441139592_jetblack/men-track-pants-with-insert-pockets-model-441139592_jetblack-0-202408061915.jpg?im=Resize=(1000,1000)',
  },
  {
    id: '20',
    title: 'Graphic Tee',
    type: 'Top',
    occasion: 'Design',
    img: 'https://fastcolors.in/cdn/shop/files/40029-CP_BLUE_FRONT_a6f2bdd1-0736-4532-99b9-5189474011b3.jpg?v=1751898040',
  },
  {
    id: '21',
    title: 'Canvas Shoes',
    type: 'Accessory',
    occasion: 'Design',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '22',
    title: 'Pleated Skirt',
    type: 'Bottom',
    occasion: 'Design',
    img: 'https://rukminim2.flixcart.com/image/704/844/xif0q/track-pant/d/4/p/xxs-60639201-puma-original-imagnzjwf2bkzgxh.jpeg?q=90&crop=false',
  },
  {
    id: '23',
    title: 'Rcb Jersey',
    type: 'Top',
    occasion: 'Design',
    img: 'https://imgecart.com/wp-content/uploads/2023/04/DA193.jpg',
  },
  {
    id: '24',
    title: 'Shoes',
    type: 'Accessory',
    occasion: 'Design',
    img: 'https://img.tatacliq.com/images/i16//437Wx649H/MP000000021395444_437Wx649H_202403010524481.jpeg',
  },
];

export default function SavedScreen() {
  const [tabIndex, setTabIndex] = useState<number>(0);
  const [filterIndex, setFilterIndex] = useState<number>(1);

  const filteredInventory = useMemo(
    () =>
      filterIndex === 0
        ? inventory
        : inventory.filter((i) => i.occasion === FILTERS[filterIndex].label),
    [filterIndex]
  );

  const collectionsData = useMemo(() => {
    const bottoms = filteredInventory.filter((i) => i.type === 'Bottom');
    const tops = filteredInventory.filter((i) => i.type === 'Top');
    const accessories = filteredInventory.filter((i) => i.type === 'Accessory');
    const minLen = Math.min(bottoms.length, tops.length, accessories.length);
    return Array.from({ length: minLen }).map((_, i) => ({
      Bottom: bottoms[i],
      Top: tops[i],
      Accessory: accessories[i],
    }));
  }, [filteredInventory]);

  const allCollectionsData = useMemo(() => {
    const bottoms = inventory.filter((i) => i.type === 'Bottom');
    const tops = inventory.filter((i) => i.type === 'Top');
    const accessories = inventory.filter((i) => i.type === 'Accessory');
    const minLen = Math.min(bottoms.length, tops.length, accessories.length);
    return Array.from({ length: minLen }).map((_, i) => ({
      Bottom: bottoms[i],
      Top: tops[i],
      Accessory: accessories[i],
    }));
  }, []);

  const itemsData = filteredInventory;

  const renderCollectionCard = (
    group: {
      Bottom: InventoryItem;
      Top: InventoryItem;
      Accessory: InventoryItem;
    },
    idx: number
  ) => (
    <Animated.View
      key={idx}
      entering={FadeInDown.delay(idx * 100).springify()}
      layout={Layout.springify()}
      style={styles.card}>
      <View style={styles.cardGrid}>
        <View style={styles.savedIconContainer}>
          <MaterialCommunityIcons
            name={'bookmark'}
            size={18}
            color={'#646464'}
          />
        </View>
        <View style={styles.leftColumn}>
          <View style={styles.cardItemFull}>
            <Image
              source={{ uri: group.Bottom.img }}
              style={styles.itemImgFull}
            />
          </View>
        </View>
        <View style={styles.rightColumn}>
          <View style={styles.cardItemHalf}>
            <Image source={{ uri: group.Top.img }} style={styles.itemImgHalf} />
          </View>
          <View style={styles.cardItemHalf}>
            <Image
              source={{ uri: group.Accessory.img }}
              style={styles.itemImgHalf}
            />
          </View>
        </View>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Animated.Text entering={FadeInUp.duration(600)} style={styles.header}>
          Saved
        </Animated.Text>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {TAB_NAMES.map((name, idx) => (
            <TouchableOpacity
              key={name}
              onPress={() => setTabIndex(idx)}
              style={styles.tabTouch}>
              <Animated.Text
                style={[
                  styles.tabText,
                  tabIndex === idx && styles.tabTextActive,
                ]}
                entering={FadeIn.delay(idx * 80)}>
                {name}
              </Animated.Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Filters */}
        {tabIndex == 0 && (
          <View style={styles.filterRow}>
            {FILTERS.map((f, i) => (
              <TouchableOpacity key={f.label} onPress={() => setFilterIndex(i)}>
                <Animated.View
                  entering={ZoomIn.delay(i * 80)}
                  layout={Layout.springify()}
                  style={[
                    styles.filterChip,
                    f.label === 'Add new' && {
                      backgroundColor: '#faf8f5',
                      borderWidth: 0.7,
                    },
                    filterIndex === i && f.color
                      ? { backgroundColor: f.color }
                      : {},
                  ]}>
                  {f.icon && (
                    <MaterialCommunityIcons
                      name={f.icon}
                      size={18}
                      color={filterIndex === i ? '#7e564b' : '#bbb'}
                      style={{ marginRight: 6 }}
                    />
                  )}
                  <Text
                    style={[
                      styles.filterChipText,
                      filterIndex === i
                        ? { color: '#7e564b' }
                        : { color: '#999' },
                    ]}>
                    {f.label}
                  </Text>
                </Animated.View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Content */}
        {tabIndex === 0 &&
          collectionsData.map((group, idx) => renderCollectionCard(group, idx))}

        {tabIndex === 1 &&
          allCollectionsData.map((group, idx) =>
            renderCollectionCard(group, idx)
          )}

        {tabIndex === 2 && (
          <>
            {/* Filters row for Items tab */}
            <View style={styles.itemFiltersRow}>
              {['Type', 'Style', 'Mood', 'Color'].map((filter) => (
                <TouchableOpacity key={filter} style={styles.itemFilterChip}>
                  <Text style={styles.itemFilterText}>
                    {filter}{' '}
                    <MaterialCommunityIcons
                      name={'chevron-down'}
                      color="#aaa"
                      size={14}
                    />{' '}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Items grid */}
            <FlatList
              data={inventory}
              keyExtractor={(item) => item.id}
              numColumns={2}
              contentContainerStyle={styles.itemGrid}
              columnWrapperStyle={{ justifyContent: 'space-between' }}
              renderItem={({
                item,
                index,
              }: ListRenderItemInfo<InventoryItem>) => (
                <Animated.View
                  entering={FadeInUp.delay(index * 60)
                    .duration(500)
                    .springify()}
                  layout={Layout.springify()}
                  style={styles.screenshotItemCard}>
                  <View style={styles.screenshotItemImgWrapper}>
                    <Image
                      source={{ uri: item.img }}
                      style={styles.screenshotItemImg}
                      resizeMode="cover"
                    />
                    <View style={styles.screenshotBookmarkIcon}>
                      <MaterialCommunityIcons
                        name="bookmark"
                        size={20}
                        color="#231812"
                      />
                    </View>
                  </View>
                  <View style={styles.screenshotItemTypeRow}>
                    <View
                      style={[
                        styles.screenshotTypeIconCircle,
                        {
                          backgroundColor:
                            item.type === 'Top'
                              ? '#eee6ff'
                              : item.type === 'Bottom'
                              ? '#eaf6ec'
                              : item.type === 'Accessory'
                              ? '#ffeae6'
                              : '#f7f7f7',
                        },
                      ]}>
                      <MaterialCommunityIcons
                        name={
                          item.type === 'Top'
                            ? 'tshirt-crew-outline'
                            : item.type === 'Bottom'
                            ? 'hanger'
                            : item.type === 'Accessory'
                            ? 'bag-personal-outline'
                            : 'tshirt-crew-outline'
                        }
                        color="#aaa"
                        size={14}
                      />
                    </View>
                    <Text style={styles.screenshotTypeLabel}>{item.type}</Text>
                  </View>
                  <Text style={styles.screenshotItemTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                </Animated.View>
              )}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fcf6f1' },
  container: { paddingHorizontal: 18, paddingTop: 24, paddingBottom: 60 },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#231812',
    marginBottom: 16,
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    borderColor: '#F6EBE5',
    borderWidth: 1,
    borderRadius: 20,
  },
  tabTouch: {
    paddingVertical: 5,
    paddingHorizontal: 5,
    minWidth: SCREEN_WIDTH / 4,
    alignItems: 'center',
  },
  tabText: { fontSize: 14, fontWeight: '500', color: '#bbb' },
  tabTextActive: {
    color: '#231812',
    borderWidth: 2,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: '#fff',
    minWidth: SCREEN_WIDTH / 4.5,
    borderColor: '#F5EDEA',
    marginRight: 5,
  },
  filterRow: {
    flexDirection: 'row',
    marginBottom: 14,
    alignItems: 'center',
    gap: 6,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 22,
    borderStyle: 'dotted',
    borderColor: '#e5e5e5',
    paddingHorizontal: 13,
    paddingVertical: 6,
    marginRight: 6,
    backgroundColor: '#fff',
    shadowColor: '#d2c4af',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 1,
  },
  filterChipText: { fontSize: 14, fontWeight: '500', color: '#7e564b' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    marginBottom: 22,
    padding: 10,
    shadowColor: '#d2c4af',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
    width: SCREEN_WIDTH - 36,
    alignSelf: 'center',
  },
  cardGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  leftColumn: { flex: 1, marginRight: 6 },
  savedIconContainer: {
    position: 'absolute',
    bottom: 10,
    backgroundColor: '#F9F5F4',
    zIndex: 9999,
    right: 0,
    padding: 4,
    borderRadius: 10,
  },
  rightColumn: { flex: 1, justifyContent: 'space-between' },
  cardItemFull: { alignItems: 'center', flex: 1 },
  cardItemHalf: { alignItems: 'center', flex: 1 },
  itemImgFull: {
    width: (SCREEN_WIDTH - 90) / 2,
    height: ((SCREEN_WIDTH - 90) / 2) * 1.5,
    borderRadius: 10,
    backgroundColor: '#f3eadd',
    marginBottom: 6,
  },
  itemImgHalf: {
    width: (SCREEN_WIDTH - 90) / 2,
    height: (SCREEN_WIDTH - 90) / 3,
    borderRadius: 10,
    backgroundColor: '#f3eadd',
  },
  itemGrid: { paddingVertical: 10, paddingBottom: 60 },

  itemFiltersRow: {
    flexDirection: 'row',
    marginBottom: 12,
    justifyContent: 'space-between',
  },
  itemFilterChip: {
    backgroundColor: '#f8f5f2',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 0.5,
    borderColor: '#e5ddd5',
  },
  itemFilterText: { fontSize: 13, fontWeight: '500', color: '#555' },

  screenshotItemCard: {
    width: (SCREEN_WIDTH - 18 * 2 - 18) / 2,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 18,
    padding: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
    position: 'relative',
  },
  screenshotItemImgWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  screenshotItemImg: {
    width: '100%',
    height: SCREEN_WIDTH / 2.1,
    borderRadius: 10,
    backgroundColor: '#f3eadd',
    marginBottom: 6,
  },
  screenshotBookmarkIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#fff',
    borderRadius: 9,
    padding: 4,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 2,
    elevation: 1,
  },
  screenshotItemTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  screenshotTypeIconCircle: {
    width: 18,
    height: 18,
    borderRadius: 18 / 2,
    marginRight: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenshotTypeLabel: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  screenshotItemTitle: {
    fontSize: 14,
    color: '#231812',
    fontWeight: '600',
    width: '90%',
    textAlign: 'left',
  },
});
