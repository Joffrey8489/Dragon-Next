export default function About() {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 py-16">
  
        <div className="max-w-4xl mx-auto text-center">
  
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-8 
          transition-all duration-700 hover:tracking-widest">
            Sobre o Universo Dragon Ball
          </h1>
  
          <p className="text-lg text-gray-300 leading-relaxed mb-6">
            Dragon Ball é uma das franquias de anime e mangá mais icônicas do mundo,
            criada por Akira Toriyama. A história acompanha Goku e seus amigos
            enfrentando desafios épicos, superando limites e protegendo o universo.
          </p>
  
          <p className="text-lg text-gray-300 leading-relaxed mb-10">
            Nosso site é dedicado aos verdadeiros fãs. Aqui você encontra animes,
            mangás, filmes e produtos exclusivos inspirados nos guerreiros mais
            poderosos do universo.
          </p>
  
          <div className="flex justify-center gap-6 flex-wrap">
            <div className="bg-orange-500 text-black font-bold px-6 py-3 rounded-xl 
            hover:bg-blue-600 hover:text-white 
            transition-all duration-300 shadow-md hover:shadow-blue-500/50">
              Energia
            </div>
  
            <div className="bg-white text-black font-bold px-6 py-3 rounded-xl 
            hover:bg-orange-500 hover:text-white 
            transition-all duration-300 shadow-md hover:shadow-orange-500/50">
              Superação
            </div>
  
            <div className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl 
            hover:bg-orange-500 
            transition-all duration-300 shadow-md hover:shadow-orange-500/50">
              Poder
            </div>
          </div>
  
        </div>
        <div className=" max-w-4xl mx-auto text-center mt-20 text-center  p-8 
shadow-lg hover:shadow-orange-500/40 transition-all duration-500">

  <h2 className="text-2xl font-bold text-orange-400 mb-4">
    Desenvolvido por Joffrey Seuane
  </h2>

  <p className="text-gray-300 leading-relaxed mb-4">
    Este site foi desenvolvido utilizando Next.js com TypeScript e Tailwind CSS,
    seguindo as melhores práticas de desenvolvimento moderno, componentização,
    organização escalável de código e performance otimizada.
  </p>

  <p className="text-gray-300 text-sm">
    Foco em responsividade, animações suaves e experiência imersiva inspirada
    no universo Dragon Ball.
  </p>

</div>
<div className="min-h-screen bg-black text-white flex flex-col justify-center px-6 py-16">

{/* Font Awesome */}
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
/>

<div className="max-w-6xl mx-auto text-center  px-4">

  <h1 className="text-3xl sm:text-4xl font-extrabold text-orange-500 mb-4 animate-pulse">
    Conecte-se Comigo
  </h1>

  <p className="text-gray-300 mb-12 text-sm sm:text-base">
    Entre em contacto ou acompanhe-me nas redes sociais.
  </p>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

    {/* Email */}
    <a
      href="mailto:jofreylourenco50@gmail.com"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg"
    >
      <i className="fa-solid fa-envelope text-3xl sm:text-4xl text-orange-500 mb-4 
      group-hover:text-blue-500 transition"></i>
      <p className="font-semibold">Email</p>
      <p className="text-sm text-gray-300 mt-2 break-all">
        jofreylourenco50@gmail.com
      </p>
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg"
    >
      <i className="fa-brands fa-linkedin text-3xl sm:text-4xl text-orange-500 mb-4 
      group-hover:text-blue-500 transition"></i>
      <p className="font-semibold">LinkedIn</p>
    </a>

    {/* Facebook */}
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg"
    >
      <i className="fa-brands fa-facebook text-3xl sm:text-4xl text-orange-500 mb-4 
      group-hover:text-blue-500 transition"></i>
      <p className="font-semibold">Facebook</p>
    </a>

    {/* Instagram */}
    <a
      href="#"
      target="_blank"
      rel="noopener noreferrer"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg"
    >
      <i className="fa-brands fa-instagram text-3xl sm:text-4xl text-orange-500 mb-4 
      group-hover:text-blue-500 transition"></i>
      <p className="font-semibold">Instagram</p>
    </a>

    {/* Phone */}
    <a
      href="tel:+258848917703"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg"
    >
      <i className="fa-solid fa-phone text-3xl sm:text-4xl text-orange-500 mb-4 
      group-hover:text-blue-500 transition"></i>
      <p className="font-semibold">Phone Numbers</p>
      <p className="text-sm text-gray-300 mt-2">
        +258 848 917 703 <br />
        +258 833 422 782
      </p>
    </a>

    {/* Mais */}
    <a
      href="#"
      className="group bg-zinc-900 p-6 sm:p-8 rounded-2xl border border-orange-500 
      hover:border-blue-500 hover:scale-105 
      transition-all duration-500 shadow-lg flex flex-col justify-center"
    >
      <p className="font-semibold">E muito</p>
      <p className="text-gray-300">mais...</p>
    </a>

  </div>
</div>

</div>
</div>


    );
  }