import CardsList from './CardsList'
import Navbar from './Navbar'

const Products = () => {
    return (
        <>
            <Navbar />
            <div className="mx-28 mt-40 flex flex-col items-center ">
                <CardsList />
            </div>
        </>
    )
}

export default Products