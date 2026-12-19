import { useState } from "react";
import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";
import * as yup from "yup";
import Text from "./Text";
import theme from "../theme";
import useSignIn from "../hooks/useSignIn";

const validationSchema = yup.object().shape({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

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

export const SignInContainer = ({ onSubmit }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState({
    username: false,
    password: false,
  });
  const [errors, setErrors] = useState({});

  const validateForm = async (values) => {
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      return true;
    } catch (err) {
      const nextErrors = {};
      if (err.inner) {
        err.inner.forEach((item) => {
          if (item.path && !nextErrors[item.path]) {
            nextErrors[item.path] = item.message;
          }
        });
      }
      setErrors(nextErrors);
      return false;
    }
  };

  const handleBlur = async (field) => {
    const nextTouched = { ...touched, [field]: true };
    setTouched(nextTouched);
    await validateForm({ username, password });
  };

  const handleChange = async (field, value) => {
    if (field === "username") setUsername(value);
    if (field === "password") setPassword(value);

    if (touched[field]) {
      const nextValues = {
        username: field === "username" ? value : username,
        password: field === "password" ? value : password,
      };
      await validateForm(nextValues);
    }
  };

  const handleSubmit = async () => {
    setTouched({ username: true, password: true });
    const isValid = await validateForm({ username, password });
    if (isValid) {
      onSubmit({ username, password });
    }
  };

  const showUsernameError = touched.username && Boolean(errors.username);
  const showPasswordError = touched.password && Boolean(errors.password);

  return (
    <View style={styles.container}>
      <View>
        <TextInput
          testID="usernameField"
          style={[styles.input, showUsernameError && styles.inputError]}
          placeholder="Username"
          value={username}
          onChangeText={(text) => handleChange("username", text)}
          onBlur={() => handleBlur("username")}
          autoCapitalize="none"
        />
        {showUsernameError && (
          <Text style={styles.errorText}>{errors.username}</Text>
        )}
      </View>

      <View>
        <TextInput
          testID="passwordField"
          style={[styles.input, showPasswordError && styles.inputError]}
          placeholder="Password"
          value={password}
          onChangeText={(text) => handleChange("password", text)}
          onBlur={() => handleBlur("password")}
          secureTextEntry
        />
        {showPasswordError && (
          <Text style={styles.errorText}>{errors.password}</Text>
        )}
      </View>

      <Pressable
        testID="submitButton"
        style={styles.button}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    const { username, password } = values;

    try {
      const { data } = await signIn({ username, password });
      if (data?.authenticate?.accessToken) {
        navigate("/");
      }
    } catch (e) {
      console.log(e);
    }
  };

  return <SignInContainer onSubmit={onSubmit} />;
};

export default SignIn;
