import Link from "next/link";

export default function Navigation() {
  return (
    <nav>
      <ul className="flex gap-6 text-white font-medium">
        <li><Link href="/" className="hover:text-yellow-400">Home</Link></li>
        <li><Link href="/about" className="hover:text-yellow-400">About</Link></li>
        <li><Link href="/contact" className="hover:text-yellow-400">Contact</Link></li>
      </ul>
    </nav>
  );
}