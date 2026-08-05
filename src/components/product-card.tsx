import type { Product } from "../features/products/products";

type Props = {
  product?: Product;
  onOpenDialog: () => void;
};

const Card = (props: Props) => {
  const { product, onOpenDialog } = props;
  return (
    <div className="product-card">
      <h3>{product?.title}</h3>

      <p>{product?.description}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onOpenDialog();
        }}
      >
        Detail
      </button>
    </div>
  );
};

export default Card;
