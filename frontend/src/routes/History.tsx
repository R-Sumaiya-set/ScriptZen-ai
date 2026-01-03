import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

function History() {
  const { data: history = [], isLoading } = useQuery({
    queryKey: ['history'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:3000/contents')
      return res.data
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-green-800 mb-8">Optimization History</h1>
        
        {isLoading ? (
          <p className="text-center text-gray-600">Loading history...</p>
        ) : history.length === 0 ? (
          <p className="text-center text-gray-600">No optimizations yet. Go optimize some text!</p>
        ) : (
          <div className="grid gap-6">
            {history.reverse().map((item: any) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm text-gray-500">
                    {new Date(item.created_at || Date.now()).toLocaleString()}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                    {item.locale === 'si' ? 'Sinhala Context' : 'English'}
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="font-medium text-gray-700 mb-2">Original:</p>
                    <p className="text-gray-600">{item.original_text}</p>
                  </div>
                  <div>
                    <p className="font-medium text-green-800 mb-2">Optimized:</p>
                    <p className="text-gray-800">{item.optimized_text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default History