import { IoMdCart } from "react-icons/io";
import { useAllCards } from "../Context/AllCardsContext";
// import { useMyCart } from "../Context/MyCartContext";

const CardsList = () => {

    const { allCards } = useAllCards()
    // const { myCart, setMyCart } = useMyCart()


    // console.log(allCards);

    const AllCards = allCards.map((card) => {
        // console.log(card);
        return (
            <div key={card.id} id="card" className="flex flex-col justify-between shadow shadow-amber-950/30 rounded-lg">
                <div id="image">
                    <img className="rounded-lg w-screen" src={card.image[1]} alt="" />
                </div>
                <div id="content" className="p-6 flex flex-col justify-between h-full">
                    <h3 id="title" className="text-center py-2 font-caveat text-2xl font-bold">{card.title}</h3>
                    <p className=" text-md min-h-20 text-center">
                        {card.description}
                    </p>
                    <div id="cart" className="flex justify-end mt-4 gap-2">
                        <IoMdCart onClick={() => {
                            // console.log(myCart);
                            console.log(card.id);
                            // setMyCart((prev) => [...prev, card])
                            const myCart = JSON.parse(localStorage.getItem("cart")) || []
                            const updateMyCart = [...myCart, card]
                            localStorage.setItem("cart", JSON.stringify(updateMyCart))
                        }} className="cursor-pointer" size="24px" />
                    </div>
                </div>
            </div>
        )
    })

    return (
        <>
            <h2 className="text-6xl font-caveat rounded-xl border-b-3 mb-20 w-fit pb-2 px-8 ">
                Our Products
            </h2>
            <div id="cards" className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {AllCards}
            </div>
            {/* <div id="cards" className="flex gap-y-6 flex-wrap mb-10 justify-between">
                {AllCards}
            </div> */}
        </>
    )
}

export default CardsList