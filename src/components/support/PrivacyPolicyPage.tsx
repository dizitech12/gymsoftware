import { motion } from "framer-motion";


export default function PrivacyPolicyPage() {
return (
<motion.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="max-w-4xl mx-auto p-4 md:p-6 space-y-6"
>
<h1 className="text-3xl font-bold">Privacy Policy</h1>
<p>Last updated: 2025</p>


<section className="space-y-4">
<h2 className="text-xl font-semibold">1. Information We Collect</h2>
<ul className="list-disc ml-6 space-y-1">
<li>Personal details (name, phone, email, etc.)</li>
<li>Membership plan and status</li>
<li>Payments and attendance data</li>
<li>Device and login information</li>
</ul>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">2. How We Use Your Information</h2>
<ul className="list-disc ml-6 space-y-1">
<li>Manage memberships and attendance</li>
<li>Process payments</li>
<li>Send notifications and updates</li>
<li>Improve system efficiency</li>
</ul>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">3. Data Protection</h2>
<p>We use encryption, secure servers, and restricted access to protect your data.</p>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">4. Sharing Information</h2>
<p>Your information is not sold. It is shared only with trusted service providers or when required by law.</p>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">5. Your Rights</h2>
<ul className="list-disc ml-6 space-y-1">
<li>Access or update your data</li>
<li>Request deletion</li>
<li>Limit usage of your data</li>
</ul>
</section>


<section className="space-y-4">
<h2 className="text-xl font-semibold">6. Contact</h2>
<p>Email: support@gymflow.com | Phone: +91 98765 43210</p>
</section>
</motion.div>
);
}