"use client"
import React, { useState, useEffect } from "react";

const ProductDetails = () => {
    const [Categories, setCategories] = useState([]);
    const [SelectedCategory, setSelectedCategory] = useState("Nitrates");

    useEffect(() => {
        fetch("/data/product.json")
            .then((res) => res.json())
            .then((data) => setCategories(data))
            .catch((error) => console.error("Error fetching JSON:", error));
    }, []);

    // Find the products of the selected category
    const selectedProducts = Categories.find(
        (cat) => cat.category === SelectedCategory
    )?.products;

    return (
        <div className="flex w-full bg-[#F5F5F5]">
            {/* Left Sidebar */}
            <div className="w-1/4 bg-white p-4 sticky top-0 h-screen overflow-y-auto">
                <h2 className="text-center font-poppins text-md font-bold mb-4">Our Categories</h2>
                {Categories.map((category) => (
                    <div key={category.category} className="mb-4">
                        {/* Category Name */}
                        <h3
                            className={`font-semibold cursor-pointer ${SelectedCategory === category.category ? "text-blue-600" : ""
                                }`}
                            onClick={() => setSelectedCategory(category.category)}
                        >
                            {category.category}
                        </h3>

                        {/* Subcategory / Product Names */}
                        {SelectedCategory === category.category && (
                            <ul className="ml-4 mt-2">
                                {category.products.map((product, index) => (
                                    <li key={index} className="py-1 text-gray-700 cursor-pointer hover:text-blue-500">
                                        {product.name}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>


            {/* Right Products */}
            <div className="w-3/4 p-6 h-screen overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">{SelectedCategory} Products</h2>
                <div className="grid grid-cols-2 gap-4">
                    {selectedProducts?.map((product, index) => (
                        <div
                            key={index}
                            className="border rounded-lg p-4 shadow hover:shadow-md transition"
                        >
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-40 object-cover mb-2"
                            />
                            <h3 className="font-semibold">{product.name}</h3>
                            <p>Price: ₹{product.price} / {product.unit}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
