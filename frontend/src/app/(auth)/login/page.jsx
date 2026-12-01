// src/app/(auth)/login/page.jsx
import LoginBrand from "@/components/auth/LoginBrand";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex w-full min-h-screen items-center justify-center bg-white m-0 p-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full min-h-screen">
        <LoginBrand />
        <LoginForm />
      </div>
    </main>
  );
}