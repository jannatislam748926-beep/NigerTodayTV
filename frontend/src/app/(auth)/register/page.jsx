// src/app/(auth)/register/page.jsx
'use client';

import LoginBrand from "@/components/auth/LoginBrand";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="flex w-full min-h-screen items-center justify-center bg-white m-0 p-0 overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full h-screen">
        {/* Bam pasher brand panel */}
        <LoginBrand />

        {/* Dan pasher register form panel */}
        <div className="w-full lg:w-[720px] h-[900px] flex flex-col justify-center items-center bg-white px-6 lg:px-20 py-10 overflow-y-auto">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Create an account</h2>
              <p className="text-sm text-gray-600 font-medium">Get started with managing your customers</p>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4">
              <Input 
                label="Full Name" 
                type="text" 
                placeholder="John Doe" 
              />

              <Input 
                label="Email or username" 
                type="email" 
                placeholder="owner@email.com" 
              />

              <Input 
                label="Password" 
                type="password" 
                placeholder="Create a strong password" 
              />

              <div className="flex items-center gap-2 my-2">
                <input type="checkbox" id="terms" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" />
                <label htmlFor="terms" className="text-xs text-gray-700 font-medium">
                  I agree to the <a href="#" className="text-indigo-600 hover:underline">Terms and Conditions</a>
                </label>
              </div>

              <Button type="submit">
                Sign up
              </Button>

              <div className="text-center mt-4">
                <p className="text-xs text-gray-600">
                  Already have an account?{" "}
                  <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}