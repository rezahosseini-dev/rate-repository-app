import { View, Image, StyleSheet } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white || "#ffffff",
    padding: 15,
  },
  topRow: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  infoContainer: {
    flex: 1,
    alignItems: "flex-start",
    gap: 5,
  },
  languageBadge: {
    backgroundColor: theme.colors.primary,
    color: "#ffffff",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    overflow: "hidden",
    alignSelf: "flex-start",
    marginTop: 2,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 4,
  },
  statItem: {
    alignItems: "center",
    gap: 3,
  },
});

const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }
  return String(count);
};

const RepositoryHeader = ({ item }) => {
  return (
    <View style={styles.topRow}>
      <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />
      <View style={styles.infoContainer}>
        <Text fontWeight="bold" fontSize="subheading">
          {item.fullName}
        </Text>
        <Text color="textSecondary">{item.description}</Text>
        {item.language ? (
          <Text style={styles.languageBadge} fontSize="body">
            {item.language}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const StatItem = ({ label, count }) => {
  return (
    <View style={styles.statItem}>
      <Text fontWeight="bold">{formatCount(count)}</Text>
      <Text color="textSecondary" fontSize="body">
        {label}
      </Text>
    </View>
  );
};

const RepositoryStats = ({ item }) => {
  return (
    <View style={styles.statsRow}>
      <StatItem label="Stars" count={item.stargazersCount} />
      <StatItem label="Forks" count={item.forksCount} />
      <StatItem label="Reviews" count={item.reviewCount} />
      <StatItem label="Rating" count={item.ratingAverage} />
    </View>
  );
};

const RepositoryItem = ({ item }) => {
  return (
    <View style={styles.container}>
      <RepositoryHeader item={item} />
      <RepositoryStats item={item} />
    </View>
  );
};

export default RepositoryItem;
