import CardsList from './CardsList'
import HeroSection from './HeroSection'

const Home = () => {
    return (
        <>
            <HeroSection />
            <div className="mx-8 lg:mx-28 mt-24 flex flex-col items-center ">
                <CardsList />
            </div >
        </>
    )
}

export default Home