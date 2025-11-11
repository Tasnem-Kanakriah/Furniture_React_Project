import { IoMdCart } from "react-icons/io";
import { MdDelete } from "react-icons/md";
import Navbar from "./Navbar";
import { useEffect, useState } from "react";

const MyCart = () => {

    const [cartItems, setCartItems] = useState([])

    useEffect(() => {
        const myCartLocaleStorage = JSON.parse(localStorage.getItem("cart")) || []
        setCartItems(myCartLocaleStorage)
    }, [])

    const myCartLocalStorage = JSON.parse(localStorage.getItem("cart")) || []

    const MyCart = myCartLocalStorage.map((card) => {
        return (
            <div key={card.id} id="card" className="flex flex-col justify-between shadow shadow-amber-950/30 rounded-lg">
                <div id="image">
                    <img className="rounded-lg" src={card.image[1]} alt="" />
                </div>
                <div id="content" className="p-6 flex flex-col justify-between h-full">
                    <h3 id="title" className="text-center py-2 font-caveat text-2xl font-bold">{card.title}</h3>
                    <p className=" text-md min-h-20 text-center">
                        {card.description}
                    </p>
                    <div id="cart" className="flex justify-end mt-4 gap-2">
                        <MdDelete className="cursor-pointer text-red-700" size="24px"
                            onClick={() => {
                                const updateCart = cartItems.filter(item => item.id !== card.id)
                                setCartItems(updateCart)
                                localStorage.setItem("cart", JSON.stringify(updateCart))
                            }} />
                        <IoMdCart className="cursor-pointer" size="24px" />
                    </div>
                </div>
            </div>
        )
    })

    return (
        <>
            <Navbar />
            <div className="mx-28 mt-40 flex flex-col items-center ">

                <h2 className="text-6xl font-caveat rounded-xl border-b-3 mb-20 w-fit pb-2 px-8 ">
                    My Cart
                </h2>
                <div id="cards" className="grid grid-cols-4 gap-6">
                    {MyCart}
                </div>
            </div>
        </>
    )
}

export default MyCart