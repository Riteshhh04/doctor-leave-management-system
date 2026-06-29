import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, Department } from '../../types';
import { DEPARTMENTS_LIST } from '../../data/mockData';
import {
  Users,
  UserPlus,
  Search,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  X,
  Plus
} from 'lucide-react';

export const DoctorManagement: React.FC = () => {
  const { doctors, addDoctor, updateDoctor, deleteDoctor, toggleDoctorStatus } = useApp();

  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  // Form state for adding/editing
  const [name, setName] = useState('');
  const [department, setDepartment] = useState<Department>('Cardiology');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [password, setPassword] = useState('password123');

  const openAddModal = () => {
    setName('');
    setDepartment('Cardiology');
    setEmail('');
    setMobile('');
    setJoiningDate(new Date().toISOString().split('T')[0]);
    setPassword('password123');
    setEditingDoctor(null);
    setShowAddModal(true);
  };

  const openEditModal = (doc: Doctor) => {
    setName(doc.name);
    setDepartment(doc.department);
    setEmail(doc.email);
    setMobile(doc.mobile);
    setJoiningDate(doc.joiningDate);
    setPassword(doc.password || 'password123');
    setEditingDoctor(doc);
    setShowAddModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    if (editingDoctor) {
      updateDoctor(editingDoctor.id, {
        name,
        department,
        email,
        mobile,
        joiningDate,
        password
      });
    } else {
      addDoctor({
        name,
        department,
        email,
        mobile,
        joiningDate,
        password,
        status: 'Active',
        leaveBalance: {
          'Casual Leave (CL)': 12,
          'Sick Leave (SL)': 10,
          'Emergency Leave': 5,
          'Half Day Leave': 8,
          'Compensatory Off': 4,
        }
      });
    }

    setShowAddModal(false);
  };

  const filteredDoctors = doctors.filter((doc: Doctor) => {
    const matchesDept = selectedDept === 'All' || doc.department === selectedDept;
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.id.toLowerCase().includes(search.toLowerCase()) ||
      doc.email.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Doctor Management</h2>
            <p className="text-xs text-slate-500 font-medium">Add, edit, delete, and control account activation</p>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="px-5 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-xs font-extrabold shadow transition cursor-pointer flex items-center justify-center shrink-0"
        >
          <UserPlus className="w-4 h-4 mr-2" /> Add New Doctor
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID (e.g. DOC101), or email..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
            <span className="text-xs font-bold text-slate-500 shrink-0">Department:</span>
            <button
              onClick={() => setSelectedDept('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shrink-0 ${
                selectedDept === 'All' ? 'bg-teal-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Depts ({doctors.length})
            </button>
            {DEPARTMENTS_LIST.map((dept) => {
              const count = doctors.filter((d) => d.department === dept).length;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer shrink-0 ${
                    selectedDept === dept ? 'bg-teal-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {dept} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Doctor List Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredDoctors.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            No doctor records matching your search and department filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Doctor ID & Profile</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Contact Info</th>
                  <th className="py-3.5 px-4">Joining Date</th>
                  <th className="py-3.5 px-4">Status & Access</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredDoctors.map((doc: Doctor) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-teal-500 flex items-center justify-center font-extrabold text-teal-800 overflow-hidden shrink-0">
                          {doc.avatar ? (
                            <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover" />
                          ) : (
                            doc.name.charAt(0)
                          )}
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900 text-sm">{doc.name}</p>
                          <span className="inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-mono font-bold mt-0.5">
                            {doc.id}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4 font-bold text-teal-800 whitespace-nowrap">
                      {doc.department}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="text-slate-800 font-semibold">{doc.email}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{doc.mobile}</p>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap font-semibold">
                      {doc.joiningDate}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleDoctorStatus(doc.id)}
                        className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer flex items-center ${
                          doc.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                        }`}
                        title="Click to Activate/Deactivate"
                      >
                        {doc.status === 'Active' ? (
                          <CheckCircle className="w-3 h-3 mr-1" />
                        ) : (
                          <XCircle className="w-3 h-3 mr-1" />
                        )}
                        {doc.status}
                      </button>
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => openEditModal(doc)}
                          className="p-2 hover:bg-teal-50 text-slate-500 hover:text-teal-700 rounded-lg transition"
                          title="Edit Doctor Details"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${doc.name}?`)) {
                              deleteDoctor(doc.id);
                            }
                          }}
                          className="p-2 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg transition"
                          title="Delete Doctor"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-teal-700 to-emerald-700 text-white flex items-center justify-between">
              <h3 className="text-base font-extrabold">
                {editingDoctor ? 'Edit Doctor Details' : 'Add New Hospital Doctor'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Full Name with Title
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Emily Richards (MD)"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as Department)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  >
                    {DEPARTMENTS_LIST.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    required
                    value={joiningDate}
                    onChange={(e) => setJoiningDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@hospital.org"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Login Password (Encrypted simulation)
                </label>
                <input
                  type="text"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-5 py-2.5 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-xl text-xs font-extrabold shadow transition cursor-pointer flex items-center"
                >
                  <Plus className="w-4 h-4 mr-1" /> {editingDoctor ? 'Save Changes' : 'Add Doctor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
