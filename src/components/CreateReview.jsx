import { View, TextInput, Pressable, StyleSheet } from "react-native";
import { useNavigate } from "react-router-native";
import { Formik } from "formik";
import * as yup from "yup";
import Text from "./Text";
import theme from "../theme";
import useCreateReview from "../hooks/useCreateReview";

const validationSchema = yup.object().shape({
  ownerName: yup.string().trim().required("Repository owner name is required"),
  repositoryName: yup.string().trim().required("Repository name is required"),
  rating: yup
    .number()
    .transform((value, originalValue) => {
      if (
        originalValue === "" ||
        originalValue === null ||
        originalValue === undefined
      ) {
        return undefined;
      }
      const parsed = Number(originalValue);
      return Number.isNaN(parsed) ? NaN : parsed;
    })
    .typeError("Rating must be a number between 0 and 100")
    .min(0, "Rating must be at least 0")
    .max(100, "Rating must be at most 100")
    .required("Rating is required"),
  text: yup.string().optional(),
});

const initialValues = {
  ownerName: "",
  repositoryName: "",
  rating: "",
  text: "",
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
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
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

const ReviewForm = ({ onSubmit }) => {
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
        const showOwnerError = touched.ownerName && Boolean(errors.ownerName);
        const showRepoError =
          touched.repositoryName && Boolean(errors.repositoryName);
        const showRatingError = touched.rating && Boolean(errors.rating);
        const showTextError = touched.text && Boolean(errors.text);

        return (
          <View style={styles.container}>
            <View>
              <TextInput
                style={[styles.input, showOwnerError && styles.inputError]}
                placeholder="Repository owner name"
                value={values.ownerName}
                onChangeText={handleChange("ownerName")}
                onBlur={handleBlur("ownerName")}
                autoCapitalize="none"
              />
              {showOwnerError && (
                <Text style={styles.errorText}>{errors.ownerName}</Text>
              )}
            </View>

            <View>
              <TextInput
                style={[styles.input, showRepoError && styles.inputError]}
                placeholder="Repository name"
                value={values.repositoryName}
                onChangeText={handleChange("repositoryName")}
                onBlur={handleBlur("repositoryName")}
                autoCapitalize="none"
              />
              {showRepoError && (
                <Text style={styles.errorText}>{errors.repositoryName}</Text>
              )}
            </View>

            <View>
              <TextInput
                style={[styles.input, showRatingError && styles.inputError]}
                placeholder="Rating between 0 and 100"
                value={values.rating}
                onChangeText={handleChange("rating")}
                onBlur={handleBlur("rating")}
                keyboardType="numeric"
              />
              {showRatingError && (
                <Text style={styles.errorText}>{errors.rating}</Text>
              )}
            </View>

            <View>
              <TextInput
                style={[
                  styles.input,
                  styles.multilineInput,
                  showTextError && styles.inputError,
                ]}
                placeholder="Review"
                value={values.text}
                onChangeText={handleChange("text")}
                onBlur={handleBlur("text")}
                multiline
              />
              {showTextError && (
                <Text style={styles.errorText}>{errors.text}</Text>
              )}
            </View>

            <Pressable style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Create a review</Text>
            </Pressable>
          </View>
        );
      }}
    </Formik>
  );
};

const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const data = await createReview(values);
      const repositoryId = data?.createReview?.repositoryId;
      if (repositoryId) {
        navigate(`/repositories/${repositoryId}`);
      }
    } catch (e) {
      console.log(e);
    }
  };

  return <ReviewForm onSubmit={onSubmit} />;
};

export default CreateReview;
