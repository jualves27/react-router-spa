
import { Link } from 'react-router-dom'

const itens = [
  {
    id: 1,
    nome: 'Câmera Fotográfica',
    descricao: 'Registre momentos especiais.',
    categoria: 'Tecnologia',
  },
  {
    id: 2,
    nome: 'Fone Bluetooth',
    descricao: 'Ouça suas músicas favoritas.',
    categoria: 'Acessórios',
  },
  {
    id: 3,
    nome: 'Relógio Digital',
    descricao: 'Praticidade para o seu dia.',
    categoria: 'Tecnologia',
  },
]

function Listagem() {
  return (
    <section className="py-10">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Nossa listagem
        </h1>

        <p className="text-gray-500 mt-2">
          Confira os itens disponíveis no Explore.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {itens.map((item) => (
          <article
            key={item.id}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <span className="text-sm text-purple-600 font-semibold">
              {item.categoria}
            </span>

            <h2 className="text-xl font-bold text-gray-800 mt-3">
              {item.nome}
            </h2>

            <p className="text-gray-500 mt-2">
              {item.descricao}
            </p>

            <Link
              to={`/item/${item.id}`}
              className="inline-block mt-5 text-purple-700 font-semibold hover:text-purple-900"
            >
              Ver detalhes →
            </Link>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Listagem
