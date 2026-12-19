import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";
import { Formik } from "formik";
import * as yup from "yup";
import Text from "./Text";
import theme from "../theme";
import useSignUp from "../hooks/useSignUp";
import useSignIn from "../hooks/useSignIn";

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .trim()
    .min(5, "Username must be at least 5 characters")
    .max(30, "Username must be at most 30 characters")
    .required("Username is required"),
  password: yup
    .string()
    .min(5, "Password must be at least 5 characters")
    .max(50, "Password must be at most 50 characters")
    .required("Password is required"),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords do not match")
    .required("Password confirmation is required"),
});

const initialValues = {
  username: "",
  password: "",
  passwordConfirmation: "",
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors?.white || "#ffffff",
    padding: 15,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#586069",
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: theme.colors?.textPrimary || "#24292e",
    backgroundColor: "#ffffff",
  },
  inputError: {
    borderColor: "#d73a4a",
  },
  errorText: {
    color: "#d73a4a",
    fontSize: 13,
    marginTop: 4,
  },
  button: {
    backgroundColor: theme.colors?.primary || "#0366d6",
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});

const SignUpForm = ({ onSubmit }) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => {
        const showUsernameError = touched.username && Boolean(errors.username);
        const showPasswordError = touched.password && Boolean(errors.password);
        const showConfirmError =
          touched.passwordConfirmation && Boolean(errors.passwordConfirmation);

        return (
          <View style={styles.container}>
            <View>
              <TextInput
                style={[styles.input, showUsernameError && styles.inputError]}
                placeholder="Username"
                value={values.username}
                onChangeText={handleChange("username")}
                onBlur={handleBlur("username")}
                autoCapitalize="none"
              />
              {showUsernameError && (
                <Text style={styles.errorText}>{errors.username}</Text>
              )}
            </View>

            <View>
              <TextInput
                style={[styles.input, showPasswordError && styles.inputError]}
                placeholder="Password"
                value={values.password}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                secureTextEntry
              />
              {showPasswordError && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}
            </View>

            <View>
              <TextInput
                style={[styles.input, showConfirmError && styles.inputError]}
                placeholder="Password confirmation"
                value={values.passwordConfirmation}
                onChangeText={handleChange("passwordConfirmation")}
                onBlur={handleBlur("passwordConfirmation")}
                secureTextEntry
              />
              {showConfirmError && (
                <Text style={styles.errorText}>
                  {errors.passwordConfirmation}
                </Text>
              )}
            </View>

            <Pressable style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Sign up</Text>
            </Pressable>
          </View>
        );
      }}
    </Formik>
  );
};

const SignUp = () => {
  const [signUp] = useSignUp();
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    try {
      await signUp({ username, password });
      await signIn({ username, password });
      navigate("/");
    } catch (e) {
      console.log(e);
    }
  };

  return <SignUpForm onSubmit={onSubmit} />;
};

export default SignUp;
