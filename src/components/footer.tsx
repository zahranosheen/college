export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="text-center">
        © {new Date().getFullYear()} SAME College. All Rights Reserved.
      </div>
    </footer>
  );
}