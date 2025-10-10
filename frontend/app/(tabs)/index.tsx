import { WhatsAppColors } from "@/constants/theme";
import { formatDate } from "@/utils";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useChats } from "@/hooks/useChat";
import React, { useState, useMemo } from "react";
import Empty from "@/components/ui/Empty/Empty";
import Logout from "@/components/ui/Logout/Logout";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
  RefreshControl,
  Platform,
  StatusBar,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DiscussionsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Toutes");
  const [refreshing, setRefreshing] = useState(false);

  const filters = ["Toutes", "Non lues", "Favoris", "Groupes", "+"];
  const { data: chats, isLoading, isError, refetch } = useChats();

  const filteredDiscussions = useMemo(() => {
    if (!chats) return [];
    return chats.filter((item: any) =>
      item?.name?.toLowerCase().includes(search?.toLowerCase())
    );
  }, [chats, search]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (error) {
      console.error("Erreur lors du rafraîchissement:", error);
    } finally {
      setRefreshing(false);
    }
  };

  if (isLoading && !refreshing) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#25D366" />
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Empty title="Une erreur est survenue lors de la récupération des discussions" />
      </SafeAreaView>
    );
  }

  if (!filteredDiscussions?.length) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <Empty title="Aucune discussion pour le moment" />
      </SafeAreaView>
    );
  }

  const getInitials = (name: string) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    const first = parts[0]?.[0] || "";
    const last = parts[1]?.[0] || "";
    return (first + last).toUpperCase();
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#8696A0" />
          <TextInput
            placeholder="Rechercher ou démarrer une discussion"
            placeholderTextColor="#8696A0"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <View style={styles.filters}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilter,
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter && styles.activeFilterText,
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={filteredDiscussions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() =>
                router.push({ pathname: "/chat/[id]", params: { id: item.id } })
              }
            >
              {item.avatar ? (
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Text style={styles.initials}>{getInitials(item.name)}</Text>
                </View>
              )}

              <View style={styles.textContainer}>
                <View style={styles.row}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.date}>{formatDate(item.date)}</Text>
                </View>
                <Text numberOfLines={1} style={styles.message}>
                  {item.lastMessage || "Aucun message pour le moment"}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={{ paddingBottom: 90 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#00A884"
              colors={["#00A884", "#25D366"]}
              progressBackgroundColor="#202C33"
              titleColor="#8696A0"
              title="Actualisation..."
            />
          }
        />

        <Logout />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: WhatsAppColors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: Platform.OS === 'ios' ? 10 : StatusBar.currentHeight,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#202C33",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    marginVertical: 10,
  },
  searchInput: {
    flex: 1,
    color: WhatsAppColors.text,
    marginHorizontal: 8,
    fontSize: 15,
  },
  filters: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 12,
  },
  filterButton: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#3E4B52",
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginRight: 8,
  },
  filterText: {
    color: "#8696A0",
    fontSize: 14,
    fontWeight: "500",
  },
  activeFilter: {
    backgroundColor: "#00A884",
    borderColor: "#00A884",
  },
  activeFilterText: {
    color: "#fff",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginRight: 12,
    backgroundColor: "#00A884",
    justifyContent: "center",
    alignItems: "center",
  },
  initials: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },
  textContainer: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: {
    color: WhatsAppColors.text,
    fontWeight: "bold",
    fontSize: 16,
  },
  date: {
    color: "#8696A0",
    fontSize: 13,
  },
  message: {
    color: "#8696A0",
    marginTop: 2,
    fontSize: 14,
  },
  separator: {
    height: 0.3,
    backgroundColor: WhatsAppColors.border,
  },
});