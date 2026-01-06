import React, { useState, useEffect } from 'react';
import { Truck, Package, ShieldCheck, Activity, AlertCircle, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
    const [events, setEvents] = useState([
        { id: 1, type: 'ORDER_PLACED', message: 'Order #ORD-9912 placed for LAPTOP-PRO', timestamp: new Date().toLocaleTimeString(), status: 'SUCCESS' },
        { id: 2, type: 'STOCK_UPDATED', message: 'Inventory updated for LAPTOP-PRO: 45 units remaining', timestamp: new Date().toLocaleTimeString(), status: 'SUCCESS' },
        { id: 3, type: 'RETRY_LOG', message: 'Inventory check failed for TABLET-Z. Attempt 1/4', timestamp: new Date().toLocaleTimeString(), status: 'WARNING' },
        { id: 4, type: 'DLT_ALERT', message: 'Critical failure: Event moved to Dead Letter Topic', timestamp: new Date().toLocaleTimeString(), status: 'ERROR' },
    ]);

    const stats = [
        { label: 'Total Orders', value: '1,284', icon: Truck, color: 'text-blue-400' },
        { label: 'Stock items', value: '3,420', icon: Package, color: 'text-emerald-400' },
        { label: 'Resilience Index', value: '99.9%', icon: ShieldCheck, color: 'text-purple-400' },
        { label: 'System Load', value: '24%', icon: Activity, color: 'text-amber-400' },
    ];

    return (
        <div className="min-h-screen p-8 bg-slate-950 text-slate-200">
            <header className="mb-10 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        Logistics Mesh Portal
                    </h1>
                    <p className="text-slate-400 mt-2">Production Operations Dashboard • Real-time Monitoring</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-lg flex items-center gap-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        <span className="text-sm font-medium">Kafka Cluster: Online</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">{stat.label}</p>
                                <h3 className="text-3xl font-bold mt-1">{stat.value}</h3>
                            </div>
                            <stat.icon className={`${stat.color} w-6 h-6`} />
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                    <div className="p-6 border-bottom border-slate-800 flex justify-between items-center bg-slate-900/50">
                        <div className="flex items-center gap-2">
                            <Terminal className="text-blue-400 w-5 h-5" />
                            <h2 className="font-bold text-lg">System Event Stream (Live)</h2>
                        </div>
                    </div>
                    <div className="p-4 h-[500px] overflow-y-auto space-y-3 font-mono text-sm">
                        <AnimatePresence>
                            {events.map((event) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    key={event.id}
                                    className={`p-3 rounded-lg border flex items-center gap-4 ${event.status === 'ERROR' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                                            event.status === 'WARNING' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                                                'bg-slate-800/50 border-slate-700/50 text-slate-300'
                                        }`}
                                >
                                    <span className="text-slate-600">[{event.timestamp}]</span>
                                    <span className="font-bold min-w-[120px]">{event.type}</span>
                                    <span className="flex-1">➔ {event.message}</span>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                    <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <AlertCircle className="text-emerald-400 w-5 h-5" />
                        Infrastructure Health
                    </h2>
                    <div className="space-y-6">
                        {['Gateway', 'Order Service', 'Inventory', 'MySQL Nodes'].map((service, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-400">{service}</span>
                                    <span className="text-emerald-400 font-medium">Uptime: 99.9%</span>
                                </div>
                                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-full"></div>
                                </div>
                            </div>
                        ))}
                        <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                            <p className="text-sm text-emerald-400 leading-relaxed font-medium">
                                System architecture optimized for horizontal scaling. Flyway migrations verified for v1.2.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
