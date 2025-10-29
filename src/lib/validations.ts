import * as yup from 'yup';

export const courseSchema = yup.object({
  title: yup.string().min(3).required(),
  slug: yup.string().matches(/^[a-z0-9-]+$/).required(),
  price: yup.number().min(0).required(),
  modules: yup.array().of(
    yup.object({
      title: yup.string().required(),
      pdfUrl: yup.string().url().required(),
    })
  ),
  questions: yup.array().of(
    yup.object({
      text: yup.string().required(),
      options: yup.array().of(yup.string()).length(3).required(),
      correctIndex: yup.number().oneOf([0, 1, 2]).required(),
    })
  ),
});
