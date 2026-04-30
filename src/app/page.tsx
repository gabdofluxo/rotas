import Image from "next/image";

export default function Home() {
  return (
    
    <div className="flex items-center justify-center py-70">
      <section className="bg-white p-8 rounded-xl shadow max-w-xl w-full">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Startando</h1>
        <p className="text-lg text-black">
          Hoje a aula é aprendendo a usar as rotas com Next.js, Tailwind e TypeScript.
        </p>
      </section>
    </div>
  );
} 