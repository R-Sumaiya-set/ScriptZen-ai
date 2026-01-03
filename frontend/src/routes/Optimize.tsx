import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'

function App() {
  const [text, setText] = useState('')
  const [locale, setLocale] = useState('en')
  const [result, setResult] = useState<{ original: string; optimized: string } | null>(null)

  const optimizeMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.post('http://localhost:3000/optimize', {
        text,
        locale,
      })
      return response.data
    },
    onSuccess: (data) => {
      setResult({
        original: text,
        optimized: data.optimized || '(No optimized text returned)',
      })
    },
    onError: (error) => {
      console.error('Optimization error:', error)
      setResult(null)
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center p-4">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-10 px-8 text-center">
          <h1 className="text-5xl font-bold mb-2">ScriptZen AI</h1>
          <p className="text-xl opacity-90">
            AI-Powered Content Optimizer • SEO, Engagement & Sri Lankan Localization
          </p>
        </div>
      
    

        {/* Main Form */}
        <div className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Your Original Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your business report, marketing copy, or blog post here..."
                className="w-full h-64 p-6 text-lg border-2 border-gray-300 rounded-2xl focus:border-green-500 focus:outline-none resize-none"
              />
            </div>

            <div className="flex flex-col justify-end">
              <label className="block text-lg font-medium text-gray-700 mb-3">
                Locale/ Market Focus
              </label>
              <select
                value={locale}
                onChange={(e) => setLocale(e.target.value)}
                className="w-full p-4 text-lg border-2 border-gray-300 rounded-2xl focus:border-green-500 mb-6"
              >
                <option value="en">English (Global)</option>
                <option value="si">Sri Lankan Context</option>
              </select>

              <button
                onClick={() => optimizeMutation.mutate()}
                disabled={optimizeMutation.isPending || !text.trim()}
                className="w-full py-5 px-8 bg-green-600 text-white text-xl font-semibold rounded-2xl hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition shadow-lg"
              >
                {optimizeMutation.isPending ? 'Optimizing...' : 'Zen Optimize ✨'}
              </button>
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-700 mb-4">Original Text</h3>
                <div className="p-6 bg-gray-50 rounded-2xl border">
                  <p className="text-lg whitespace-pre-wrap">{result.original}</p>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-green-800 mb-4">Zen Optimized Version</h3>
                <div className="relative p-6 bg-green-50 rounded-2xl border-2 border-green-200">
                  <p className="text-lg whitespace-pre-wrap">{result.optimized}</p>
               
              {/* Copy Button - Bottom Right with Neon Glow */}
            <button
               onClick={() => {
                 navigator.clipboard.writeText(result.optimized)
                alert('Copied to clipboard! 📋')
               }}
              className="absolute bottom-5 right-5 p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg transition-all duration-300 
                 hover:shadow-green-400/60 hover:scale-110 
                 border-2 border-green-300 
                 animate-pulse-subtle z-10"
              title="Copy to clipboard"
    >         

           <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 01 2-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
           </svg>
            </button>
            </div>
                
               

             {/*<button className="mt-6 w-full py-3 bg-green-900 text-white font-medium rounded-xl hover:bg-green-800 transition">
                Schedule Post (Demo)
                </button>*/}

              </div>
            </div>
          )}

          {optimizeMutation.isError && (
            <div className="text-center mt-8 p-6 bg-red-50 rounded-2xl border border-red-200">
              <p className="text-red-700 text-lg">
                Connection Error: Make sure your backend is running on http://localhost:3000
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App