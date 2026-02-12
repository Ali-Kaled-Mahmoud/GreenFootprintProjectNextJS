
const EnvironmentalInformationPage = () => {
  return (
    
        <section className="py-20 animate__animated animate__fadeIn">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-black text-gray-800 mb-4">Tips for a sustainable life 🌱</h2>
                    <p className="text-gray-500">Small changes to your daily habits make a big difference.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition group">
                        <div className="text-4xl mb-6">⚡</div>
                        <h3 className="text-2xl font-bold mb-4">Saving electricity</h3>
                        <p className="text-gray-600 leading-relaxed">Use LED lights, turn off lights when going out, and reduce the use of air conditioners through good thermal insulation.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition group">
                        <div className="text-4xl mb-6">🚲</div>
                        <h3 className="text-2xl font-bold mb-4">Smart mobility</h3>
                        <p className="text-gray-600 leading-relaxed">Walk short distances, use a bicycle, or share transportation with your colleagues to reduce exhaust emissions.</p>
                    </div>
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition group">
                        <div className="text-4xl mb-6">♻️</div>
                        <h3 className="text-2xl font-bold mb-4">Reduce waste</h3>
                        <p className="text-gray-600 leading-relaxed">Reduce your use of plastic, rely on cloth bags, and recycle paper and glass in your home.</p>
                    </div>
                </div>
            </div>
        </section>

  )
}

export default EnvironmentalInformationPage