import { useState } from "react";
import animes from "../../data/animes";

function FeaturedAnime() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  const categorias = ["Todos", "Ação", "Aventura", "Fantasia", "Terror"];

  const animesFiltrados =
    categoriaSelecionada === "Todos"
      ? animes
      : animes.filter((anime) => anime.categoria === categoriaSelecionada);

  return (
    <section className="bg-zinc-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-4xl font-black mb-8">
          Animes em
          <span className="text-purple-500"> Destaque</span>
        </h2>

        {/* Botões de gênero */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setCategoriaSelecionada(categoria)}
              className={`
                px-5 py-2 rounded-xl transition
                ${
                  categoriaSelecionada === categoria
                    ? "bg-purple-600"
                    : "bg-zinc-800 hover:bg-zinc-700"
                }
              `}
            >
              {categoria}
            </button>
          ))}
        </div>

        {/* Cards dos animes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {animesFiltrados.map((anime) => (
            <div
              key={anime.nome}
              className="
                bg-zinc-950
                rounded-2xl
                overflow-hidden
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <img
                src={anime.imagem}
                alt={anime.nome}
                className="w-full h-80 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold">{anime.nome}</h3>

                <p className="text-zinc-400 mt-2">{anime.genero}</p>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-yellow-400 font-semibold">
                    ⭐ {anime.nota}
                  </span>

                  <button className="text-purple-400 hover:text-purple-300">
                    Ver mais
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedAnime;
