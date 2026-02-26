/* eslint-disable @typescript-eslint/no-explicit-any */
export async function getCharacters() {
  const res = await fetch(
    "https://dragonball-api.com/api/characters?limit=27",
    { cache: "force-cache" }
  );

  const data = await res.json();
  return data.items 
}

export default async function Home() {
  const sayans = await getCharacters();

  return (
    <>
<div className="text-white mx-10 px-4">
  <div className="grid 
                  grid-cols-1 
                  sm:grid-cols-2 
                  lg:grid-cols-3 
                  gap-6">

    {sayans.map((sayan: any) => (
  
      <div
        key={sayan.id}
        className="group mx-auto w-full max-w-sm 
                   h-auto
                   text-center rounded-2xl border-black 
                   hover:border-blue-500 hover:scale-105 
                   transition-all duration-500 shadow-lg"
      >

        <img
          className="w-full h-120 object-contain mx-auto"
          src={sayan.image}
          alt={sayan.name}
        />

        <div className="rounded-2xl border border-orange-500/10 bg-zinc-900/30 p-4">
          <h2 className="text-2xl">{sayan.name}</h2>
          <p className="text-orange-500 text-xl">
            {sayan.race} - {sayan.gender}
          </p>
          <p className="text-orange-300 text-3xl">
            Total KI : {sayan.ki}
          </p>
        </div>

      </div>

    ))}
  </div>
</div>
    </>
  );
}