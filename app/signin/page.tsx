import SigninForm from "./signinForm"
const SiginPage = () => {

    return (
        <div className="py-20 flex justify-center animate__animated animate__fadeIn">
            <div className="glass-card w-full max-w-md p-10 rounded-[2.5rem] shadow-2xl">
                <h2 className="text-3xl font-black text-center mb-8">New account 🌱</h2>
                <SigninForm />
            </div>
        </div>
    )
}

export default SiginPage