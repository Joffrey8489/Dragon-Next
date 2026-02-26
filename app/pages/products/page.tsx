export default function Products() {
    const products = [
      { name: "Animes", desc: "Todas as sagas completas em alta qualidade." },
      { name: "Mangás", desc: "Volumes clássicos e edições especiais." },
      { name: "Filmes", desc: "Broly, Super Hero e muito mais." },
      { name: "Camisetas", desc: "Estampas exclusivas dos guerreiros Z." },
      { name: "Chapéus", desc: "Modelos inspirados nos símbolos das escolas." },
      { name: "Colecionáveis", desc: "Action figures e itens raros." },
    ];
  
    return (
      <div className="min-h-screen bg-black text-white px-6 py-16">
        
        <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500 text-center mb-12 
        animate-pulse">
          Produtos Dragon Ball
        </h1>
  
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-orange-500 rounded-2xl p-6 
              hover:scale-105 hover:border-blue-500 
              transition-all duration-500 ease-in-out 
              shadow-lg hover:shadow-orange-500/40"
            >
              <h2 className="text-2xl font-bold text-orange-400 mb-3">
                {item.name}
              </h2>
              <p className="text-gray-300 mb-4">{item.desc}</p>
  
              <button className="bg-orange-500 hover:bg-blue-600 
              transition-colors duration-300 
              text-black font-semibold px-4 py-2 rounded-lg">
                Ver mais
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }