
import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="min-h-[75vh] flex flex-col justify-center items-center text-center gap-6">

      <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
        BEM-VINDO AO EXPLORE
      </span>

      <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
        Descubra coisas novas.
      </h1>

      <p className="text-gray-500 max-w-xl text-lg">
        Explore nosso catálogo, conheça diferentes itens
        e descubra informações interessantes.
      </p>

      <Link
        to="/itens"
        className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-purple-700 transition-colors"
      >
        Explorar itens
      </Link>

    </section>
  )
}

export default Home
