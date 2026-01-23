import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Contact() {
  return (
    <>
      <Header />

      <main className="container mx-auto px-6 py-12">
        
        {/* Page Title */}
        <h2 className="text-4xl font-bold text-center mb-4">
          Contact SAME College
        </h2>
        <p className="text-center text-gray-600 mb-12">
          We are here to help you. Feel free to contact us anytime.
        </p>

        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 shadow rounded text-center">
            <h3 className="font-bold text-xl mb-2">📍 Address</h3>
            <p>SAME College, Main University Road, Karachi</p>
          </div>

          <div className="p-6 shadow rounded text-center">
            <h3 className="font-bold text-xl mb-2">📞 Phone</h3>
            <p>+92 300 1234567</p>
            <p>+92 21 9876543</p>
          </div>

          <div className="p-6 shadow rounded text-center">
            <h3 className="font-bold text-xl mb-2">✉️ Email</h3>
            <p>info@samecollege.edu</p>
            <p>admissions@samecollege.edu</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          
          <div>
            <h3 className="text-2xl font-bold mb-4">Send Us a Message</h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-3 rounded"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border p-3 rounded"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border p-3 rounded"
              />

              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full border p-3 rounded"
              ></textarea>

              <button className="bg-yellow-400 px-6 py-3 rounded font-semibold hover:bg-yellow-300">
                Send Message
              </button>
            </form>
          </div>

          {/* Department Contacts */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Department Contacts</h3>

            <ul className="space-y-3">
              <li className="border p-4 rounded">
                <strong>Admissions Office</strong><br />
                admissions@samecollege.edu
              </li>

              <li className="border p-4 rounded">
                <strong>Examinations</strong><br />
                exams@samecollege.edu
              </li>

              <li className="border p-4 rounded">
                <strong>Student Affairs</strong><br />
                students@samecollege.edu
              </li>

              <li className="border p-4 rounded">
                <strong>Accounts Office</strong><br />
                accounts@samecollege.edu
              </li>
            </ul>
          </div>

        </div>

        {/* Google Map Section */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold mb-4 text-center">
            Find Us on Map
          </h3>

          <div className="w-full h-[350px] bg-gray-200 flex items-center justify-center rounded">
            <p className="text-gray-600">
              Google Map will be embedded here
            </p>
          </div>
        </div>

      </main>

      <Footer />
    </>
  );
}