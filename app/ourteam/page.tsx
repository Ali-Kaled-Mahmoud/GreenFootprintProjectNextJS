
const OurTeamPage = () => {
  return (
    <div>
      <section className="py-20 bg-white animate__animated animate__fadeIn">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-4xl font-black mb-16">We are behind the scenes 👷</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                   
                    <div className="group">
                        <img src="https://www.svuonline.org/sites/default/files/styles/thumbnail/public/profiles/tutors/Mohammed%20Hussein%20Alchaita.png?itok=FqtK2lze" className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-green-200 group-hover:border-green-500 transition shadow-lg" alt="Team"/>
                        <h4 className="text-xl font-bold">Dr. Muhammad Al-Shayta</h4>
                        <p className="text-green-600">Project manager</p>
                    </div>
                    <div className="group">
                        <img src="https://image.idntimes.com/post/20251020/upload_764944ed3be9ac975e75ecd2178932c8_0d0ea710-f591-44d0-83ad-50ffc3da6a90.png?tr=w-1200,f-webp,q-75&width=1200&format=webp&quality=75" className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-green-200 group-hover:border-green-500 transition shadow-lg" alt="Team"/>
                        <h4 className="text-xl font-bold">Dev. Simla Almasri</h4>
                        <p className="text-green-600">UI/UX developer</p>
                    </div>
                    <div className="group">
                      
                        <img src="https://i.pravatar.cc/150?u=a" className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-green-200 group-hover:border-green-500 transition shadow-lg" alt="Team"/>
                        <h4 className="text-xl font-bold">Dev. Ali Mahmoud</h4>
                        <p className="text-green-600">Software developer</p>
                    </div>
                </div>
            </div>
        </section>

    </div>
  )
}

export default OurTeamPage