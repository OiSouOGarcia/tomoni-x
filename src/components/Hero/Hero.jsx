function Hero() {
  return (
    <section className="min-h-screen bg-zinc-950 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8 pt-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Texto */}
        <div>
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Descubra seu
            <br />
            próximo
            <span className="text-purple-500"> anime favorito</span>
          </h1>

          <p className="text-zinc-400 text-lg md:text-xl mt-8 max-w-xl">
            A comunidade global para fãs de anime. Descubra novos títulos,
            escreva reviews, participe de comunidades e compartilhe sua paixão.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-5">
            <button className="bg-purple-600 px-8 py-4 rounded-xl hover:bg-purple-700 transition font-semibold">
              Explorar Agora
            </button>

            <button className="border border-zinc-700 px-8 py-4 rounded-xl hover:bg-zinc-900 transition">
              Criar Conta
            </button>
          </div>
        </div>

        {/* Logo / Imagem */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-600 blur-3xl opacity-30 rounded-full"></div>

            <img
              src="/Tomoni.PNG"
              alt="Tomoni X"
              className="relative w-72 md:w-[420px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
