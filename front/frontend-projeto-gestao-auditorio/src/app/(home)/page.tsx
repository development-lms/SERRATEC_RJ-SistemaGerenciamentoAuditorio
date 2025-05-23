import Image from "next/image"
import Link from "next/link"
import {
    Building2,
    Users,
    MonitorSmartphone,
    MapPin,
    Headphones,
    Bell,
    User,
    Settings,
    ChevronRight,
    Calendar,
    FileText,
    Download,
} from "lucide-react"

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            {/* Fixed Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2">
                            <Image src="/assets/logo.svg" alt="Logo" width={120} height={40} className="h-10 w-auto" />
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center justify-center gap-6">
                        <Link
                            href="/client-service"
                            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-teal-600 transition-colors"
                        >
                            <Users size={18} />
                            Client Service
                        </Link>
                        <Link
                            href="/register"
                            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-teal-600 transition-colors"
                        >
                            <FileText size={18} />
                            Register Collaborator
                        </Link>
                        <Link
                            href="/contact"
                            className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
                        >
                            Contact Us <ChevronRight size={16} />
                        </Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
                            <Bell size={20} />
                        </button>
                        <button className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors">
                            <Settings size={20} />
                        </button>
                        <Link
                            href="/login"
                            className="flex items-center gap-2 rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                            <User size={16} />
                            Login
                        </Link>
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {/* Feature Icons */}
                <section className="border-b py-6 text-center">
                    <div className="container">
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6">
                            {[
                                { icon: <Building2 className="h-6 w-6" />, label: "Auditoriums" },
                                { icon: <Users className="h-6 w-6" />, label: "Coworking" },
                                { icon: <MonitorSmartphone className="h-6 w-6" />, label: "Meeting Rooms" },
                                { icon: <Users className="h-6 w-6" />, label: "Associate" },
                                { icon: <MapPin className="h-6 w-6" />, label: "Locations" },
                                { icon: <Headphones className="h-6 w-6" />, label: "Contact" },
                            ].map((item, i) => (
                                <div
                                    key={i}
                                    className="group flex flex-col items-center gap-2 p-3 text-center hover:cursor-pointer"
                                    data-tooltip-content={`View our ${item.label}`}
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-700 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                                        {item.icon}
                                    </div>
                                    <span className="text-sm font-medium">{item.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Hero Section */}
                <section className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20 z-10"></div>
                    <Image
                        src="/office-imagem.svg"
                        alt="Modern workspace"
                        width={1920}
                        height={600}
                        className="h-[500px] w-full object-cover"
                    />
                    <div className="absolute inset-0 z-20 flex items-center">
                        <div className="container">
                            <h1 className="max-w-3xl mx-auto text-center text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                                Workspace solutions designed for your success
                            </h1>
                            <div className="mt-8 text-center">
                                <Link
                                    href="/get-started"
                                    className="inline-flex items-center gap-2 rounded-md bg-teal-500 px-6 py-3 text-base font-medium text-white shadow-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-all duration-200 transform hover:-translate-y-1"
                                >
                                    Get Started
                                    <ChevronRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Feature Cards */}
                <section className="py-16 bg-gray-50">
                    <div className="container">
                        <div className="grid gap-8 md:grid-cols-3">
                            {[
                                {
                                    icon: <Headphones className="h-8 w-8" />,
                                    title: "Talk to Us",
                                    description: "Connect with our specialists at any time for personalized assistance.",
                                },
                                {
                                    icon: <MonitorSmartphone className="h-8 w-8" />,
                                    title: "Our Solutions",
                                    description: "Explore all our products and services designed to enhance your work experience.",
                                },
                                {
                                    icon: <Calendar className="h-8 w-8" />,
                                    title: "Reserve a Space",
                                    description: "Book auditoriums, meeting rooms, and daily office spaces with ease.",
                                },
                            ].map((card, i) => (
                                <div
                                    key={i}
                                    className="group relative overflow-hidden rounded-lg bg-white p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                                >
                                    <div className="absolute top-0 left-0 h-1 w-full bg-teal-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-600 mx-auto">
                                        {card.icon}
                                    </div>
                                    <h3 className="mb-2 text-xl font-semibold text-center">{card.title}</h3>
                                    <p className="text-gray-600 text-center">{card.description}</p>
                                    <div className="mt-4 text-center">
                                        <Link
                                            href={`/${card.title.toLowerCase().replace(/\s+/g, "-")}`}
                                            className="inline-flex items-center text-sm font-medium text-teal-600 hover:text-teal-700"
                                        >
                                            Learn more <ChevronRight size={16} className="ml-1" />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Content Cards */}
                <section className="py-16">
                    <div className="container">
                        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight">Workspaces designed for your needs</h2>
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    icon: <Building2 />,
                                    title: "Configure Your Workspace",
                                    description: "Personalize your work experience with customizable options.",
                                },
                                {
                                    icon: <Users />,
                                    title: "Become an Associate",
                                    description: "Get unlimited access to all our available spaces and exclusive benefits.",
                                },
                                {
                                    icon: <Download />,
                                    title: "Discover Our App",
                                    description: "Download our application and enjoy exclusive advantages.",
                                },
                            ].map((card, i) => (
                                <div
                                    key={i}
                                    className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all duration-300"
                                >
                                    <div className="flex items-center justify-center gap-4 border-b border-gray-100 bg-teal-500 p-4 text-white">
                                        <div className="rounded-full bg-white/20 p-2">{card.icon}</div>
                                        <h3 className="text-lg font-medium">{card.title}</h3>
                                    </div>
                                    <div className="p-6">
                                        <p className="text-gray-600 text-center">{card.description}</p>
                                        <div className="mt-4 text-center">
                                            <Link
                                                href={`/${card.title.toLowerCase().replace(/\s+/g, "-")}`}
                                                className="inline-flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-200 transition-colors"
                                            >
                                                Learn more <ChevronRight size={16} className="ml-1" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white">
                <div className="container py-12">
                    <div className="grid gap-8 md:grid-cols-4">
                        <div>
                            <Image src="/assets/logo.svg" alt="Logo" width={120} height={40} className="h-10 w-auto mx-auto" />
                            <p className="mt-4 text-gray-400 text-center">Providing premium workspace solutions since 2002.</p>
                        </div>
                        <div>
                            <h4 className="mb-4 text-lg font-medium text-center">About</h4>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                                        About the Site
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/companies" className="text-gray-400 hover:text-white transition-colors">
                                        Companies
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/careers" className="text-gray-400 hover:text-white transition-colors">
                                        Work With Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                                        Terms of Use
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 text-lg font-medium text-center">Organizers</h4>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="/demo" className="text-gray-400 hover:text-white transition-colors">
                                        Request Demo
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/plans" className="text-gray-400 hover:text-white transition-colors">
                                        Plans
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/consultant" className="text-gray-400 hover:text-white transition-colors">
                                        Consultant
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="mb-4 text-lg font-medium text-center">Contact</h4>
                            <ul className="space-y-2">
                                <li>
                                    <Link href="/email" className="text-gray-400 hover:text-white transition-colors">
                                        Send an Email
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/owner" className="text-gray-400 hover:text-white transition-colors">
                                        Owner
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/help" className="text-gray-400 hover:text-white transition-colors">
                                        Help
                                    </Link>
                                </li>
                            </ul>
                            <div className="mt-4 flex justify-center space-x-4">
                                {["twitter", "facebook", "instagram", "linkedin"].map((social) => (
                                    <Link
                                        key={social}
                                        href={`/${social}`}
                                        className="rounded-full bg-gray-800 p-2 text-gray-400 hover:bg-teal-500 hover:text-white transition-colors"
                                    >
                                        <span className="sr-only">{social}</span>
                                        <div className="h-5 w-5"></div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="mt-12 border-t border-gray-800 pt-8 text-sm text-gray-400 text-center">
                        <div className="flex flex-col justify-center items-center gap-4 md:flex-row">
                            <p>© 2025 Company. All rights reserved.</p>
                            <div className="flex gap-4">
                                <Link href="/privacy" className="hover:text-white transition-colors">
                                    Privacy Policy
                                </Link>
                                <Link href="/cookies" className="hover:text-white transition-colors">
                                    Cookie Policy
                                </Link>
                                <Link href="/settings" className="hover:text-white transition-colors">
                                    Cookie Settings
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
