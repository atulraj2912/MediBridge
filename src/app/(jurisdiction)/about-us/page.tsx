"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Globe, Heart, Leaf, Shield, Users, Zap } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const IconWrapper = ({ children, color }) => (
  <div className={`rounded-full p-2 ${color} shadow-lg`}>{children}</div>
)

export default function AboutUsPage() {

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-blue-900">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold text-white md:text-6xl">
            About Us
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-300">
            We&apos;re revolutionizing healthcare with blockchain technology,
            making it more accessible, secure, and patient-centric.
          </p>
        </motion.div>

        {/* WHY US SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16 rounded-xl bg-white/10 p-8 shadow-xl backdrop-blur-lg"
        >
          <h2 className="mb-4 text-3xl font-bold text-white">Why MediBridge?</h2>
          <p className="mb-8 text-lg text-gray-300 max-w-2xl mx-auto">
            MediBridge is not just another healthcare platform. We combine blockchain security, patient-controlled data, global access, and AI-powered insights to deliver a truly decentralized medical experience. Here&apos;s why thousands trust us:
          </p>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center">
              <IconWrapper color="bg-green-500">
                <Shield className="size-8 text-white" />
              </IconWrapper>
              <h3 className="mt-2 text-xl font-semibold text-white">Blockchain Security</h3>
              <p className="text-gray-300 text-center">Your medical records and prescriptions are stored securely and immutably on the blockchain, protecting you from data breaches and fraud.</p>
            </div>
            <div className="flex flex-col items-center">
              <IconWrapper color="bg-blue-500">
                <Users className="size-8 text-white" />
              </IconWrapper>
              <h3 className="mt-2 text-xl font-semibold text-white">Patient-Controlled Access</h3>
              <p className="text-gray-300 text-center">You decide who can view your health data and for how long, giving you true ownership and privacy.</p>
            </div>
            <div className="flex flex-col items-center">
              <IconWrapper color="bg-purple-500">
                <Globe className="size-8 text-white" />
              </IconWrapper>
              <h3 className="mt-2 text-xl font-semibold text-white">Global Healthcare</h3>
              <p className="text-gray-300 text-center">Access top medical professionals and services worldwide, with your complete health history always available.</p>
            </div>
            <div className="flex flex-col items-center">
              <IconWrapper color="bg-pink-500">
                <Zap className="size-8 text-white" />
              </IconWrapper>
              <h3 className="mt-2 text-xl font-semibold text-white">AI Health Insights</h3>
              <p className="text-gray-300 text-center">Get personalized health recommendations powered by advanced AI, helping you stay proactive and informed.</p>
            </div>
            <div className="flex flex-col items-center">
              <IconWrapper color="bg-yellow-500">
                <Heart className="size-8 text-white" />
              </IconWrapper>
              <h3 className="mt-2 text-xl font-semibold text-white">Tamper-Proof Prescriptions</h3>
              <p className="text-gray-300 text-center">Doctors issue prescriptions that are verifiable and cannot be forged, ensuring medication safety and compliance.</p>
            </div>
          </div>
        </motion.div>

        {/* ...existing code... */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-8 text-3xl font-semibold text-white">
            Our Core Values
          </h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Shield, color: "bg-green-500", text: "Security" },
              { icon: Users, color: "bg-yellow-500", text: "Accessibility" },
              { icon: Zap, color: "bg-purple-500", text: "Innovation" },
              { icon: Leaf, color: "bg-teal-500", text: "Sustainability" },
            ].map((item, index) => (
              <div key={index} className="flex flex-col items-center">
                <IconWrapper color={item.color}>
                  <item.icon className="size-8 text-white" />
                </IconWrapper>
                <span className="mt-2 text-white">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 opacity-75"></div>
          <Image
            src="/placeholder.svg?height=400&width=800"
            alt="Team collaboration"
            width={800}
            height={400}
            className="h-64 w-full rounded-xl object-cover md:h-96"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-center text-3xl font-bold text-white md:text-4xl">
              Join Us in Transforming Healthcare
            </h2>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Our Team",
              description: "Meet the passionate individuals behind our mission",
              link: "/team",
            },
            {
              title: "Partnerships",
              description:
                "Discover our collaborations with leading healthcare providers",
              link: "/partnerships",
            },
            {
              title: "Technology",
              description:
                "Learn about the blockchain technology powering our platform",
              link: "/technology",
            },
          ].map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <Card className="border-none bg-white/10 backdrop-blur-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-white">
                    {card.title}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {card.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button
                    asChild
                    className="w-full bg-blue-600 text-white hover:bg-blue-700"
                  >
                    <a href={card.link}>Learn More</a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
