import { motion as m } from "framer-motion";


export function TermsAndConditionsPage() {
return (
<m.div
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
className="max-w-4xl mx-auto p-4 md:p-6 space-y-6"
>
<h1 className="text-3xl font-bold">Terms & Conditions</h1>
<p>Last updated: 2025</p>


<section className="space-y-4">
<h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
<p>By using the GymFlow system, you agree to these terms.</p>
</section>


<section>
<h2 className="text-xl font-semibold">2. User Responsibilities</h2>
<ul className="list-disc ml-6 space-y-1">
<li>Provide correct information</li>
<li>Do not misuse the platform</li>
<li>Respect privacy of other users</li>
</ul>
</section>


<section>
<h2 className="text-xl font-semibold">3. Membership & Payments</h2>
<p>All payments must follow gym policies. Refunds depend on gym rules.</p>
</section>


<section>
<h2 className="text-xl font-semibold">4. Data Usage</h2>
<p>Your data is used only for managing membership, attendance, and operations.</p>
</section>


<section>
<h2 className="text-xl font-semibold">5. Restrictions</h2>
<ul className="list-disc ml-6 space-y-1">
<li>No copying or reverse engineering</li>
<li>No sharing login credentials</li>
<li>No uploading harmful content</li>
</ul>
</section>


<section>
<h2 className="text-xl font-semibold">6. Termination</h2>
<p>Your access may be removed if policies are violated.</p>
</section>


<section>
<h2 className="text-xl font-semibold">7. Contact</h2>
<p>Email: support@gymflow.com | Phone: +91 98765 43210</p>
</section>
</m.div>
);
}