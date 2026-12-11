
import { Link, useParams } from 'react-router-dom'

const itens = [
  {
    id: 1,
    nome: 'Câmera Fotográfica',
    descricao: 'Registre momentos especiais com qualidade e criatividade.',
    categoria: 'Tecnologia',
    informacao: 'Ideal para fotografias e registros de momentos importantes.',
  },
  {
    id: 2,
    nome: 'Fone Bluetooth',
    descricao: 'Ouça suas músicas favoritas com praticidade.',
    categoria: 'Acessórios',
    informacao: 'Um acessório sem fio para aproveitar músicas e chamadas.',
  },
  {
    id: 3,
    nome: 'Relógio Digital',
    descricao: 'Praticidade para organizar seu dia.',
    categoria: 'Tecnologia',
    informacao: 'Permite acompanhar as horas e manter sua rotina organizada.',
  },
]

function Detalhes() {
  const { id } = useParams()

  const item = itens.find((item) => item.id === Number(id))

  if (!item) {
    return (
      <section className="py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Item não encontrado
        </h1>

        <Link to="/itens" className="text-purple-700 underline mt-4 inline-block">
          Voltar para a listagem
        </Link>
      </section>
    )
  }

  return (
    <section className="max-w-3xl mx-auto py-12">

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">

        <span className="text-purple-600 font-semibold text-sm">
          {item.categoria}
        </span>

        <h1 className="text-3xl font-bold text-gray-800 mt-3">
          {item.nome}
        </h1>

        <p className="text-gray-500 mt-4 text-lg">
          {item.descricao}
        </p>

        <div className="mt-8 bg-purple-50 rounded-xl p-5">
          <h2 className="font-bold text-gray-800 mb-2">
            Sobre este item
          </h2>

          <p className="text-gray-600">
            {item.informacao}
          </p>
        </div>

        <p className="text-sm text-gray-400 mt-6">
          ID do item: {id}
        </p>

        <Link
          to="/itens"
          className="inline-block mt-6 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition-colors"
        >
          Voltar para listagem
        </Link>

      </div>
    </section>
  )
}

export default Detalhes
