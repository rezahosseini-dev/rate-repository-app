import { useState } from "react";
import { FlatList, View, Pressable, TextInput, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";
import { Picker } from "@react-native-picker/picker";
import { useDebounce } from "use-debounce";
import RepositoryItem from "./RepositoryItem";
import useRepositories from "../hooks/useRepositories";

const SORT_PRINCIPLES = {
  latest: {
    orderBy: "CREATED_AT",
    orderDirection: "DESC",
  },
  highest: {
    orderBy: "RATING_AVERAGE",
    orderDirection: "DESC",
  },
  lowest: {
    orderBy: "RATING_AVERAGE",
    orderDirection: "ASC",
  },
};

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  headerContainer: {
    padding: 15,
    paddingBottom: 5,
    gap: 10,
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#d1d5da",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: "#24292e",
  },
  pickerWrapper: {
    backgroundColor: "#ffffff",
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#d1d5da",
    overflow: "hidden",
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({
  searchKeyword,
  onChangeSearch,
  selectedPrinciple,
  onSelectPrinciple,
}) => {
  return (
    <View style={styles.headerContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Filter repositories..."
        value={searchKeyword}
        onChangeText={onChangeSearch}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedPrinciple}
          onValueChange={(value) => onSelectPrinciple(value)}
        >
          <Picker.Item label="Latest repositories" value="latest" />
          <Picker.Item label="Highest rated repositories" value="highest" />
          <Picker.Item label="Lowest rated repositories" value="lowest" />
        </Picker>
      </View>
    </View>
  );
};

export const RepositoryListContainer = ({
  repositories,

  onEndReached,
  onSelectRepository,
  searchKeyword = "",
  onChangeSearch = () => {},
  selectedPrinciple = "latest",
  onSelectPrinciple = () => {},
}) => {
  const repositoryNodes = Array.isArray(repositories)
    ? repositories
    : repositories?.edges
      ? repositories.edges.map((edge) => edge.node)
      : [];

  return (
    <FlatList
      data={repositoryNodes}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <RepositoryListHeader
          searchKeyword={searchKeyword}
          onChangeSearch={onChangeSearch}
          selectedPrinciple={selectedPrinciple}
          onSelectPrinciple={onSelectPrinciple}
        />
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={() => onSelectRepository && onSelectRepository(item.id)}
        >
          <RepositoryItem item={item} />
        </Pressable>
      )}
    />
  );
};

const RepositoryList = () => {
  const [selectedPrinciple, setSelectedPrinciple] = useState("latest");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500);

  const { orderBy, orderDirection } = SORT_PRINCIPLES[selectedPrinciple];

  const { repositories, fetchMore } = useRepositories({
    first: 5,
    orderBy,
    orderDirection,
    searchKeyword: debouncedSearchKeyword,
  });
  const navigate = useNavigate();

  const handleSelectRepository = (id) => {
    navigate(`/repositories/${id}`);
  };

  return (
    <RepositoryListContainer
      repositories={repositories}
      onEndReached={fetchMore}
      onSelectRepository={handleSelectRepository}
      searchKeyword={searchKeyword}
      onChangeSearch={setSearchKeyword}
      selectedPrinciple={selectedPrinciple}
      onSelectPrinciple={setSelectedPrinciple}
    />
  );
};

export default RepositoryList;
