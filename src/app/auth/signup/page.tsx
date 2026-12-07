
import SignUpVisual from "@/component/Auth/SignUp/SignUPVisual";
import SignUpForm from "@/component/Auth/SignUp/SignUpForm";

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-[#F7F4ED] p-4 mb-20 md:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-48px)] max-w-[1500px] grid-cols-1 items-center gap-8 lg:grid-cols-2">

        {/* Left Side - Form */}
        <div className="order-2 flex items-center justify-center lg:order-1">
          <SignUpForm />
        </div>

        {/* Right Side - Visual */}
        <div className="order-1 lg:order-2">
          <SignUpVisual />
        </div>

      </div>
    </main>
  );
}
