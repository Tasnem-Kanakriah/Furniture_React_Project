import Navbar from "./Navbar";

const HeroSection = () => {
    return (
        <header className="h-screen bg-cover w-screen bg-center bg-[url(https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)] ">
            <div className="bg-amber-950/40 flex justify-center items-center w-screen h-screen">
                <Navbar />
                <h1 className="text-[#2d190e] sm:text-wrap text-center text-8xl lg:text-9xl font-alex">Modern Furniture</h1>
            </div>
        </header>
    );
};

export default HeroSection;
