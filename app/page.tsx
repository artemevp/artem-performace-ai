import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
      <div className="text-center max-w-4xl">
        <p className="uppercase tracking-[0.4em] text-gray-500 mb-4">
          ARTEM
        </p>

        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          Performance AI
        </h1>

        <p className="text-xl text-gray-400 mb-10">
          Train With Purpose.
          <br />
          Personalized AI coaching built for martial artists,
          athletes, and self-mastery.
        </p>

      <Link
        href="/assessment"
        className="bg-white text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition inline-block"
      >
        Start Assessment
      </Link>
      </div>
    </main>
  );
}