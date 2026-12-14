import { useQuery } from "@apollo/client/react";
import { GET_REPOSITORIES } from "../graphql/queries";

const useRepositories = () => {
  const { data, loading, error, refetch } = useQuery(GET_REPOSITORIES, {
    fetchPolicy: "cache-and-network",
  });

  if (error) {
    console.log("Error fetching repositories:", error);
  }

  return {
    repositories: data?.repositories,
    loading,
    refetch,
  };
};

export default useRepositories;
