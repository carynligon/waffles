import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 sm:text-6xl">
          🧇 Welcome to Waffles
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          Your personal breakfast places tracker. Discover, save, and review amazing breakfast spots. 
          Never forget that perfect pancake place again!
        </p>
        
        <div className="mt-10 flex gap-4 justify-center flex-col sm:flex-row">
          <Link
            href="/places"
            className="rounded-lg bg-amber-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-amber-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            View My Places
          </Link>
          <Link
            href="/add"
            className="rounded-lg bg-white px-6 py-3 text-base font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          >
            Add New Place
          </Link>
          <Link
            href="/random"
            className="rounded-lg bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-green-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
          >
            🎲 Random Pick
          </Link>
        </div>
      </div>
      
      <div className="mt-16 grid gap-8 sm:grid-cols-3">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-2xl flex items-center justify-center rounded-full bg-amber-100">
            📍
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Track Places</h3>
          <p className="mt-2 text-gray-600">
            Save breakfast spots you want to visit and keep track of where you&apos;ve been.
          </p>
        </div>
        
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-2xl flex items-center justify-center rounded-full bg-amber-100">
            ⭐
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Review & Rate</h3>
          <p className="mt-2 text-gray-600">
            Leave notes and ratings for places you&apos;ve visited to remember what you loved.
          </p>
        </div>
        
        <div className="text-center">
          <div className="mx-auto h-12 w-12 text-2xl flex items-center justify-center rounded-full bg-amber-100">
            🔍
          </div>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">Search & Discover</h3>
          <p className="mt-2 text-gray-600">
            Find the perfect spot with our search feature or let us pick randomly for you.
          </p>
        </div>
      </div>
    </div>
  );
}
