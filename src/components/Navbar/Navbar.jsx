function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-zinc-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-1 py-5">
        <div className="-m1-8">
          <img
            src="/Horizontal.PNG"
            alt="Tomoni X Logo"
            className="w-80 h-auto object-contain"
          />
        </div>

        <ul className="hidden md:flex gap-10 text-zinc-300 font-medium">
          <li className="hover:text-white transition cursor-pointer">Animes</li>

          <li className="hover:text-white transition cursor-pointer">
            Reviews
          </li>

          <li className="hover:text-white transition cursor-pointer">
            Comunidades
          </li>
        </ul>

        <button className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-xl font-semibold">
          Entrar
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
