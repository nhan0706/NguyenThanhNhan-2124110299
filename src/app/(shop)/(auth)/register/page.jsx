import RegisterForm from "@/components/shop/auth/registerForm";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-warm)] bg-pattern flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-rose-200/50">
            <span className="text-white text-2xl">🌸</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>Tạo tài khoản mới</h1>
          <p className="text-sm text-gray-400 mt-1">Tham gia cộng đồng yêu hoa</p>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}