import { useState } from "react";
import { motion } from "framer-motion";


export function ContactUsPage() {
const [submitted, setSubmitted] = useState(false);


function handleSubmit(e) {
e.preventDefault();
setSubmitted(true);
setTimeout(() => setSubmitted(false), 3000);
}


return (
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="max-w-4xl mx-auto p-4 md:p-6 space-y-6"
>
<h1 className="text-3xl font-bold">Contact Us</h1>
<p>If you need support or have questions, reach us using the details below.</p>


{submitted && (
<div className="p-4 bg-green-100 text-green-700 rounded-lg">
Message sent successfully!
</div>
)}


<section className="space-y-2">
<h2 className="text-xl font-semibold">Phone</h2>
<p>+91 98765 43210</p>
</section>


<section className="space-y-2">
<h2 className="text-xl font-semibold">Email</h2>
<p>support@gymflow.com</p>
</section>


<section className="space-y-2">
<h2 className="text-xl font-semibold">Address</h2>
<p>GymFlow Technologies, Tech Park, Bangalore, Karnataka, India</p>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">Send a Message</h2>
<form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
<input className="w-full p-3 border rounded-lg" placeholder="Your Name" />
<input className="w-full p-3 border rounded-lg" placeholder="Email" />
<input className="w-full p-3 border rounded-lg" placeholder="Phone" />
<textarea className="w-full p-3 border rounded-lg" placeholder="Your Message" rows={4}></textarea>
<button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg">Send Message</button>
</form>
</section>
</motion.div>
);
}