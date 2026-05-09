import React from "react";
import { useNavigate } from "react-router-dom";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, CardBody, Typography, List, Button } from "@material-tailwind/react";
import aceLogo from "../../assets/ace.png";
import Footer from "../Footer";

export default function MissionVisionPanel() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen w-full relative flex flex-col">
            <div
                className="absolute inset-0 z-0 fixed"
                style={{
                    background: 'radial-gradient(circle at center, #1e40af 0%, #0f172a 100%)',
                    height: '100%',
                    width: '100%'
                }}
            ></div>

            <div className="relative z-10 flex flex-col flex-grow w-full">
                <main className="flex-1 flex justify-center items-center p-4 sm:p-6 md:p-12">
                    <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                        <div className="lg:col-span-1 flex flex-col gap-4 sm:gap-6">
                            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 flex justify-center items-center shadow-xl">
                                <img src={aceLogo} alt="HireSphere Logo" className="h-24 sm:h-32 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform duration-500" />
                            </div>

                            <Card className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 shadow-xl rounded-xl sm:rounded-2xl overflow-hidden hover:border-blue-400/50 transition-colors duration-300">
                                <CardBody className="p-4 sm:p-6">
                                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 border-b border-white/10 pb-2">
                                        <div className="w-1 h-6 sm:h-8 bg-blue-400 rounded-full"></div>
                                        <Typography variant="h4" className="font-bold uppercase tracking-wider text-white text-base sm:text-lg md:text-xl">
                                            PROJECT PROPOSAL
                                        </Typography>
                                    </div>
                                    <List className="text-left space-y-3 sm:space-y-4 text-gray-200 font-normal text-sm sm:text-base">
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">•</span>
                                            <p>To develop a web-based job portal that streamlines the hiring process by connecting applicants directly with available job opportunities.</p>
                                        </div>
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">•</span>
                                            <p>To provide administrators with a centralized dashboard for managing job postings, reviewing applications, and making data-driven hiring decisions.</p>
                                        </div>
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">•</span>
                                            <p>To empower underserved communities, out-of-school youth, and job seekers by giving them accessible and equal access to employment opportunities.</p>
                                        </div>
                                    </List>
                                </CardBody>
                            </Card>

                            <Card className="flex-1 bg-white/10 backdrop-blur-md border border-white/10 shadow-xl rounded-xl sm:rounded-2xl overflow-hidden hover:border-blue-400/50 transition-colors duration-300">
                                <CardBody className="p-4 sm:p-6">
                                    <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 border-b border-white/10 pb-2">
                                        <div className="w-1 h-6 sm:h-8 bg-blue-400 rounded-full"></div>
                                        <Typography variant="h4" className="font-bold uppercase tracking-wider text-white text-base sm:text-lg md:text-xl">
                                            SOP
                                        </Typography>
                                    </div>
                                    <List className="text-left space-y-3 sm:space-y-4 text-gray-200 font-normal text-sm sm:text-base">
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">1.</span>
                                            <p>Administrators post available job openings through the admin dashboard, specifying job details, requirements, and available slots.</p>
                                        </div>
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">2.</span>
                                            <p>Applicants browse the public job listings, select a position, and submit their application along with their resume for review.</p>
                                        </div>
                                        <div className="flex gap-2 sm:gap-3">
                                            <span className="text-blue-400 mt-1 flex-shrink-0">3.</span>
                                            <p>Administrators review submitted applications, evaluate applicant qualifications, and approve or reject candidates with documented remarks.</p>
                                        </div>
                                    </List>
                                </CardBody>
                            </Card>
                        </div>

                        <div className="lg:col-span-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col">
                            <div className="absolute -right-10 sm:-right-20 -bottom-10 sm:-bottom-20 opacity-10 pointer-events-none hidden md:block">
                                <img src={aceLogo} alt="Watermark" className="h-[300px] sm:h-[400px] md:h-[500px] w-[300px] sm:w-[400px] md:w-[500px] grayscale" />
                            </div>

                            <div className="relative z-10">
                                <Typography variant="h3" className="font-extrabold uppercase text-left tracking-wide text-white mb-4 sm:mb-6 md:mb-8 border-l-4 border-blue-400 pl-3 sm:pl-4 text-lg sm:text-xl md:text-2xl">
                                    SYSTEM <span className="text-blue-400">FEATURES</span>
                                </Typography>

                                <div className="text-white/90 leading-relaxed text-sm sm:text-base">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-white/20">
                                                    <th className="py-2 sm:py-3 pr-3 sm:pr-4 text-blue-400 font-bold text-xs sm:text-sm uppercase tracking-wider">Feature</th>
                                                    <th className="py-2 sm:py-3 pr-3 sm:pr-4 text-blue-400 font-bold text-xs sm:text-sm uppercase tracking-wider">Component</th>
                                                    <th className="py-2 sm:py-3 text-blue-400 font-bold text-xs sm:text-sm uppercase tracking-wider">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-white/80 text-xs sm:text-sm">
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Admin Login</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">/admin-login</td>
                                                    <td className="py-2 sm:py-3">Secure authentication gateway for administrators to access the system dashboard</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">View Applications</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">UserApplications.js</td>
                                                    <td className="py-2 sm:py-3">Displays all submitted job applications in a centralized interface</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Application Details</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">/application-info/:id</td>
                                                    <td className="py-2 sm:py-3">Shows complete and detailed information of a selected applicant</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Manage Jobs</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">AdminJobListings.js</td>
                                                    <td className="py-2 sm:py-3">Allows administrators to create, update, and delete job postings</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Decision Making</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">ApplicationInfo.js</td>
                                                    <td className="py-2 sm:py-3">Enables approval or rejection of applications with admin notes and remarks</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Soft Delete (Trash)</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">TrashBin.js</td>
                                                    <td className="py-2 sm:py-3">Moves deleted applications into a temporary storage (recoverable)</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Restore from Trash</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">TrashBin.js</td>
                                                    <td className="py-2 sm:py-3">Restores previously deleted applications back to active records</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Permanent Delete</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">TrashBin.js</td>
                                                    <td className="py-2 sm:py-3">Permanently removes applications from the system database</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Feedback Reports</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">FeedbackReports.js</td>
                                                    <td className="py-2 sm:py-3">Displays user feedback submitted through the contact or support page</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Admin Sidebar</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">AdminSidebar.js</td>
                                                    <td className="py-2 sm:py-3">Provides navigation links within the admin dashboard</td>
                                                </tr>
                                                <tr className="border-b border-white/10 hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Session Management</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">adminSessionService.js</td>
                                                    <td className="py-2 sm:py-3">Handles login sessions, auto-logout, and inactivity timeout security</td>
                                                </tr>
                                                <tr className="hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">Protected Routes</td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">ProtectedAdminRoute.js</td>
                                                    <td className="py-2 sm:py-3">Restricts access to admin pages for unauthorized or non-admin users</td>
                                                </tr>
                                                <tr className="hover:bg-white/5 transition-colors">
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-semibold text-white">A.I Assisted </td>
                                                    <td className="py-2 sm:py-3 pr-3 sm:pr-4 font-mono text-blue-300 text-xs">Adminside(Still development)</td>
                                                    <td className="py-2 sm:py-3">AI-assisted feature that helps managers evaluate, rank, and identify the most suitable applicants by analyzing submitted qualifications and supporting data-driven hiring decisions.</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </div>
    );
}
