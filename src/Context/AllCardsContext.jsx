import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const AllCardsContext = createContext([])

export const AllCardsProvider = ({ children }) => {
    const [allCards, setAllCards] = useState([])

    useEffect(() => {
        axios.get("https://66f8d38d2a683ce973103919.mockapi.io/furniture")
        // axios.get("http://127.0.0.1:8000/furniture")
            .then((response) => {
                // console.log(response.data);
                setAllCards(response.data)
            })
            .catch((error) => {
                setAllCards(error)
                console.log(error);
            })
        }, [])
        // console.log(allCards);

    return (
        <AllCardsContext.Provider value={{ allCards, setAllCards }}>
            {children}
        </AllCardsContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAllCards = () => {
    return useContext(AllCardsContext)
}