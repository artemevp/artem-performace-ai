export default function AssessmentPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <p className="uppercase tracking-[0.3em] text-gray-500 mb-4">
          ARTEM PERFORMANCE AI
        </p>

        <h1 className="text-5xl font-bold mb-4">
          Performance Assessment
        </h1>

        <p className="text-gray-400 mb-10">
          Answer a few questions and receive a personalized
          performance blueprint.
        </p>

        <form className="space-y-8">

          <div>
            <label className="block mb-2">
              Martial Art
            </label>

            <select className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700">
              <option>Choy Li Fut</option>
              <option>Muay Thai</option>
              <option>Brazilian Jiu-Jitsu</option>
              <option>Boxing</option>
              <option>MMA</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Primary Goal
            </label>

            <select className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700">
              <option>Lose Fat</option>
              <option>Gain Muscle</option>
              <option>Improve Conditioning</option>
              <option>Competition Prep</option>
              <option>Longevity</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Training Days Per Week
            </label>

            <select className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700">
              <option>2 Days</option>
              <option>3 Days</option>
              <option>4 Days</option>
              <option>5+ Days</option>
            </select>
          </div>

          <div>
            <label className="block mb-2">
              Recovery Quality
            </label>

            <select className="w-full p-4 rounded-lg bg-zinc-900 border border-zinc-700">
              <option>Poor</option>
              <option>Average</option>
              <option>Excellent</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-white text-black px-8 py-4 rounded-xl font-semibold"
          >
            Generate My Plan
          </button>

        </form>
      </div>
    </main>
  );
}