import * as yup from "yup";

export const schema = yup.object({
  name: yup.string().required("Введіть назву").min(3, "Мінімум 3 літери"),
  price: yup
    .number()
    .typeError("Ціна має бути числом")
    .positive("Ціна має бути додатною")
    .required("Вкажіть ціну"),
  category: yup.string().required("Оберіть категорію"),
  description: yup.string().max(200, "Забагато тексту"),
  inStock: yup.boolean(),
});