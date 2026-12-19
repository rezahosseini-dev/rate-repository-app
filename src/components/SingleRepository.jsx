import { View, FlatList, StyleSheet } from "react-native";
import { useParams } from "react-router-native";
import { format } from "date-fns";
import Text from "./Text";
import RepositoryItem from "./RepositoryItem";
import useRepository from "../hooks/useRepository";
import theme from "../theme";

const RATING_SIZE = 44;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1e4e8",
  },
  messageContainer: {
    padding: 15,
  },
  separator: {
    height: 10,
  },
  headerWrapper: {
    marginBottom: 10,
  },
  reviewContainer: {
    backgroundColor: theme.colors?.white || "#ffffff",
    padding: 15,
    flexDirection: "row",
    gap: 15,
  },
  ratingCircle: {
    width: RATING_SIZE,
    height: RATING_SIZE,
    borderRadius: RATING_SIZE / 2,
    borderWidth: 2,
    borderColor: theme.colors?.primary || "#0366d6",
    alignItems: "center",
    justifyContent: "center",
  },
  ratingText: {
    color: theme.colors?.primary || "#0366d6",
  },
  reviewContent: {
    flex: 1,
    gap: 4,
  },
  reviewText: {
    marginTop: 4,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const ReviewItem = ({ review }) => {
  const formattedDate = review.createdAt
    ? format(new Date(review.createdAt), "dd MMM yyyy")
    : "";

  return (
    <View style={styles.reviewContainer}>
      <View style={styles.ratingCircle}>
        <Text style={styles.ratingText} fontWeight="bold" fontSize="subheading">
          {review.rating}
        </Text>
      </View>

      <View style={styles.reviewContent}>
        <Text fontWeight="bold" fontSize="subheading">
          {review.user?.username}
        </Text>
        <Text color="textSecondary" fontSize="body">
          {formattedDate}
        </Text>
        <Text style={styles.reviewText}>{review.text}</Text>
      </View>
    </View>
  );
};

const RepositoryHeader = ({ repository }) => (
  <View style={styles.headerWrapper}>
    <RepositoryItem item={repository} showGitHubButton />
  </View>
);

const SingleRepository = () => {
  const { id } = useParams();
  const { repository, loading, error, fetchMore } = useRepository({
    id,
    first: 3,
  });

  if (loading && !repository) {
    return (
      <View style={styles.messageContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  if (error || !repository) {
    return (
      <View style={styles.messageContainer}>
        <Text>Repository not found.</Text>
      </View>
    );
  }

  const reviews = repository.reviews
    ? repository.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      style={styles.container}
      data={reviews}
      renderItem={({ item }) => <ReviewItem review={item} />}
      keyExtractor={({ id: reviewId }) => reviewId}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={<RepositoryHeader repository={repository} />}
      onEndReached={fetchMore}
      onEndReachedThreshold={0.5}
    />
  );
};

export default SingleRepository;
