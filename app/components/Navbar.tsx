export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">My Store</h1>
                <div>
                    <a href="/cart" className="text-white hover:text-gray-300">Cart</a>
                </div>
            </div>
        </nav>
    );
}