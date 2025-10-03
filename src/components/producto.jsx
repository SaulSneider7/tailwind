function Producto() {
  return (
    <div className="max-w-xs bg-white rounded-lg shadow-md p-4">
      <div className="h-40 bg-gray-100 rounded mb-4"></div>
      <h2 className="text-lg font-semibold">Product Title</h2>
      <p className="text-green-600 font-semibold mb-2">$19.99</p>
      <div className="flex items-center space-x-1 text-yellow-400 mb-4">
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
        <i className="fa-solid fa-star"></i>
      </div>
      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
        <i className="fa-solid fa-cart-shopping mr-2"></i> Add to Cart
      </button>
    </div>
  );
}

export default Producto;