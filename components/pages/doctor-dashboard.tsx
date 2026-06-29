"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  FileText,
  AlertCircle,
  ArrowRight,
} from "lucide-react";

interface User {
  id: string;
  email: string;
  name?: string;
  role?: string;
  image?: string;
  emailVerified: boolean;
}

interface DoctorDashboardProps {
  user: User;
}

export default function DoctorDashboard({ user }: DoctorDashboardProps) {
  const [stats, setStats] = useState({
    totalLeaves: 0,
    pendingRequests: 0,
    approvedLeaves: 0,
    daysUsed: 0,
  });

  useEffect(() => {
    // Load stats from database
    // This would be replaced with actual server actions
    setStats({
      totalLeaves: 20,
      pendingRequests: 2,
      approvedLeaves: 5,
      daysUsed: 8,
    });
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name || "Doctor"}</h2>
        <p className="text-blue-100">Manage your leaves and attendance efficiently</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          icon={<Calendar className="w-6 h-6" />}
          label="Total Leave Quota"
          value={stats.totalLeaves}
          color="bg-blue-50"
          iconColor="text-blue-600"
        />
        <StatCard
          icon={<Clock className="w-6 h-6" />}
          label="Pending Requests"
          value={stats.pendingRequests}
          color="bg-yellow-50"
          iconColor="text-yellow-600"
        />
        <StatCard
          icon={<FileText className="w-6 h-6" />}
          label="Approved Leaves"
          value={stats.approvedLeaves}
          color="bg-green-50"
          iconColor="text-green-600"
        />
        <StatCard
          icon={<AlertCircle className="w-6 h-6" />}
          label="Days Used"
          value={stats.daysUsed}
          color="bg-red-50"
          iconColor="text-red-600"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-gray-900">Apply for Leave</span>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </button>
          <button className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <div className="flex items-center space-x-3">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="font-medium text-gray-900">View Leave History</span>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {/* This would be populated from database */}
          <div className="flex items-center justify-between p-4 border-l-4 border-blue-400 bg-blue-50">
            <div>
              <p className="font-medium text-gray-900">Leave Request Approved</p>
              <p className="text-sm text-gray-600">Summer vacation - Jun 15-30</p>
            </div>
            <span className="text-xs text-gray-500">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
  iconColor: string;
}

function StatCard({
  icon,
  label,
  value,
  color,
  iconColor,
}: StatCardProps) {
  return (
    <div className={`${color} rounded-lg p-6`}>
      <div className={`${iconColor} mb-2`}>{icon}</div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
