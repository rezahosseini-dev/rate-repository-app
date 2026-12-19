import { useMutation } from "@apollo/client/react";
import { CREATE_USER } from "../graphql/mutations";

const useSignUp = () => {
  const [mutate, result] = useMutation(CREATE_USER);

  const signUp = async ({ username, password }) => {
    const { data } = await mutate({
      variables: {
        user: {
          username: username.trim(),
          password,
        },
      },
    });

    return data;
  };

  return [signUp, result];
};

export default useSignUp;
