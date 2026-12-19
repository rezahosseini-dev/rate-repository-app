import { FlatList, View, Pressable, Alert, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";
import { useQuery } from "@apollo/client/react";
import { format } from "date-fns";
import { ME } from "../graphql/queries";
import useDeleteReview from "../hooks/useDeleteReview";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  reviewCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    gap: 12,
  },
  reviewTopRow: {
    flexDirection: "row",
    gap: 15,
  },
  ratingCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: theme.colors?.primary || "#0366d6",
    alignItems: "center",
    justifyContent: "center",
  },
  ratingText: {
    color: theme.colors?.primary || "#0366d6",
    fontWeight: "bold",
    fontSize: 16,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  repoName: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#24292e",
  },
  dateText: {
    color: "#586069",
    fontSize: 13,
  },
  reviewText: {
    marginTop: 4,
    color: "#24292e",
    fontSize: 14,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 10,
  },
  viewButton: {
    flex: 1,
    backgroundColor: theme.colors?.primary || "#0366d6",
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#d73a4a",
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 14,
  },
  emptyContainer: {
    padding: 20,
    alignItems: "center",
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const ReviewItem = ({ review, onViewRepository, onDeleteReview }) => {
  const formattedDate = review.createdAt
    ? format(new Date(review.createdAt), "dd.MM.yyyy")
    : "";

  const repositoryId = review.repository?.id;
  const repositoryTitle = review.repository?.fullName || "Repository";

  const handleDeletePress = () => {
    Alert.alert(
      "Delete review",
      "Are you sure you want to delete this review?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => onDeleteReview?.(review.id),
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <View style={styles.reviewCard}>
      <View style={styles.reviewTopRow}>
        <View style={styles.ratingCircle}>
          <Text style={styles.ratingText}>{review.rating}</Text>
        </View>
        <View style={styles.content}>
          <Text style={styles.repoName}>{repositoryTitle}</Text>
          <Text style={styles.dateText}>{formattedDate}</Text>
          {review.text ? (
            <Text style={styles.reviewText}>{review.text}</Text>
          ) : null}
        </View>
      </View>

      <View style={styles.actionsRow}>
        <Pressable
          style={styles.viewButton}
          onPress={() => repositoryId && onViewRepository?.(repositoryId)}
        >
          <Text style={styles.buttonText}>View repository</Text>
        </Pressable>

        <Pressable style={styles.deleteButton} onPress={handleDeletePress}>
          <Text style={styles.buttonText}>Delete review</Text>
        </Pressable>
      </View>
    </View>
  );
};

const MyReviews = () => {
  const { data, loading, refetch } = useQuery(ME, {
    variables: { includeReviews: true },
    fetchPolicy: "cache-and-network",
  });
  const [deleteReview] = useDeleteReview();
  const navigate = useNavigate();

  const reviews = data?.me?.reviews?.edges
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  const handleViewRepository = (repositoryId) => {
    navigate(`/repositories/${repositoryId}`);
  };

  const handleDeleteReview = async (id) => {
    try {
      await deleteReview(id);
      await refetch();
    } catch (e) {
      console.log(e);
    }
  };

  if (loading && reviews.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text>Loading reviews...</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <ReviewItem
          review={item}
          onViewRepository={handleViewRepository}
          onDeleteReview={handleDeleteReview}
        />
      )}
      ListEmptyComponent={
        <View style={styles.emptyContainer}>
          <Text>No reviews yet.</Text>
        </View>
      }
    />
  );
};

export default MyReviews;
