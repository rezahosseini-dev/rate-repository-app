import { View, Image, Pressable, StyleSheet } from "react-native";
import * as Linking from "expo-linking";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors?.white || "#ffffff",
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
    backgroundColor: theme.colors?.primary || "#0366d6",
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
  githubButton: {
    backgroundColor: theme.colors?.primary || "#0366d6",
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: "center",
    marginTop: 14,
  },
  githubButtonText: {
    color: "#ffffff",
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

const RepositoryItem = ({ item, showGitHubButton = false }) => {
  const handleOpenGitHub = () => {
    if (item?.url) {
      Linking.openURL(item.url);
    }
  };

  return (
    <View testID="repositoryItem" style={styles.container}>
      <RepositoryHeader item={item} />
      <RepositoryStats item={item} />
      {showGitHubButton && item?.url ? (
        <Pressable style={styles.githubButton} onPress={handleOpenGitHub}>
          <Text style={styles.githubButtonText} fontWeight="bold">
            Open in GitHub
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};

export default RepositoryItem;
