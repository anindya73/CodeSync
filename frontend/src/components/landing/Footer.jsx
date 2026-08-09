export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400">© 2026 CodeSync. All rights reserved.</p>

        <div className="flex gap-6 text-slate-400">
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </footer>
  );
}
