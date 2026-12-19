import { useMutation } from "@apollo/client/react";
import { CREATE_REVIEW } from "../graphql/mutations";

const useCreateReview = () => {
  const [mutate, result] = useMutation(CREATE_REVIEW);

  const createReview = async ({ ownerName, repositoryName, rating, text }) => {
    const formattedReview = {
      ownerName: ownerName.trim(),
      repositoryName: repositoryName.trim(),
      rating: Number(rating),
      text: text ?? "",
    };

    const { data } = await mutate({
      variables: { review: formattedReview },
    });

    return data;
  };

  return [createReview, result];
};

export default useCreateReview;
