import axios from "axios";


const Data = () => {

    // axios.get("https://66f8d38d2a683ce973103919.mockapi.io/furniture")
    axios.get("http://127.0.0.1:8000/furniture")
        .then((response) => {
            console.log(response);
        })
        .catch((error) => {
            console.log(error);
            
        })

    return (
        <>
        </>
    )
}

export default Data