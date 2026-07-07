import React, { createContext, useContext, useState } from 'react'
import { set } from 'react-hook-form'
import { GetProduct } from './ProductsData'

export const CartContext = createContext(null)

const CartProvider = ({ children }) => {
    const [items, setItems] = useState([])

    function addtoCart(productID){
        const existing = items.find((p)=>p.id === productID)
        if(existing){
            const currentQuantity = existing.quantity
            const updatedCartItem = items.map((p)=>
            p.id === productID ? {id: productID , quantity: currentQuantity + 1} : p)
            setItems(updatedCartItem)
        }
        else{
            setItems([...items,{id: productID , quantity: 1}])
        }
    }

    function remove(productID) {
    setItems(items.filter((item) => item.id !== productID));
}

    function updateQuantity(productID, quantity){
        if (quantity <= 0){
            remove(productID)
            return;
        }
        setItems(items.map((item)=> item.id === productID ? { ...item,quantity } : item))
    } 
    function clearCart(){
        setItems([])
    }
    function GetTotal() {
    const cartItems = GetCartItem();

    return cartItems.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}

    function GetCartItem() {
    return items.map(item => ({...item,product: GetProduct(item.id),})).filter(item => item.product);
}
    
    return <CartContext.Provider value={{items , addtoCart , clearCart, GetCartItem , remove , updateQuantity, GetTotal}}>{children}</CartContext.Provider>
}

export default CartProvider