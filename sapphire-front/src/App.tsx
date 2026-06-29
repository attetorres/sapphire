import sapphireLogo from './assets/images/sapphire-logo.png'

function App() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#0A1929]">
      <div className="text-center">
        <img 
          className="mx-auto h-50 w-50 mb-6" 
          src={sapphireLogo} 
          alt="Sapphire Logo" 
        />
        <h1 className="text-6xl font-bold text-[#3B82F6] tracking-tight">
          Sapphire
        </h1>
        <p className="mt-4 text-lg text-gray-400 font-light">
          Your mind, crystallized
        </p>
      </div>
    </div>
  )
}

export default App