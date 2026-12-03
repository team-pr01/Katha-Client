import { ICONS } from "../../../assets";
import { Link, useNavigate } from "react-router-dom";
import type { TProduct } from "../../../types/product.type";
import { calculateProductDiscountedPercentage } from "../../../utils/calculateProductDiscountedPercentage";
import { useCart } from "../../../providers/CartProvider/CartProvider";
import { FiPackage } from "react-icons/fi";

const ProductCard = ({ product }: { product: TProduct }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const firstVariant = product?.variants?.[0];

  // If no variant, render a "coming soon" / fallback card
  if (!firstVariant) {
    return (
      <div className="rounded-lg bg-white border border-neutral-20 p-4 flex flex-col">
        <div className="aspect-square rounded-lg bg-neutral-20 flex items-center justify-center">
          <FiPackage className="text-neutral-45" size={40} />
        </div>
        <div className="mt-3">
          <p className="font-semibold text-neutral-5 line-clamp-2">
            {product?.name}
          </p>
          <p className="text-xs text-neutral-45 mt-1">Coming soon</p>
        </div>
      </div>
    );
  }

  const { _id, basePrice, discountedPrice, images, size, color, stock } =
    firstVariant;

  const handleAddProductToCart = () => {
    const payload = {
      productId: product?._id,
      variantId: _id,
      name: product?.name,
      image: images?.[0] || "",
      basePrice: basePrice as number,
      discountedPrice: discountedPrice as number,
      category: product?.category,
      size: size ?? "",
      color: color ?? "",
      quantity: 1,
      maxQuantity: stock ?? 0,
      packagingStyle: "regular",
      packagingStylePrice: 0,
    };
    addToCart(payload);
    navigate("/cart");
  };

  return (
    <div className="rounded-lg">
      <div className="relative rounded-t-lg aspect-square w-full">
        <Link to={`/product/${product?.slug}`} className="block w-full h-full">
          <img
            src={images[0]}
            alt=""
            className="rounded-t-lg w-full h-full object-cover"
          />
        </Link>
        {/* <button className="absolute top-3 right-3 bg-white border border-neutral-10/50 size-7 rounded-full flex items-center justify-center p-1">
    <GoHeart className="text-primary-10" />
  </button> */}
        <div className="absolute left-3 top-3 bg-neutral-5/50 text-white text-[8px] rounded-3xl flex items-center justify-center px-3 py-1 w-fit">
          {product?.category}
        </div>
        <button
          onClick={handleAddProductToCart}
          className="absolute right-3 top-2 bg-neutral-55/40 size-7 rounded-full flex justify-center items-center text-sm font-medium text-neutral-10 hover:bg-neutral-50 transition-colors"
          aria-label="Cart"
        >
          <img src={ICONS.cart} alt="Cart" className="size-4" />
        </button>
      </div>

      <div className="bg-white p-4 rounded-b-lg">
        <div className="mt-2">
          <Link
            to={`/product/${product?.slug}`}
            className="font-semibold text-neutral-5 hover:underline text-sm leading-normal line-clamp-2"
          >
            {product?.name}
          </Link>

          <div className="flex items-center gap-1 mt-2">
            <img src={ICONS.star} alt="" />
            <p className="text-xs text-neutral-10 uppercase flex items-center gap-2">
              {product?.averageRating} ({product?.totalReviews})<span>|</span>
              <span>{product?.soldCount} Sold</span>
            </p>
          </div>

          <div className="flex items-center gap-1 mt-2">
            <h3 className="font-semibold text-neutral-5">₹{discountedPrice}</h3>

            <p className="text-red-500 text-xs mt-0.5">
              <span className="line-through">₹{basePrice}</span>{" "}
              <span className="text-green-600 font-semibold">
                -
                {calculateProductDiscountedPercentage(
                  basePrice,
                  discountedPrice,
                )}
                %
              </span>
            </p>
          </div>
        </div>

        {/* <button
          onClick={handleAddProductToCart}
          className="text-neutral-5 underline font-semibold text-sm uppercase font-Inter mt-2"
        >
          Add to Cart
        </button> */}
      </div>
    </div>
  );
};

export default ProductCard;
