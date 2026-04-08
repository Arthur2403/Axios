import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "../validationSchema";

export default function ProductForm({ onSubmit, editingProduct }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    if (editingProduct) {
      reset(editingProduct);
    } else {
      reset({
        name: "",
        price: "",
        category: "",
        description: "",
        inStock: false,
      });
    }
  }, [editingProduct, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input placeholder="Name" {...register("name")} />
      <p>{errors.name?.message}</p>

      <input placeholder="Price" {...register("price")} />
      <p>{errors.price?.message}</p>

      <select {...register("category")}>
        <option value="">Select</option>
        <option value="electronics">electronics</option>
        <option value="clothes">clothes</option>
        <option value="books">books</option>
      </select>
      <p>{errors.category?.message}</p>

      <textarea placeholder="Description" {...register("description")} />
      <p>{errors.description?.message}</p>

      <label>
        <input type="checkbox" {...register("inStock")} />
        In Stock
      </label>

      <button type="submit">
        {editingProduct ? "Update" : "Create"}
      </button>
    </form>
  );
}