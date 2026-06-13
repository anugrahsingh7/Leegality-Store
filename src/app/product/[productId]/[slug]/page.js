"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
import Navbar from "@/components/Navbar";

export default function ProductPage({ params }) {
  const { productId } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [zoomStyle, setZoomStyle] = useState({ display: "none" });
  const [quantity, setQuantity] = useState(0);
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) return;
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${productId}`,
        );
        setProduct(response.data);
        if (response.data.images?.length > 0) {
          setSelectedImage(response.data.images[0]);
        }
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch product:", error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleNextImage = () => {
    if (!product?.images?.length) return;
    const nextIndex = (currentImageIndex + 1) % product.images.length;
    setCurrentImageIndex(nextIndex);
    setSelectedImage(product.images[nextIndex]);
  };

  const handlePrevImage = () => {
    if (!product?.images?.length) return;
    const prevIndex =
      (currentImageIndex - 1 + product.images.length) % product.images.length;
    setCurrentImageIndex(prevIndex);
    setSelectedImage(product.images[prevIndex]);
  };

  const handleMouseMove = (e) => {
    if (!product) return;
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`,
      backgroundImage: `url(${selectedImage || product.thumbnail})`,
    });
  };

  const handleMouseLeave = () => setZoomStyle({ display: "none" });

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error("Failed to copy URL:", err);
    }
  };

  const handleAddToCart = () => {
    setIsInCart(true);
    setQuantity(1);
  };

  const handleBuyNow = () => {
    setIsInCart(true);
    setQuantity(1);
    alert("Proceeding to checkout!");
  };

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleRemoveFromCart = () => {
    setIsInCart(false);
    setQuantity(0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex items-center justify-center min-h-[70vh] px-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#febd69] border-t-transparent rounded-full animate-spin"></div>
            <div className="text-lg font-semibold text-gray-700">
              Loading...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex items-center justify-center min-h-[70vh] px-4">
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center">
            <div className="text-5xl mb-4">😕</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Product Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The product you're looking for doesn't exist.
            </p>
            <button
              onClick={() => router.push("/")}
              className="bg-[#febd69] text-gray-900 px-6 py-3 rounded-md font-semibold hover:bg-[#f0a500] transition-colors w-full"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {copied && (
        <div className="fixed top-24 right-4 bg-green-500 text-white px-5 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2 animate-slide-in">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="font-medium">Link copied!</span>
        </div>
      )}

      <Navbar />

      <div className="max-w-6xl mx-auto px-4 py-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 lg:p-8">
            <div className="space-y-4">
              <div className="relative group aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200">
                <div
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  className="w-full h-full cursor-zoom-in relative"
                >
                  <Image
                    src={selectedImage || product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={true}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none bg-no-repeat bg-[length:250%] z-10"
                    style={zoomStyle}
                  />
                </div>

                {product.images && product.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
                    >
                      <svg
                        className="w-5 h-5 text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
                    >
                      <svg
                        className="w-5 h-5 text-gray-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {product.images && product.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedImage(img);
                        setCurrentImageIndex(idx);
                      }}
                      className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === img
                          ? "border-[#febd69] ring-2 ring-[#febd69]/20"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <div className="relative w-full h-full">
                        <Image
                          src={img}
                          alt={`${product.title} ${idx + 1}`}
                          fill
                          className="object-contain bg-gray-50 p-2"
                          sizes="64px"
                          priority={idx === 0}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={handleCopyUrl}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors w-full justify-center lg:justify-start"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                  />
                </svg>
                {copied ? "Link copied to clipboard!" : "Share this product"}
              </button>
            </div>

            <div className="flex flex-col space-y-6">
              <div>
                <h1 className="text-xl lg:text-2xl font-semibold text-gray-900 leading-tight mb-3">
                  {product.title}
                </h1>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? "fill-current"
                            : "fill-gray-300"
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {product.rating}
                  </span>
                  <span className="text-sm text-gray-500">
                    out of 5 ({product.reviews?.length || 0} reviews)
                  </span>
                </div>

                <div className="text-2xl lg:text-3xl font-bold text-red-600 mb-2">
                  ${product.price}
                </div>
                {product.discountPercentage > 0 && (
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-gray-500 line-through">
                      $
                      {Math.round(
                        product.price / (1 - product.discountPercentage / 100),
                      )}
                    </span>
                    <span className="text-sm font-semibold text-green-600">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Product Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Brand</span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.brand || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Category</span>
                      <span className="text-sm font-medium text-gray-900 capitalize">
                        {product.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Stock</span>
                      <span
                        className={`text-sm font-medium ${product.stock > 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {product.stock > 0
                          ? `${product.stock} in stock`
                          : "Out of stock"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">SKU</span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.sku || "N/A"}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Weight</span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.weight} kg
                      </span>
                    </div>
                    {product.dimensions && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">
                          Dimensions
                        </span>
                        <span className="text-sm font-medium text-gray-900">
                          {product.dimensions.width} x{" "}
                          {product.dimensions.height} x{" "}
                          {product.dimensions.depth} cm
                        </span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Warranty</span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.warrantyInformation || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Shipping</span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.shippingInformation || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Return Policy
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.returnPolicy || "N/A"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Min Order Qty
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {product.minimumOrderQuantity || 1}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Selector (only show when in cart) */}
              {isInCart && (
                <div className="space-y-3">
                  <label className="text-sm font-medium text-gray-900">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={decreaseQuantity}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors font-semibold"
                    >
                      -
                    </button>
                    <span className="text-lg font-semibold text-gray-900 min-w-[3rem] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={increaseQuantity}
                      className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors font-semibold"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart & Buy Now Buttons */}
              <div className="space-y-3">
                {!isInCart ? (
                  <>
                    <button
                      onClick={handleAddToCart}
                      className="w-full bg-[#febd69] text-gray-900 py-3 px-6 rounded-md font-semibold text-lg hover:bg-[#f0a500] transition-all active:scale-[0.99] shadow-sm"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={handleBuyNow}
                      className="w-full bg-orange-500 text-white py-3 px-6 rounded-md font-semibold text-lg hover:bg-orange-600 transition-all active:scale-[0.99] shadow-sm"
                    >
                      Buy Now
                    </button>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-3 rounded-md border border-green-200">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="font-semibold">
                        Product added to cart!
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveFromCart}
                      className="w-full bg-red-500 text-white py-3 px-6 rounded-md font-semibold text-lg hover:bg-red-600 transition-all active:scale-[0.99] shadow-sm"
                    >
                      Remove from Cart
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-base font-semibold text-gray-900 mb-3">
                  Description
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Reviews Section */}
              {product.reviews && product.reviews.length > 0 && (
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-base font-semibold text-gray-900 mb-4">
                    Customer Reviews
                  </h3>
                  <div className="space-y-4">
                    {product.reviews.map((review, index) => (
                      <div
                        key={index}
                        className="border-b border-gray-100 pb-4"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex items-center text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < Math.floor(review.rating)
                                    ? "fill-current"
                                    : "fill-gray-300"
                                }`}
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                          <span className="text-sm font-semibold text-gray-900">
                            {review.reviewerName}
                          </span>
                          <span className="text-xs text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
