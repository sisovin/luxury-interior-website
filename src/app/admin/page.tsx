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

export default function AdminDashboard() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('dashboard')
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [notifications, setNotifications] = useState([
        { id: 1, message: 'New project inquiry from Sarah Johnson', time: '2 minutes ago', read: false },
        { id: 2, message: 'Project "Modern Penthouse" status updated to Design Phase', time: '1 hour ago', read: false },
        { id: 3, message: 'Client feedback received for Luxury Villa project', time: '3 hours ago', read: true },
        { id: 4, message: 'Monthly report generated successfully', time: '1 day ago', read: true },
    ])

    const [projects, setProjects] = useState([
        { id: 1, title: 'Modern Penthouse', category: 'Residential', status: 'Design Phase', progress: 65, client: 'Sarah Johnson', date: '2023-11-15' },
        { id: 2, title: 'Corporate Office', category: 'Commercial', status: 'Construction', progress: 85, client: 'Tech Innovations Inc.', date: '2023-10-20' },
        { id: 3, title: 'Luxury Villa', category: 'Residential', status: 'Final Touches', progress: 95, client: 'Michael Chen', date: '2023-09-10' },
        { id: 4, title: 'Boutique Hotel', category: 'Commercial', status: 'Planning', progress: 30, client: 'Grand Horizon Resorts', date: '2023-12-01' },
        { id: 5, title: 'Urban Loft', category: 'Residential', status: 'Design Phase', progress: 50, client: 'Emily Rodriguez', date: '2023-11-25' },
        { id: 6, title: 'Restaurant Design', category: 'Commercial', status: 'Construction', progress: 70, client: 'Culinary Arts Group', date: '2023-10-05' },
    ])

    const [clients, setClients] = useState([
        { id: 1, name: 'Sarah Johnson', email: 'sarah.johnson@email.com', phone: '+1 (555) 123-4567', projects: 2, lastContact: '2023-11-28' },
        { id: 2, name: 'Michael Chen', email: 'michael.chen@email.com', phone: '+1 (555) 987-6543', projects: 1, lastContact: '2023-11-25' },
        { id: 3, name: 'Tech Innovations Inc.', email: 'contact@techinnovations.com', phone: '+1 (555) 456-7890', projects: 1, lastContact: '2023-11-20' },
        { id: 4, name: 'Grand Horizon Resorts', email: 'reservations@grandhorizon.com', phone: '+1 (555) 321-0987', projects: 1, lastContact: '2023-11-18' },
        { id: 5, name: 'Emily Rodriguez', email: 'emily.rodriguez@email.com', phone: '+1 (555) 654-3210', projects: 1, lastContact: '2023-11-15' },
        { id: 6, name: 'Culinary Arts Group', email: 'info@culinaryarts.com', phone: '+1 (555) 789-0123', projects: 1, lastContact: '2023-11-10' },
    ])

    const stats = [
        { label: 'Total Projects', value: '18', change: '+2', color: 'text-gold' },
        { label: 'Active Clients', value: '12', change: '+1', color: 'text-blue-500' },
        { label: 'Completed', value: '14', change: '+3', color: 'text-green-500' },
        { label: 'In Progress', value: '4', change: '-1', color: 'text-orange-500' },
    ]

    const unreadCount = notifications.filter(n => !n.read).length

    // Mock data for charts
    const monthlyData = [
        { month: 'Jan', projects: 2, revenue: 24000 },
        { month: 'Feb', projects: 3, revenue: 36000 },
        { month: 'Mar', projects: 4, revenue: 48000 },
        { month: 'Apr', projects: 3, revenue: 39000 },
        { month: 'May', projects: 5, revenue: 60000 },
        { month: 'Jun', projects: 4, revenue: 45000 },
        { month: 'Jul', projects: 6, revenue: 72000 },
        { month: 'Aug', projects: 5, revenue: 65000 },
        { month: 'Sep', projects: 4, revenue: 48000 },
        { month: 'Oct', projects: 3, revenue: 36000 },
        { month: 'Nov', projects: 6, revenue: 78000 },
        { month: 'Dec', projects: 5, revenue: 62000 },
    ]

    useEffect(() => {
        checkAuth()
    }, [])

    async function checkAuth() {
        try {
            const res = await fetch('/api/auth/me')
            const data = await res.json()

            if (data.user && data.user.role === 'admin') {
                setUser(data.user)
            } else {
                location.href = '/signin'
            }
        } catch (error) {
            console.error('Auth check failed:', error)
            location.href = '/signin'
        } finally {
            setLoading(false)
        }
    }

    async function handleSignOut() {
        try {
            await fetch('/api/auth/signout', { method: 'POST' })
            location.href = '/'
        } catch (error) {
            console.error('Sign out failed:', error)
        }
    }

    const toggleNotificationRead = (id: number) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ))
    }

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })))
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
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}>
                <div className="p-4 flex items-center justify-between border-b border-gray-700">
                    {sidebarOpen ? (
                        <h1 className="text-2xl font-serif font-bold">LUXE <span className="text-gold">INTERIORS</span></h1>
                    ) : (
                        <div className="text-2xl font-serif font-bold">L</div>
                    )}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-1 rounded-full hover:bg-gray-800 transition-colors"
                        aria-label="Toggle sidebar"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={sidebarOpen ? "M11 19L5 12l6-7v14l-6-7" : "M11 19l6-7-6-7v14z"}></path>
                        </svg>
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {[
                        { id: 'dashboard', label: 'Dashboard', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"></path></svg> },
                        { id: 'projects', label: 'Projects', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> },
                        { id: 'clients', label: 'Clients', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a9 9 0 00-9-9v1a9 9 0 009 9z"></path></svg> },
                        { id: 'messages', label: 'Messages', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg> },
                        { id: 'analytics', label: 'Analytics', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg> },
                        { id: 'settings', label: 'Settings', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center p-3 rounded-lg transition-colors ${activeTab === item.id
                                    ? 'bg-gold text-white'
                                    : 'hover:bg-gray-800 text-gray-300'
                                }`}
                        >
                            <span className="flex-shrink-0">{item.icon}</span>
                            {sidebarOpen && <span className="ml-3">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-700">
                    <div className="flex items-center">
                        <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-sm font-medium">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        {sidebarOpen && (
                            <div className="ml-3">
                                <p className="font-medium">{user.name}</p>
                                <p className="text-xs text-gray-400">Administrator</p>
                            </div>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="bg-white shadow-sm border-b border-gray-200">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center">
                            <h2 className="text-xl font-semibold text-gray-900 capitalize">
                                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                            </h2>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Notifications */}
                            <div className="relative">
                                <button className="p-2 text-gray-600 hover:text-gray-900 relative">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-5 5v-5z"></path>
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    {unreadCount > 0 && (
                                        <span className="absolute -top-1 -right-1 bg-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {unreadCount}
                                        </span>
                                    )}
                                </button>
                            </div>

                            {/* User Profile */}
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-gold rounded-full flex items-center justify-center text-sm font-medium text-white">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="hidden md:inline-block text-gray-700">{user.name}</span>
                                <Button variant="ghost" onClick={handleSignOut} size="sm">Sign Out</Button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-6">
                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {stats.map((stat, index) => (
                                    <motion.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                                                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                                                <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                                                    {stat.change} from last month
                                                </p>
                                            </div>
                                            <div className={`p-3 rounded-lg ${stat.color === 'text-gold' ? 'bg-gold/10' : stat.color === 'text-blue-500' ? 'bg-blue-100' : stat.color === 'text-green-500' ? 'bg-green-100' : 'bg-orange-100'}`}>
                                                <span className={stat.color}>{stat.color === 'text-gold' ? '✨' : stat.color === 'text-blue-500' ? '👥' : stat.color === 'text-green-500' ? '✅' : '⏳'}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Charts and Recent Activity */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                {/* Monthly Revenue Chart */}
                                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <div className="flex items-center justify-between mb-6">
                                        <h3 className="text-lg font-semibold text-gray-900">Monthly Revenue & Projects</h3>
                                        <select
                                            className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:ring-2 focus:ring-gold focus:border-transparent"
                                            aria-label="Select time period"
                                        >
                                            <option>This Year</option>
                                            <option>Last Year</option>
                                            <option>Last 6 Months</option>
                                        </select>
                                    </div>

                                    <div className="h-64 flex items-end justify-between space-x-2">
                                        {monthlyData.map((data, index) => (
                                            <div key={index} className="flex flex-col items-center flex-1">
                                                <div
                                                    className="w-full bg-gradient-to-t from-gold to-gold/30 rounded-t-md transition-all duration-500 hover:from-gold/80 hover:to-gold/40"
                                                    data-revenue={data.revenue}
                                                    data-height={(data.revenue / 80000) * 100}
                                                    style={{ height: `${(data.revenue / 80000) * 100}%` }}
                                                ></div>
                                                <span className="text-xs text-gray-500 mt-2">{data.month}</span>
                                                <span className="text-xs text-gray-700 mt-1 font-medium">${(data.revenue / 1000)}K</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                                        <div className="flex items-center">
                                            <div className="w-3 h-3 bg-gold rounded-full mr-2"></div>
                                            <span>Revenue</span>
                                        </div>
                                        <div className="flex items-center">
                                            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                                            <span>Projects</span>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Recent Projects */}
                                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Projects</h3>
                                    <div className="space-y-4">
                                        {projects.slice(0, 4).map(project => (
                                            <div key={project.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
                                                <div className="flex items-center">
                                                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                                                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium text-gray-900">{project.title}</h4>
                                                        <p className="text-sm text-gray-500">{project.category}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="flex items-center space-x-2">
                                                        <span className={`px-2 py-1 text-xs rounded-full ${project.status === 'Design Phase' ? 'bg-blue-100 text-blue-800' :
                                                                project.status === 'Construction' ? 'bg-orange-100 text-orange-800' :
                                                                    project.status === 'Final Touches' ? 'bg-green-100 text-green-800' :
                                                                        'bg-gray-100 text-gray-800'
                                                            }`}>
                                                            {project.status}
                                                        </span>
                                                        <span className="text-sm font-medium text-gray-700">{project.progress}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-6 text-center">
                                        <button
                                            onClick={() => setActiveTab('projects')}
                                            className="text-gold hover:text-gold/80 text-sm font-medium"
                                        >
                                            View All Projects →
                                        </button>
                                    </div>
                                </motion.div>
                            </div>

                            {/* Quick Actions */}
                            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h3>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-gold hover:bg-gold/5 transition-colors text-left">
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                            </svg>
                                            <span className="text-gray-700 font-medium">Add New Project</span>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('analytics')}
                                        className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gold mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                            </svg>
                                            <span className="text-gray-700 font-medium">View Analytics</span>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('clients')}
                                        className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gold mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                                            </svg>
                                            <span className="text-gray-700 font-medium">Manage Clients</span>
                                        </div>
                                    </button>

                                    <button
                                        onClick={() => setActiveTab('settings')}
                                        className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
                                    >
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-gold mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            </svg>
                                            <span className="text-gray-700 font-medium">Settings</span>
                                        </div>
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}

                    {/* Add other tab content here - Projects, Clients, Messages, Analytics, Settings */}
                    {activeTab === 'projects' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-semibold text-gray-900">Projects</h2>
                                <Button variant="luxury">
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                    </svg>
                                    Add Project
                                </Button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead>
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200">
                                        {projects.map((project) => (
                                            <tr key={project.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                                                            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                                            </svg>
                                                        </div>
                                                        <div className="text-sm font-medium text-gray-900">{project.title}</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${project.category === 'Residential' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                                                        }`}>
                                                        {project.category}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${project.status === 'Design Phase' ? 'bg-blue-100 text-blue-800' :
                                                            project.status === 'Construction' ? 'bg-orange-100 text-orange-800' :
                                                                project.status === 'Final Touches' ? 'bg-green-100 text-green-800' :
                                                                    'bg-gray-100 text-gray-800'
                                                        }`}>
                                                        {project.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                                                            <div
                                                                className="bg-gold h-2 rounded-full transition-all duration-500"
                                                                data-progress={project.progress}
                                                                style={{ width: `${project.progress}%` }}
                                                            ></div>
                                                        </div>
                                                        <span className="text-sm text-gray-700">{project.progress}%</span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{project.client}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{project.date}</td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                    <button className="text-gold hover:text-gold/80 mr-4">View</button>
                                                    <button className="text-gray-500 hover:text-gray-700">Edit</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Add other tabs content similarly */}
                    {activeTab === 'clients' && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-semibold text-gray-900">Clients</h2>
                                <Button variant="luxury">
                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                                    </svg>
                                    Add Client
                                </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {clients.map((client) => (
                                    <div key={client.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                                        <div className="flex items-center mb-4">
                                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mr-4">
                                                <span className="text-gray-600 font-medium">
                                                    {client.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{client.name}</h3>
                                                <p className="text-sm text-gray-500">{client.projects} project{client.projects !== 1 ? 's' : ''}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center">
                                                <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                                </svg>
                                                <span className="text-sm text-gray-600">{client.email}</span>
                                            </div>
                                            <div className="flex items-center">
                                                <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                                </svg>
                                                <span className="text-sm text-gray-600">{client.phone}</span>
                                            </div>
                                            <div className="flex items-center">
                                                <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                                </svg>
                                                <span className="text-sm text-gray-600">Last contact: {client.lastContact}</span>
                                            </div>
                                        </div>

                                        <div className="flex space-x-2 pt-4 border-t border-gray-100">
                                            <Button variant="luxury" size="sm" className="flex-1">
                                                View Details
                                            </Button>
                                            <button
                                                className="text-gray-500 hover:text-gray-700 text-sm py-2 px-3 rounded-md hover:bg-gray-50 transition-colors"
                                                aria-label="Edit client"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other tabs */}
                    {(activeTab === 'messages' || activeTab === 'analytics' || activeTab === 'settings') && (
                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6 capitalize">{activeTab}</h2>
                            <div className="text-center py-12">
                                <p className="text-gray-500">This section is under development.</p>
                                <p className="text-sm text-gray-400 mt-2">Full {activeTab} functionality will be available soon.</p>
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    )
}
