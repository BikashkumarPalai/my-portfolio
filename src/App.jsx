import { motion } from "framer-motion"

export default function App() {
  return (
    <div
      className="min-h-screen text-white"
      style={{
        backgroundImage: "url('/bg-gradient.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* HERO */}
      <section className="min-h-screen flex items-center px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Bikash Kumar Palai <br />
            <span className="text-violet-400">Full Stack Developer</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-xl text-slate-300 text-lg"
          >
            I build and actively enhance real-time, scalable web applications using React,
            Node.js, Firebase, and Socket.IO, with a strong focus on clean architecture
            and real-world system design.

          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-4 text-slate-400"
          >
            📍 Bhubaneswar, Odisha, India
          </motion.p>

          {/* LINKS */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <a
              href="https://wetalk-fronted-react.vercel.app/"
              target="_blank"
              className="underline text-violet-400"
            >
              Live Project
            </a>
            <a
              href="https://github.com/BikashkumarPalai"
              target="_blank"
              className="underline"
            >
              GitHub
            </a>
            <a
              href="https://leetcode.com/u/BikaahkumarPalai/"
              target="_blank"
              className="underline"
            >
              LeetCode
            </a>
            <a
              href="https://www.geeksforgeeks.org/profile/bikashkumaynbq"
              target="_blank"
              className="underline"
            >
              GeeksforGeeks
            </a>
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* PROJECTS */}
      <section className="py-32 px-6 bg-black/40 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-16">Projects</h2>

          {/* TALKSY */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
            className="mb-16 p-8 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-2xl font-semibold text-violet-400">
              Talksy — Real-Time Chat & Voice Platform
            </h3>

            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <a
                href="https://wetalk-fronted-react.vercel.app/"
                target="_blank"
                className="underline text-violet-400"
              >
                Live Project
              </a>
              <a
                href="https://github.com/BikashkumarPalai"
                target="_blank"
                className="underline"
              >
                GitHub Repository
              </a>
            </div>

            <p className="mt-6 text-slate-300 max-w-3xl">
              Talksy is a full-stack, production-ready real-time communication platform
              that supports secure one-to-one messaging and voice calls. I built the
              system end-to-end to explore real-world challenges in authentication,
              real-time data flow, and scalable backend design.
            </p>

            <ul className="mt-6 space-y-2 text-slate-300 list-disc ml-6">
              <li>
                Built responsive and interactive user interfaces using React.js and
                Tailwind CSS.
              </li>
              <li>
                Implemented secure authentication with Firebase Auth, including Google
                OAuth and email verification.
              </li>
              <li>
                Designed a secure cookie-based JWT authentication flow using HttpOnly
                cookies to prevent XSS vulnerabilities.
              </li>
              <li>
                Developed RESTful APIs with Node.js and Express for user management,
                chats, and profile operations.
              </li>
              <li>
                Enabled real-time messaging using Socket.IO and peer-to-peer voice calls
                using WebRTC.
              </li>
              <li>
                Used MongoDB for persistent application data and Firebase Firestore for
                real-time data handling.
              </li>
              <li>
                Deployed the frontend on Vercel and optimized the app for cross-platform
                performance and reliability.
              </li>
            </ul>

            <p className="mt-4 text-sm text-slate-400">
              React · Tailwind CSS · Node.js · Express · MongoDB · Firebase Auth ·
              Firestore · Socket.IO · WebRTC · JWT · Vercel
            </p>
          </motion.div>


          {/* SPOTIFY */}
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.6 }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10"
          >
            <h3 className="text-2xl font-semibold">
              Music Streaming Application
            </h3>

            <p className="mt-4 text-slate-300 max-w-3xl">
              A frontend-focused project built to strengthen my JavaScript,
              UI design, and browser media handling skills.
            </p>

            <ul className="mt-6 space-y-2 text-slate-300 list-disc ml-6">
              <li>Custom audio controls (play, pause, seek, volume)</li>
              <li>Responsive layouts for multiple screen sizes</li>
              <li>Cross-browser compatibility and smooth UI interactions</li>
            </ul>

            <p className="mt-4 text-sm text-slate-400">
              HTML · CSS · JavaScript
            </p>
          </motion.div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* ABOUT (UPDATED) */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6">About Me</h2>

          <p className="text-slate-300 text-lg leading-relaxed">
            I am a B.Tech 3rd year student pursuing <strong>Information Technology</strong> at{" "}
            <strong>Veer Surendra Sai University of Technology</strong>, formerly known as{" "}
            <strong>UCE</strong>, with a current CGPA of <strong>8.41</strong>.
          </p>

          <p className="mt-4 text-slate-300 text-lg leading-relaxed">
            Alongside academics, I actively design and develop full-stack and real-time
            web applications, focusing on clean architecture, secure authentication
            workflows, and scalable backend systems to solve real-world problems.
          </p>

          <p className="mt-4 text-slate-300 text-lg leading-relaxed">
            I have a strong foundation in <strong>Object-Oriented Programming (OOPs)</strong>
            and hands-on experience working with <strong>MySQL</strong> for relational data
            modeling and query optimization. I also possess solid knowledge of core
            computer science fundamentals, including{" "}
            <strong>Computer Networks</strong>, <strong>Operating Systems</strong>,{" "}
            <strong>Database Management Systems (DBMS)</strong>, and software design
            principles.
          </p>

          <p className="mt-4 text-slate-300 text-lg leading-relaxed">
            Additionally, I have a clear understanding of <strong>DevOps fundamentals</strong>,
            including application deployment, environment configuration, and basic
            CI/CD workflows. I have practical experience deploying applications using{" "}
            <strong>Vercel</strong>, <strong>Google Cloud Run</strong>,{" "}
            <strong>Firebase</strong>, and managing databases on{" "}
            <strong>MongoDB Atlas</strong>, along with version control and collaboration
            using <strong>GitHub</strong>.
          </p>
        </div>



      </section>

      {/* DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* SKILLS */}
      <section className="py-32 px-6 bg-black/40 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10">Skills</h2>

          <div className="flex flex-wrap gap-3 text-slate-300">
            {[
              "React",
              "JavaScript (ES6)",
              "Tailwind CSS",
              "Node.js",
              "Express",
              "MongoDB",
              "MySQL",
              "Firebase",
              "MongoDB Atlas",
              "Google OAuth",
              "Socket.IO",
              "WebRTC",
              "Vercel",
              "Google Cloud Run",
              "GitHub",
              "CI/CD",
              "OOPs",
              "DBMS",
              "Operating Systems",
              "Computer Networks",
              "DSA",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER */}
      <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* CONTACT (UPDATED LINKS) */}
      <section className="py-32 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">Contact</h2>

        <p className="text-slate-300 text-lg">
          📧 bikashkumarpalai04@gmail.com
        </p>
        <p className="text-slate-300 text-lg mt-2">
          📞 +91 8917359201
        </p>

        <div className="mt-6 flex justify-center flex-wrap gap-6 text-sm">
          <a
            href="https://github.com/BikashkumarPalai"
            target="_blank"
            className="underline"
          >
            GitHub
          </a>
          <a
            href="https://leetcode.com/u/BikaahkumarPalai/"
            target="_blank"
            className="underline"
          >
            LeetCode
          </a>
          <a
            href="https://www.geeksforgeeks.org/profile/bikashkumaynbq"
            target="_blank"
            className="underline"
          >
            GeeksforGeeks
          </a>
        </div>

        <a
          href="/Bikash_Kumar_Palai_Resume.pdf"
          target="_blank"
          className="inline-block mt-10 px-8 py-3 rounded-xl bg-violet-500 text-black font-medium hover:bg-violet-400 transition"
        >
          Download Resume
        </a>
      </section>
    </div>
  )
}
