import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { AuthModal } from "../AuthModal";

function Navbar() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <>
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
            <li className="hover:text-white transition cursor-pointer">
              Animes
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Reviews
            </li>
            <li className="hover:text-white transition cursor-pointer">
              Comunidades
            </li>
          </ul>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-zinc-300">
                Olá,{" "}
                <strong className="text-purple-400">
                  {user.user_metadata?.username || user.email}
                </strong>
              </span>
              <button
                onClick={handleLogout}
                className="bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition px-4 py-2 rounded-xl text-sm font-semibold"
              >
                Sair
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white transition px-5 py-2 rounded-xl font-semibold"
            >
              Entrar
            </button>
          )}
        </div>
      </nav>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}

export default Navbar;
