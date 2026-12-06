import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Code,
  Briefcase,
  BookOpen,
  Mail,
  Instagram,
  ChevronLeft,
  ChevronRight,
  FileText,
  Linkedin
} from 'lucide-react';
import { AuroraBackground } from './components/AuroraBackground';
import { SparklesCore } from './components/SparklesCore';
import { NavBar } from './components/NavBar';
import { ProjectCard } from './components/ProjectCard';
import { CaseStudyModal, CaseStudyData } from './components/CaseStudyModal';
import { cn } from './lib/utils';

function App() {
  const [currentProject, setCurrentProject] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyData | null>(null);

  const navItems = [
    { name: 'Home', url: '#home', icon: User },
    { name: 'Skills', url: '#skills', icon: Code },
    { name: 'Projects', url: '#projects', icon: Briefcase },
    { name: 'About', url: '#about', icon: User },
    { name: 'Education', url: '#education', icon: BookOpen },
    { name: 'Contact', url: '#contact', icon: Mail }
  ];

  const projects = [
    {
      title: "Smart Budget | Personal Finance & M-Pesa Tracker",
      description: "A 100% offline, privacy-first personal finance and M-Pesa tracker built with React, TypeScript, Tailwind CSS, and IndexedDB. Features smart M-Pesa/bank SMS parsing, tariff cost audits, interactive cash-flow charts, category budgets, savings goals, and 50/30/20 financial health insights.",
      image: "/smart_budget.png",
      tags: ["React", "TypeScript", "Tailwind CSS", "IndexedDB", "PWA"],
      liveUrl: "https://my-budget-app-sandy.vercel.app"
    },
    {
      title: "Inventory Costing & Valuation",
      description: "Investigated discrepancies between product costs and inventory valuation reports, tracing the issue to the configured costing method and proposing a controlled AVCO test in a staging environment.",
      image: "/inventory_costing.png",
      tags: ["Odoo", "Inventory", "Costing", "Troubleshooting"],
      caseStudy: {
        title: "Inventory Costing & Valuation",
        subtitle: "Odoo Functional Consulting · Inventory · Cost Analysis",
        problem: `The business was seeing different product prices across Odoo reports and documents. The product cost shown on the product record did not always match the cost reflected in delivery-related information and inventory valuation.

This created uncertainty around which figure represented the actual inventory cost and why the values were changing.`,
        investigation: {
          intro: "I traced how the product cost moved through the purchasing and inventory process, comparing the behaviour of:",
          items: [
            "Purchase receipts",
            "Product costs",
            "Delivery transactions",
            "Inventory valuation",
            "Costing configuration on product categories"
          ],
          summary: `The investigation showed that the product categories were configured using FIFO, while the business was evaluating its inventory using an average-cost approach.

This explained why costs could differ depending on which inventory quantities had been received and subsequently delivered.`
        },
        proposedApproach: `Rather than changing the live database immediately, I recommended creating a staging copy of the production environment and testing the Average Cost (AVCO) method there.

The client could then process representative transactions and compare the resulting costs and reports before deciding whether the configuration should be applied to production.`,
        outcome: `The investigation provided a clear explanation for the differences appearing across the reports and established a controlled way to test the proposed costing method before making changes to the live system.`,
        role: "Odoo Functional Consultant",
        areas: ["Inventory", "Purchase", "Costing", "Valuation", "Troubleshooting", "Testing"]
      }
    },
    {
      title: "Optical Retail POS Implementation",
      description: "Implemented and supported an Odoo POS workflow for an optical business, including prescription-based sales through a customized module and branch-level financial tracking.",
      image: "/optical_pos.png",
      tags: ["Odoo POS", "Custom Module", "Analytic Accounting", "Multi-Branch"],
      caseStudy: {
        title: "Optical Retail POS Implementation",
        subtitle: "Odoo Functional Consulting · POS · Custom Module · Analytic Accounting",
        sections: [
          {
            heading: "The requirement",
            body: `The client needed to move its sales operations into Odoo POS while supporting the specific workflow of an optical business.

Standard POS functionality needed to work alongside a customized module for recording and processing eyeglass and medicine prescriptions, while the business also required financial tracking across its different branches.`
          },
          {
            heading: "POS & Prescription Workflow",
            body: `I supported the implementation of the POS workflow and worked through how prescription-related information would fit into the sales process.

A customized module was used to support the recording and processing of eyeglass and medicine prescriptions, allowing prescription information to form part of the client's operational workflow rather than being handled separately from the sale.

The implementation required testing the flow from the customer's requirements through to the completed POS transaction and ensuring that the different pieces of the workflow worked together.`
          },
          {
            heading: "Branch & User Structure",
            body: `The business operated across multiple branches and needed transactions to be associated with the appropriate branch while maintaining a centralized Odoo environment.

I supported the configuration of the user and branch structure, including assigning users to their respective branches and establishing how branch activity would be represented within the system.`
          },
          {
            heading: "Analytic Accounting",
            body: `I also worked on the analytic accounting structure used to track financial activity by branch.

The setup involved configuring the analytic plan and branch-specific analytic accounts and considering how transactions created through different Odoo processes would be associated with the correct branch for reporting.

This provided a structure for management to analyse financial activity by branch without requiring each branch to operate as a separate company in Odoo.`
          },
          {
            heading: "Implementation & Testing",
            body: `I supported the configuration and testing of the different components of the solution, working through real business scenarios to identify gaps and confirm that the POS, prescription workflow, user access, branch structure and analytic tracking operated as intended.`
          }
        ],
        role: "Odoo Functional Consultant",
        areas: ["POS", "Custom Module", "Prescription Workflow", "User Access", "Branch Structure", "Analytic Accounting", "Testing"]
      }
    },
    {
      title: "Manufacturing & Production Workflows",
      description: "Configured, tested, and supported Odoo manufacturing workflows across two client implementations, including multi-level BoMs, production orders, inventory consumption, and production planning.",
      image: "/manufacturing.png",
      tags: ["Odoo Manufacturing", "BoMs", "Inventory", "Production Planning"],
      caseStudy: {
        title: "Manufacturing & Production Workflows",
        subtitle: "Odoo Functional Consulting · Manufacturing · Inventory · Customization Testing",
        sections: [
          {
            heading: "The requirement",
            body: `Across two manufacturing implementations, I worked with businesses that needed to move their production processes into Odoo while connecting manufacturing activities with inventory and production planning.

The requirements included multi-level product structures, where some components of a finished product also required their own manufacturing process. The implementations also included custom functionality designed around specific production requirements.`
          },
          {
            heading: "Structuring the production process",
            body: `I configured product structures and Bills of Materials to reflect how materials and components were used in production.

For multi-level products, I worked with nested BoMs, where a component of a finished product could have its own manufacturing process. This allowed the production structure to be represented through linked manufacturing orders rather than treating every component as a manually assembled item.`
          },
          {
            heading: "Manufacturing & Inventory",
            intro: "I configured and tested Manufacturing Orders and their interaction with inventory, including the movement and consumption of raw materials during production. I tested production scenarios to verify that:",
            items: [
              "The correct components were linked to each product.",
              "Required materials were available for production.",
              "Manufacturing Orders generated the expected component requirements.",
              "Inventory movements reflected production activity.",
              "Multi-level production followed the correct sequence of manufacturing orders."
            ]
          },
          {
            heading: "Customization Testing",
            body: `Some requirements could not be addressed through standard Odoo configuration and involved customized functionality.

I tested these customizations against the expected manufacturing workflows, using different production scenarios to identify whether the customized behaviour matched the client's requirements.

Where issues were identified during testing, I documented and investigated the behaviour, worked through the expected versus actual outcome, and supported the refinement and retesting of the solution.

This gave me experience working at the point where standard Odoo functionality, business requirements, and custom development meet.`
          },
          {
            heading: "Planning & Production Flow",
            body: `I also worked through production planning requirements and how manufacturing activities should be organized within Odoo.

I tested the workflows from the initial production requirement through material availability, manufacturing, and inventory updates to ensure the complete process worked as intended.`
          },
          {
            heading: "User Support & Training",
            body: `After configuration and testing, I supported users in understanding how the manufacturing workflow should be used in practice.

This included guiding users through the production process, explaining how BoMs and Manufacturing Orders connect, and helping troubleshoot issues encountered during testing and use.`
          },
          {
            heading: "Outcome",
            body: `The implementations established structured manufacturing workflows connecting product structures, production orders, material consumption, inventory movements, and production planning.

The customization testing also helped validate that additional functionality behaved according to the client's specific production requirements before being relied upon in the operational workflow.`
          }
        ],
        role: "Odoo Functional Consultant",
        areas: ["Manufacturing", "Multi-level BoMs", "Manufacturing Orders", "Inventory", "Customization Testing", "Troubleshooting", "Production Planning", "User Training"]
      }
    },
    {
      title: "Simba Smart Invoice",
      description: "A smart automated invoice system with B2B linking that improves business analytics capabilities and reduces human errors. Implements automatic email reminders to improve payment rate and maintain business relationships",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1771434132/Screenshot_2026-02-18_195532_aofljb.png",
      tags: ["React", "Tailwind CSS", "Shadcdn", "Supabase", "Resend"],
      liveUrl: "https://simba-smart-invoice.vercel.app/",
      githubUrl: "https://github.com/mitchellwanjiru/simba-invoice-hub"
    },
    {
      title: "FlameGuard E-Commerce Platform",
      description: " A sleek fire safety e-commerce site built with React, TypeScript, and Tailwind CSS. Features include user auth, product browsing, cart, and profile management.",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1750325668/Flameguard.png.png",
      tags: ["React", "TypeScript", "Tailwind"],
      liveUrl: "https://fire-extinguisher-site.vercel.app",
      githubUrl: "https://github.com/mitchellwanjiru/fireextinguisherproject"
    },
    {
      title: "Study Buddy",
      description: "AI-powered study tool designed to help users enhance their learning experience. It allows users to upload documents, ask questions, generate quizzes, and create flashcards using AI. The app also enables users to select previously uploaded notes from a dropdown list and marks notes as read for easy tracking.",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1750332421/Screenshot_2025-06-19_142535_n3utwt.png",
      tags: ["Python", "Streamlit", "Cohere API", "HTML", "CSS"],
      liveUrl: "https://learningassistant1.streamlit.app/",
      githubUrl: "https://github.com/mitchellwanjiru/school_project"
    },
    {
      title: "Chipua Africa Website",
      description: "Chipua Africa is a clean, modern website designed to promote opportunities, innovation, and growth in football across the African continent.",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1751647650/Screenshot_2025-07-04_193915_xbd0rf.png",
      tags: ["Nextjs", "Vercel", "Emailjs"],
      liveUrl: "https://chipua-web-v1.vercel.app/",
      githubUrl: "https://github.com/mitchellwanjiru/Chipua-web"
    },
    {
      title: "Kids AI E-learning platform",
      description: "An interactive learning app built with React, TypeScript, Supabase, and Gemini API, delivering personalized AI-powered lessons for kids. It features smart question generation, progress tracking, and analytics for parents and teachers—plus offline fallback for seamless learning anytime.",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1752765828/Screenshot_2025-07-17_182300_pdo5ds.png",
      tags: ["React", "Typescript", "Supabase", "Gemini API"],
      liveUrl: "https://kidselearning.vercel.app/",
      githubUrl: "https://github.com/mitchellwanjiru/kidselearning"
    },
    {
      title: "E-Book Website",
      description: "A beautiful website designed for purchasing E-books",
      image: "https://res.cloudinary.com/dgs7wqzhg/image/upload/v1750333119/Screenshot_2025-06-19_143810_mi8e8b.png",
      tags: ["HTML", "CSS", "Javascript"],
      liveUrl: "https://mitchellwanjiru.github.io/docs/",
      githubUrl: "https://github.com/mitchellwanjiru/docs"
    },

  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToProject = (index: number) => {
    setCurrentProject(index);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Navigation */}
      <NavBar items={navItems} />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <AuroraBackground>
          <div className="absolute inset-0 z-0">
            <SparklesCore
              background="transparent"
              minSize={0.4}
              maxSize={1.2}
              particleDensity={70}
              className="w-full h-full"
              particleColor="#8b5cf6"
              speed={0.7}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              ease: "easeOut",
            }}
            className="relative z-10 flex flex-col gap-5 items-center justify-center w-full max-w-5xl mx-auto px-4 text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative mb-4 mt-16"
            >
              <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-purple-500/30 shadow-2xl">
                <img
                  src="https://res.cloudinary.com/dgs7wqzhg/image/upload/v1750335691/profile_zshjob.jpg"
                  alt="Profile"
                  width={112}
                  height={112}
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full"></div>
              </div>
            </motion.div>

            <div className="w-full space-y-4">
              {/* <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30"
              >
                <Instagram className="w-4 h-4 text-purple-400" />
                <span className="text-sm text-purple-300 font-medium">@developer.portfolio</span>
              </motion.div> */}

              <h1 className="font-bold text-white text-center tracking-tight leading-tight">
                <span className="block gradient-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl pb-1">
                  Mitchell Wanjiru
                </span>
                <span className="block gradient-text text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl pb-1 mt-1">
                  Cloud &amp; Platform Operations Engineer
                </span>
              </h1>

              <p className="font-light text-base sm:text-lg md:text-xl text-gray-300 py-2 max-w-2xl mx-auto">
                Crafting digital experiences that blend creativity with cutting-edge technology.
                Specializing in full-stack development, cloud and innovative web solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-8 py-3 font-medium hover:shadow-lg transition-all duration-300"
                >
                  View My Work
                </motion.button>
                {/* <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-8 py-3 font-medium hover:shadow-lg transition-all duration-300"
                >
                  My Resume
                </motion.button> */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="border border-purple-500/50 text-purple-300 rounded-full px-8 py-3 font-medium hover:bg-purple-500/20 transition-all duration-300"
                >
                  Get In Touch
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AuroraBackground>
      </section>

      {/* Skills & Certifications Section */}
      <section id="skills" className="py-16 px-4 bg-black/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Technologies I work with and <span className="gradient-text">certifications I've earned</span>
            </h2>
          </motion.div>


          <div className="grid md:grid-cols-3 gap-8">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                <Code className="w-5 h-5 text-purple-400" />
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { name: "VMWare", level: 35 },
                  { name: "Openstack", level: 25 },
                  { name: "AWS cloud", level: 65 },
                  { name: "Odoo ERP", level: 85 },
                  { name: "Python", level: 80 },
                  { name: "React/Next.js", level: 65 },
                  { name: "TypeScript", level: 60 },
                  { name: "Node.js", level: 70 },
                  { name: "Java", level: 75 },
                  { name: "Vercel", level: 70 }
                ].map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-white">{skill.name}</span>
                      <span className="text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                <FileText className="w-5 h-5 text-purple-400" />
                Certifications
              </h3>
              <div className="space-y-4">
                {[
                  {
                    name: "AWS Certified Cloud Practitioner",
                    issuer: "AWS re/Start x Ajira Program",
                    year: "2025"
                  },

                  {
                    name: "Angaza Elimu Internet of Things Certification",
                    issuer: "Angaza Elimu x ALX",
                    year: "2024"
                  },

                  {
                    name: "AI Career Essentials Certificate",
                    issuer: "ALX",
                    year: "2024"
                  },
                  {
                    name: "ALX Certified data analyst",
                    issuer: "ALX Africa",
                    year: "2023"
                  },
                  // {
                  //   name: "MongoDB Certified Developer",
                  //   issuer: "MongoDB University",
                  //   year: "2022"
                  // }
                ].map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border border-gray-800 rounded-lg p-4 hover:border-purple-500/50 transition-colors"
                  >
                    <h4 className="font-semibold text-white">{cert.name}</h4>
                    <p className="text-sm text-gray-400">{cert.issuer}</p>
                    <p className="text-xs text-purple-400 font-medium">{cert.year}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Experience */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                <Briefcase className="w-5 h-5 text-purple-400" />
                Experience
              </h3>
              <div className="space-y-6">
                {[
                  {
                    title: "Cloud & Platform Operations Engineering Intern",
                    company: "Safaricom PLC",
                    year: "Nov 2026 – Present",
                    points: [
                      "Support cloud infrastructure and platform operations to maintain system reliability and availability.",
                      "Assist with monitoring, troubleshooting, and resolving infrastructure and platform issues.",
                      "Collaborate with engineering teams on deployments, automation, and day-to-day operations."
                    ]
                  },
                  {
                    title: "Odoo Functional Consultant",
                    company: "Trinate Global Limited (TGL)",
                    year: "June 2026 – Oct 2026",
                    points: [
                      "Support Odoo ERP implementations across different business processes and industries.",
                      "Work with clients to understand business requirements and translate them into practical Odoo solutions.",
                      "Configure and customize Odoo workflows based on client requirements.",
                      "Provide functional support and troubleshoot issues across Odoo modules.",
                      "Test and validate business workflows to ensure systems meet client requirements.",
                      "Assist with client training, documentation, and implementation activities.",
                      "Work across areas including Sales, Purchase, Inventory, Accounting, POS, HR, and Manufacturing.",
                      "Gain hands-on experience working with real-world business processes and end-to-end ERP implementations."
                    ]
                  },
                  {
                    title: "AWS Cloud Hosting & Optimization",
                    company: "AWS re/Start",
                    year: "September – December 2025",
                    points: [
                      "Deployed and hosted web application on Amazon EC2 with auto-scaling configuration",
                      "Implemented static website hosting on Amazon S3, achieving cost reduction through optimized storage solutions",
                      "Configured IAM roles and policies to enforce least-privilege access control and secure resource management",
                      "Set up AWS Lambda functions for serverless computing and automated backend processes",
                      "Utilized Amazon RDS for managed relational database deployment with automated backups and multi-AZ configurations",
                      "Implemented CloudWatch for monitoring, logging, and setting up alerts for system performance metrics"
                    ]
                  },
                  {
                    title: "ICT Attachee",
                    company: "Kenya Agricultural and Livestock Research Organization",
                    year: "May – August 2025",
                    points: [
                      "Performed ICT help desk operations",
                      "Developed front-end company website",
                      "Cleaned and organized company data"
                    ]
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border border-gray-800 rounded-xl p-5 hover:border-purple-500/50 transition-colors bg-black/40"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <h4 className="font-bold text-white text-base">{item.title}</h4>
                      <span className="text-xs text-purple-400 font-semibold px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 w-fit">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-sm text-purple-300 font-medium mb-3">{item.company}</p>
                    <ul className="space-y-1.5 text-sm text-gray-300">
                      {item.points.map((point, pIdx) => (
                        <li key={pIdx} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-purple-400 font-bold mt-0.5">•</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black"></div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of my latest work, featuring innovative solutions and creative implementations
            </p>
          </motion.div>

          {/* Project Slider */}
          <div className="relative">
            {/* Navigation Arrows */}
            <button
              onClick={prevProject}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-black/80 backdrop-blur-sm border border-gray-800 rounded-full flex items-center justify-center hover:bg-black hover:border-purple-500/50 transition-all duration-300 shadow-lg"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={nextProject}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-black/80 backdrop-blur-sm border border-gray-800 rounded-full flex items-center justify-center hover:bg-black hover:border-purple-500/50 transition-all duration-300 shadow-lg"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Project Cards Container */}
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex"
                animate={{
                  x: `${-currentProject * 100}%`,
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                }}
              >
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <div className="max-w-2xl mx-auto">
                      <ProjectCard
                        {...project}
                        onViewCaseStudy={project.caseStudy ? () => setActiveCaseStudy(project.caseStudy) : undefined}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToProject(index)}
                  className={cn(
                    "w-3 h-3 rounded-full transition-all duration-300",
                    currentProject === index
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 scale-125"
                      : "bg-gray-600 hover:bg-gray-500"
                  )}
                />
              ))}
            </div>

            {/* Project Counter */}
            <div className="text-center mt-4 text-sm text-gray-400">
              {currentProject + 1} of {projects.length}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-black/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              I'm a passionate full-stack developer with over 2 years of experience creating
              digital solutions that make a difference. I specialize in modern web technologies
              and love bringing creative ideas to life through clean, efficient code.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {[
                { label: "Projects", value: "7+" },
                { label: "Clients", value: "2+" },
                { label: "Experience", value: "2+ Years" },
                { label: "Technologies", value: "15+" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              <span className="gradient-text">Education</span> & Learning
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              My academic background and continuous learning journey
            </p>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                degree: "Bachelor of Science in Software Development",
                school: "KCA University",
                period: "2022 - 2026",
                description: "Specialized in Full Stack web development and cloud computing.",
                achievements: ["Web dev", "OOP", "Operating systems", "DBMS", "Info systems"]
              },
              {
                degree: " Internet of Things",
                school: "Angaza Elimu",
                period: "2024 - 2024",
                description: "Completed an IoT certification focused on embedded systems, sensor integration, and real-time data communication. Gained hands-on experience building smart devices using ESP32, including motion detection systems and smart home systems.",
                achievements: ["PCB Design", "Arduino", "Edge Computing", "ESP32S2"]
              },
              {
                degree: "AWS Certified Cloud Practitioner",
                school: "AWS re/Start, Ajira Program",
                period: "2025-2025",
                description: "A 12-week full-time training program focused on cloud fundamentals, Linux, networking, security, Python, and preparing for the AWS Certified Cloud Practitioner certification.",
                achievements: ["Top 5% Graduate", "881/1000 Marks"]
              }
            ].map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
                      <h4 className="text-lg gradient-text font-semibold mb-2">{edu.school}</h4>
                      <p className="text-gray-400 mb-4">{edu.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {edu.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-4 py-2 bg-gray-800 rounded-lg text-sm font-medium text-gray-300">
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Timeline connector */}
                {index < 2 && (
                  <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 w-px h-8 bg-gradient-to-b from-purple-500/50 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-black/20">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
              Let's <span className="gradient-text">Connect</span>
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Ready to bring your ideas to life? Let's discuss your next project and create something amazing together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mitchellwanjiru95@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full px-8 py-3 font-medium hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Mail size={16} /> Send Email
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/mitchell-wanjiru/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-purple-500/50 text-purple-300 rounded-full px-8 py-3 font-medium hover:bg-purple-500/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Linkedin size={16} /> LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Case Study Modal */}
      <CaseStudyModal
        caseStudy={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
      />
    </div>
  );
}

export default App;