import * as yup from "yup"; //import all exports from the yup

// ✅ Validation Schema
export const studentSchemaValidation = yup.object().shape({
  name: yup.string().required("Name is required"),
  quiz: yup.number().min(1).max(100).required("Invalid quiz."),
  me: yup.number().min(1).max(100).required("Invalid ME."),
  fe: yup.number().min(1).max(100).required("Invalid FE."),
});
