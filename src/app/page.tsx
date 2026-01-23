import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />

      <main className="container mx-auto p-10">
        <h3 className="text-3xl font-bold text-center mb-8">
          Why Choose SAME College?
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 shadow rounded text-center">
            <h4 className="font-bold text-xl mb-2">Expert Faculty</h4>
            <p>Highly qualified and experienced teachers.</p>
          </div>
          <div className="p-6 shadow rounded text-center">
            <h4 className="font-bold text-xl mb-2">Modern Campus</h4>
            <p>State-of-the-art labs and facilities.</p>
          </div>
          <div className="p-6 shadow rounded text-center">
            <h4 className="font-bold text-xl mb-2">Career Support</h4>
            <p>Internships, placements, and guidance.</p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}