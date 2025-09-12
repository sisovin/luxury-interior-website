"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

type User = {
    id: number
    email: string
    role: string
    name: string
}

type Project = {
    id: number
    title: string
    status: 'active' | 'completed' | 'pending'
    progress: number
    image: string
    startDate: string
    description: string
}

type Consultation = {
    id: number
    date: string
    time: string
    status: 'scheduled' | 'completed' | 'cancelled'
    type: string
    notes?: string
}

type Activity = {
    id: number
    title: string
    description: string
    date: string
    type: 'consultation' | 'project' | 'message' | 'payment'
}

// Mock data for user
const MOCK_USER_PROJECTS: Project[] = [
    {
        id: 1,
        title: "Living Room Redesign",
        status: "active",
        progress: 65,
        image: "/images/interior/interior-image-01.jpg",
        startDate: "2024-01-15",
        description: "Modern minimalist design with neutral tones"
    },
    {
        id: 2,
        title: "Kitchen Renovation",
        status: "pending",
        progress: 0,
        image: "/images/interior/interior-image-02.jpg",
        startDate: "2024-03-01",
        description: "Contemporary kitchen with smart appliances"
    },
    {
        id: 3,
        title: "Home Office Setup",
        status: "completed",
        progress: 100,
        image: "/images/interior/interior-image-03.jpg",
        startDate: "2023-11-10",
        description: "Productive workspace with ergonomic furniture"
    }
]

const MOCK_CONSULTATIONS: Consultation[] = [
    {
        id: 1,
        date: "2024-01-20",
        time: "2:00 PM",
        status: "scheduled",
        type: "Initial Design Consultation",
        notes: "Discuss bedroom makeover ideas"
    },
    {
        id: 2,
        date: "2024-01-10",
        time: "10:00 AM",
        status: "completed",
        type: "Progress Review",
        notes: "Review living room progress and next steps"
    }
]

const MOCK_ACTIVITIES: Activity[] = [
    {
        id: 1,
        title: "Consultation Scheduled",
        description: "Initial Design Consultation for bedroom makeover",
        date: "2 days ago",
        type: "consultation"
    },
    {
        id: 2,
        title: "Project Progress Update",
        description: "Living Room Redesign - 65% complete",
        date: "1 week ago",
        type: "project"
    },
    {
        id: 3,
        title: "Payment Processed",
        description: "$2,500 payment for Kitchen Renovation deposit",
        date: "2 weeks ago",
        type: "payment"
    }
]

export default function UserDashboard() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        checkAuth()
    }, [])

    async function checkAuth() {
        try {
            const res = await fetch("/api/auth/me")
            const data = await res.json()

            if (data.user && data.user.role === "user") {
                setUser(data.user)
            } else {
                location.href = "/signin"
            }
        } catch (error) {
            console.error("Auth check failed:", error)
            location.href = "/signin"
        } finally {
            setLoading(false)
        }
    }

    async function handleSignOut() {
        try {
            await fetch("/api/auth/signout", { method: "POST" })
            location.href = "/"
        } catch (error) {
            console.error("Sign out failed:", error)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div>Loading...</div>
            </div>
        )
    }

    if (!user) {
        return null
    }

    return (
        <main className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-2xl font-semibold">Welcome, {user.name}</h1>
                            <p className="text-gray-600">Manage your projects and consultations</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={() => location.href = "/"}>View Site</Button>
                            <Button variant="ghost" onClick={handleSignOut}>Sign Out</Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* My Projects */}
                        <div className="lg:col-span-2">
                            <h2 className="text-xl font-semibold mb-6">My Projects</h2>
                            <div className="space-y-4">
                                {MOCK_USER_PROJECTS.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                        className="bg-white rounded-lg p-6 shadow"
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg">{project.title}</h3>
                                                <p className="text-gray-600 text-sm">{project.description}</p>
                                                <p className="text-xs text-gray-500 mt-1">Started: {new Date(project.startDate).toLocaleDateString()}</p>
                                            </div>
                                            <div className="ml-4">
                                                <span className={`px-2 py-1 text-xs rounded-full ${project.status === 'active' ? 'bg-blue-100 text-blue-700' :
                                                        project.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                            'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {project.status}
                                                </span>
                                            </div>
                                        </div>

                                        {project.status !== 'pending' && (
                                            <div className="mb-4">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span>Progress</span>
                                                    <span>{project.progress}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-gold h-2 rounded-full transition-all duration-300"
                                                        data-progress={project.progress}
                                                        style={{ width: `${project.progress}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        )}

                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm">View Details</Button>
                                            {project.status === 'active' && (
                                                <Button variant="luxury" size="sm">Update Progress</Button>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}

                                <motion.div
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-white rounded-lg p-6 shadow border-2 border-dashed border-gray-200"
                                >
                                    <div className="text-center">
                                        <h3 className="font-semibold mb-2">Start a New Project</h3>
                                        <p className="text-gray-600 mb-4">Ready to transform another space?</p>
                                        <Button variant="luxury" onClick={() => location.href = '/consultation'}>
                                            Request Consultation
                                        </Button>
                                    </div>
                                </motion.div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Stats */}
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold mb-4">Quick Stats</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-gold">{MOCK_USER_PROJECTS.length}</div>
                                        <div className="text-xs text-gray-500">Total Projects</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-green-600">
                                            {MOCK_USER_PROJECTS.filter(p => p.status === 'completed').length}
                                        </div>
                                        <div className="text-xs text-gray-500">Completed</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-600">
                                            {MOCK_USER_PROJECTS.filter(p => p.status === 'active').length}
                                        </div>
                                        <div className="text-xs text-gray-500">Active</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold text-yellow-600">
                                            {MOCK_CONSULTATIONS.filter(c => c.status === 'scheduled').length}
                                        </div>
                                        <div className="text-xs text-gray-500">Upcoming</div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Upcoming Consultations */}
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold mb-4">Upcoming Consultations</h3>
                                <div className="space-y-3">
                                    {MOCK_CONSULTATIONS.filter(c => c.status === 'scheduled').map(consultation => (
                                        <div key={consultation.id} className="border-l-4 border-gold pl-3">
                                            <div className="font-medium text-sm">{consultation.type}</div>
                                            <div className="text-xs text-gray-500">
                                                {new Date(consultation.date).toLocaleDateString()} at {consultation.time}
                                            </div>
                                            {consultation.notes && (
                                                <div className="text-xs text-gray-600 mt-1">{consultation.notes}</div>
                                            )}
                                        </div>
                                    ))}
                                    {MOCK_CONSULTATIONS.filter(c => c.status === 'scheduled').length === 0 && (
                                        <p className="text-gray-500 text-sm">No upcoming consultations</p>
                                    )}
                                </div>
                                <Button variant="outline" size="sm" className="w-full mt-4" onClick={() => location.href = '/consultation'}>
                                    Schedule New
                                </Button>
                            </motion.div>

                            {/* Quick Actions */}
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold mb-4">Quick Actions</h3>
                                <div className="space-y-2">
                                    <Button variant="outline" size="sm" className="w-full" onClick={() => location.href = '/projects'}>
                                        Browse Gallery
                                    </Button>
                                    <Button variant="outline" size="sm" className="w-full" onClick={() => location.href = '/contact'}>
                                        Contact Designer
                                    </Button>
                                    <Button variant="outline" size="sm" className="w-full">
                                        Download Invoices
                                    </Button>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <section className="mt-12 bg-white rounded-lg p-6 shadow">
                        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                        <div className="space-y-3">
                            {MOCK_ACTIVITIES.map((activity, index) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * index }}
                                    className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                                >
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${activity.type === 'consultation' ? 'bg-blue-500' :
                                                activity.type === 'project' ? 'bg-green-500' :
                                                    activity.type === 'message' ? 'bg-purple-500' :
                                                        'bg-gold'
                                            }`}></div>
                                        <div>
                                            <div className="font-medium text-sm">{activity.title}</div>
                                            <div className="text-xs text-gray-500">{activity.description}</div>
                                        </div>
                                    </div>
                                    <div className="text-xs text-gray-400">{activity.date}</div>
                                </motion.div>
                            ))}
                        </div>
                    </section>
                </motion.div>
            </div>
        </main>
    )
}
