export const projectDetails = {
  healthcare: {
    title: "RuFa Cure Healthcare Platform",

    problem: `
Digital healthcare systems often feel mechanical, complex, and fragmented for both patients and healthcare providers.

• Complicated Registrations:
Doctors found it exhausting to fill out endless verification forms in one go.

• Payment Tracking Gaps:
Lack of automated payment status polling led to appointment scheduling mismatches.

• Rigid Interfaces:
Healthcare platforms rarely adapt cleanly to mobile devices, alienating patients trying to book on the go.

• Isolation in Maternal Care:
New mothers lacked a trusted, expert-backed workspace or community tailored to their specific journey phases.
`,

    solution: `
We built RuFa Cure, a sleek, responsive, and secure digital healthcare ecosystem that prioritizes human-centric design and technical accuracy.

1. Smart Multi-Step Forms
Developed a 5-step intuitive setup for doctors with field validations, allowing them to save information progressively without losing data.

2. Dynamic Payments
Integrated dynamic UPI QR generation with automated backend payment polling every 3 seconds for instant appointment confirmation.

3. Maternal Workspace (Momverse)
Built an exclusive platform categorizing motherhood into Preconception, Pregnancy, Postpartum, and Infant Care with doctor tracking utilities and discussion communities.

4. Security Measures
Implemented Google reCAPTCHA v2 along with secure JWT-based authentication and verification architecture.
`,

    challenges: `
Challenge 1: Doctor Specialization Array Crash

The application crashed with:
TypeError: split is not a function

Reason:
Backend returned specialization as an array while frontend expected a string.

Solution:
Implemented strict type checking using Array.isArray() and typeof validations before rendering.

Challenge 2: Cross-Device Responsiveness

The Doctor Dashboard contained sidebars, tables, chats, and multiple layouts that broke on mobile devices.

Solution:
Used Tailwind responsive utilities such as:

• lg:flex-row
• overflow-x-auto
• responsive grid layouts

This transformed complex desktop layouts into smooth mobile experiences.
`,

    future: `
• AI Cough Scanner Integration
Machine Learning based respiratory risk detection through cough audio analysis.

• Automated Prescription PDF Generator
Generate, stamp, and deliver prescription PDFs automatically.

• RuFa Circle Membership
Premium healthcare membership with priority booking and fast consultation queues.
`,

image: "/projects/rufacure.png",

live: "https://www.rufacure.in",

github: "https://github.com/aquibalam3006/rufa_cure",

technologies: [
  "React.js",
  "MongoDB",
  "Express",
  "Node.js",
  "Tailwind CSS",
]
  },

  food: {
    title: "Food Delivery Application",

    problem: `
Modern food delivery systems frequently suffer from poor user experience and state management issues.

• Disjointed Cart Experiences
Users lose their cart contents during refreshes or token issues.

• Complex Backend Integrations
Managing image assets, payments, products, and orders together becomes difficult at scale.

• Lack of Transparency
Customers remain uncertain about order progress after successful payment.
`,

    solution: `
A complete MERN Stack Food Delivery ecosystem was developed.

1. MERN Architecture
Built using React (Vite), Node.js, Express.js, MongoDB, and Mongoose.

2. Dual-Layer State Synchronization
Created a StoreContext architecture combining local storage persistence with backend synchronization.

3. Secure Checkout Flow
Integrated Stripe Checkout Sessions with automated item mapping and order creation.

4. Real-Time Order Tracking
Developed a live status tracking dashboard using backend polling every 3000ms.
`,

    challenges: `
Challenge 1: Local Storage vs Server Cart Conflicts

Problem:
Guest cart and authenticated user cart often became unsynchronized.

Solution:
Created fallback JSON parsing and intelligent merging logic using useEffect.

Challenge 2: Secure User Identity Passing

Problem:
Sensitive operations required strict authentication.

Solution:
Implemented JWT auth middleware to securely decode tokens and attach verified user IDs.

Challenge 3: Asset Management

Problem:
Deleted products left unnecessary images on the server.

Solution:
Used fs.unlink() in Express routes to automatically clean unused assets.
`,

    future: `
• Role-Based Admin Dashboard
Advanced admin routing and permissions.

• Socket.io Real-Time Architecture
Replace polling with true WebSocket-based updates.

• Dynamic Location Tracking
Google Maps integration with distance calculations and navigation support.
`,

image: "/projects/fooddelivery.png",

live: "https://food-delivery-app-murex-one.vercel.app/",

github: "https://github.com/aquibalam3006/food-delivery-app",

technologies: [
  "Reactt.js",
  "MongoDB",
  "Express",
  "Node.js",
  "Tailwind CSS",
]
  },
};