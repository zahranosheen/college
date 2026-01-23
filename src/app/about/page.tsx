import Header from "@/components/header";
import Footer from "@/components/footer";

export default function About() {
  return (
    <>
      <Header />
      <main className="container mx-auto p-10">
        <h2 className="text-3xl font-bold mb-4">About SAME College</h2>
        <p>
          SAME College is committed to excellence in education, research, and innovation.
        </p>
      </main>
      <Footer />
    </>
  );
}