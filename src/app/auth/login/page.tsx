import LoginForm from "@/component/Auth/Login/LoginForm";
import SignUPVisual from "@/component/Auth/SignUp/SignUPVisual";

export default function LoginPage() {
  return (
   <main className="min-h-screen bg-[#F7F4ED] p-4 mb-20 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-[1500px] grid-cols-1 items-center gap-8 lg:grid-cols-2">

      {/* Left Side */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">
          <LoginForm />
        </div>

      </section>


{/*Right Side */}
      <SignUPVisual/>
      </div>

    </main>
  );
}