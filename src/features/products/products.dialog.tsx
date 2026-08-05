import { type ChangeEvent, type FormEvent, useState } from "react";
import type { Product } from "./products";

type Props = {
  mode: "create" | "detail";
  product?: Product;
  createProduct: (product: Partial<Product>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  onClose: () => void;
};

const ProductDialog = ({
  mode,
  product,
  createProduct,
  updateProduct,
  deleteProduct,
  onClose,
}: Props) => {
  const [isEdit, setIsEdit] = useState(false);

  const [form, setForm] = useState({
    title: product?.title ?? "",
    description: product?.description ?? "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isEdit) {
      updateProduct(product?.id as number, form);
    } else {
      createProduct(form);
    }

    onClose();
  };

  const disabled = mode === "detail" && !isEdit;

  return (
    <div className="dialog-backdrop">
      <div className="dialog">
        <h2>{mode === "create" ? "Add Product" : "Product Detail"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              disabled={disabled}
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              disabled={disabled}
            />
          </div>

          <div className="dialog-actions">
            <button type="button" onClick={onClose}>
              Close
            </button>

            {mode === "create" && (
              <button
                type="submit"
                disabled={form?.title == "" || form?.description == ""}
              >
                Submit
              </button>
            )}

            {mode === "detail" && (
              <>
                {!isEdit ? (
                  <button type="button" onClick={() => setIsEdit(true)}>
                    Edit
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setForm({
                          title: product?.title ?? "",
                          description: product?.description ?? "",
                        });

                        setIsEdit(false);
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={form?.title == "" || form?.description == ""}
                    >
                      Submit
                    </button>
                  </>
                )}
              </>
            )}

            <button
              onClick={(e) => {
                e.preventDefault();
                deleteProduct(product?.id as number);
                onClose();
              }}
            >
              Delete
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductDialog;
