import React, { useCallback, useContext } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../Data/CartContext";

const Checkout = () => {

    const { GetCartItem , remove , updateQuantity , GetTotal , clearCart } = useContext(CartContext)
    const CartItems = GetCartItem()
    const total = GetTotal()
    const taxed = (total * 0.05).toFixed(2)
    const grandTotal = Number(total) + Number(taxed)
    
    function placeOrder(){
        alert("Order Placed!!")
        clearCart()
    }
    return (
        <div className="min-h-screen bg-white pt-10 px-5 mb-8 lg:px-20">
            <h1 className="text-4xl lg:text-5xl font-bold text-center text-gray-900">
                Checkout
            </h1>
            <hr className="my-6 border-gray-300" />
            <div className="grid grid-cols-1  lg:grid-cols-3 gap-8 mt-10">

                
                <div className="lg:col-span-2 border border-gray-300 rounded-lg overflow-hidden">
                    <div className="border-b border-gray-300 px-5 py-4">
                        <h2 className="text-2xl font-semibold">Item List</h2>
                    </div>
                    {CartItems.map((item)=>(
                        <div className="flex items-center justify-between px-6 py-8 border-b border-gray-300">
                        <div className="flex items-center gap-6">
                            <img
                                src={item.product.image}
                                alt={item.product.name}
                                className="w-24 h-24 object-contain"
                            />

                            <div>
                                <h3 className="text-xl font-semibold">
                                    {item.product.name}
                                </h3>

                                <p className="text-gray-500 mt-1">
                                    {item.product.category}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-4">
                            <div className="flex items-center gap-8 text-2xl font-semibold">
                                <button className="hover:text-gray-600 cursor-pointer" onClick={()=> updateQuantity(item.id , item.quantity - 1)}>
                                    -
                                </button>

                                <span>
                                    {item.quantity}
                                </span>

                                <button className="hover:text-gray-600 cursor-pointer" onClick={()=> updateQuantity(item.id , item.quantity + 1)}>
                                    +
                                </button>
                            </div>

                            <p className="font-semibold text-lg">
                                ₹{item.product.price * item.quantity}
                            </p>
                            <button className="">Remove</button>
                            <button onClick={()=> remove(item.id)} className="bg-gray-800 text-white px-5 py-3 rounded-lg font-medium hover:bg-black transition-all duration-300 cursor-pointer flex gap-2">Remove</button>
                        </div>

                    </div>
                    ))}
                </div>



                <div className="border border-gray-300 rounded-lg h-fit">
                    <div className="border-b border-gray-300 px-5 py-4">
                        <h2 className="text-2xl font-semibold">Order Summary</h2>
                    </div>

                    <div className="p-5 space-y-4">
                        <div className="flex justify-between">
                            <span>Products (2)</span>
                            <span>₹{total}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>₹99</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Tax</span>
                            <span>₹{taxed}</span>
                        </div>

                        <hr />

                        <div className="flex justify-between text-lg font-bold">
                            <span>Total Amount</span>
                            <span>₹{grandTotal}</span>
                        </div>
                        <button onClick={placeOrder} className="w-full bg-gray-800 text-white py-4 rounded-lg text-lg font-semibold mt-4 cursor-pointer opacity-70"
                        > Place Order </button>
                        <Link to="/products" className="flex justify-center items-center gap-2 border border-gray-400 rounded-lg py-3 hover:bg-gray-100 transition"
                        > <ArrowLeft size={18} /> Back to Shopping </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;