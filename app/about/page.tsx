"use client"

const AboutPage = () => {
  return (
    <div>
      <section className="py-20 bg-white animate__animated animate__fadeIn">
            <div className="container mx-auto px-6 text-center max-w-4xl">
                <h2 className="text-4xl font-black mb-8 text-gray-800">Our vision for the future 💚</h2>
                <div className="grid md:grid-cols-2 gap-8 text-left">
                    <div className="p-10 bg-green-50 rounded-[2.5rem] border border-green-100">
                        <h3 className="text-2xl font-bold text-green-800 mb-4 italic underline">Our goals</h3>
                        <p className="text-gray-700 leading-loose">We strive to simplify environmental science and make it accessible to everyone, as we believe that accurate numbers are the first step towards positive change.</p>
                    </div>
                    <div className="p-10 bg-emerald-50 rounded-[2.5rem] border border-emerald-100">
                        <h3 className="text-2xl font-bold text-emerald-800 mb-4 italic underline">Why us?</h3>
                        <p className="text-gray-700 leading-loose">Our website provides assistance in understanding and tracking one's personal carbon footprint, with the aim of changing personal lifestyles and contributing to making everyone's life better.</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
  )
}

export default AboutPage