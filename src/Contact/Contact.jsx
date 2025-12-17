import toast, { Toaster } from "react-hot-toast";


function Contact() {

  return (
    <>
     
     
<section class="bg-gray-100">
  <div class="max-w-6xl mx-auto px-6">
    <div class="text-center mb-12">
      <h2 class="text-3xl font-bold text-gray-800">Contact Us</h2>
      <p class="text-gray-600 mt-2">Feel free to reach out. We would love to hear from you.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
  
      <div class="bg-white rounded-2xl shadow p-8">
        <h3 class="text-xl font-semibold mb-4">Get in Touch</h3>
        <p class="text-gray-600 mb-4">You can contact us using the information below.</p>
        <ul class="space-y-4 text-gray-700">
          <li><span class="font-medium">📍 Address:</span> Dhaka, Bangladesh</li>
          <li><span class="font-medium">📧 Email:</span> example@email.com</li>
          <li><span class="font-medium">📞 Phone:</span> +880 1234-567890</li>
        </ul>
      </div>

    
      <div class="bg-white rounded-2xl shadow p-4">
        <div class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" placeholder="Your Name" class="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" placeholder="Your Email" class="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700">Message</label>
            <textarea rows="4" placeholder="Your Message" class="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>

          <button onClick={()=>{sendMassage()}} type="submit" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Send Message
          </button>
        </div>
      </div>
    </div>
  </div>
</section>
<Toaster />
    </>
  );
}

export default Contact;
