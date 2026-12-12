import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] px-4 py-16 text-[#292524]">
      <div className="max-w-md w-full text-center space-y-5 bg-white p-8 rounded-2xl border border-[#EBE4D8] shadow-sm">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#991B1B]/10 text-[#991B1B] flex items-center justify-center font-serif text-3xl font-bold">
          अं
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
          पृष्ठ सापडले नाही (404)
        </h1>
        <p className="text-sm text-[#57534E]">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-2.5 bg-[#991B1B] text-white text-xs font-bold rounded-lg hover:bg-[#7F1D1D] transition-colors"
        >
          मुख्य पृष्ठावर जा (Back to Home)
        </Link>
      </div>
    </div>
  );
}
