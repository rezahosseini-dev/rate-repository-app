import { View, Text, ScrollView, StyleSheet, Pressable } from "react-native";
import { Link } from "react-router-native";
import { useQuery, useApolloClient } from "@apollo/client/react";
import Constants from "expo-constants";
import { ME } from "../graphql/queries";
import useAuthStorage from "../hooks/useAuthStorage";

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: "#24292e",
    paddingBottom: 15,
  },
  scrollContent: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    gap: 20,
  },
  tabText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 16,
  },
  signOutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  usernameText: {
    color: "#9ecbff",
    fontSize: 14,
    fontWeight: "600",
  },
});

const AppBar = () => {
  const { data } = useQuery(ME);
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();

  const isSignedIn = Boolean(data?.me);

  const handleSignOut = async () => {
    if (authStorage) {
      await authStorage.removeAccessToken();
    }
    await apolloClient.resetStore();
  };

  return (
    <View style={styles.container}>
      <ScrollView horizontal contentContainerStyle={styles.scrollContent}>
        <Link to="/">
          <Text style={styles.tabText}>Repositories</Text>
        </Link>
        {isSignedIn && (
          <Link to="/create-review">
            <Text style={styles.tabText}>Create a review</Text>
          </Link>
        )}
        {isSignedIn && (
          <Link to="/my-reviews">
            <Text style={styles.tabText}>My reviews</Text>
          </Link>
        )}
        {isSignedIn ? (
          <Pressable onPress={handleSignOut} style={styles.signOutButton}>
            <Text style={styles.tabText}>Sign out</Text>
            <Text style={styles.usernameText}>({data?.me?.username})</Text>
          </Pressable>
        ) : (
          <Link to="/signin">
            <Text style={styles.tabText}>Sign in</Text>
          </Link>
        )}
        {!isSignedIn && (
          <Link to="/signup">
            <Text style={styles.tabText}>Sign up</Text>
          </Link>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
