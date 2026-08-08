'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { User, Shield, Mail, Key, LogOut, CheckCircle2 } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [successMsg, setSuccessMsg] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      alert('New passwords do not match.');
      return;
    }
    setSuccessMsg('Password updated successfully!');
    setTimeout(() => {
      setShowPasswordModal(false);
      setSuccessMsg('');
      setPasswords({ current: '', next: '', confirm: '' });
    }, 1500);
  };

  return (
    <div className="space-y-5 max-w-lg mx-auto animate-fade-in">
      {/* Profile Card */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-6 shadow-xs text-center space-y-4">
        <div className="w-20 h-20 mx-auto rounded-full bg-[hsl(348,83%,28%)] text-white text-2xl font-black flex items-center justify-center border-4 border-red-50 shadow-md">
          {currentUser.full_name.split(' ').map(n => n[0]).join('')}
        </div>

        <div>
          <h2 className="text-base font-extrabold text-gray-900">{currentUser.full_name}</h2>
          <span className="inline-block mt-1 text-xs font-bold uppercase px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
            Role: {currentUser.role}
          </span>
        </div>

        <div className="bg-gray-50 border border-gray-200/60 rounded-xl p-4 text-left space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Email Address</span>
            <span className="font-semibold text-gray-900 font-mono">{currentUser.email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">{currentUser.role === 'teacher' ? 'Designation' : 'Student Roll #'}</span>
            <span className="font-semibold text-gray-900 font-mono">{currentUser.student_number || currentUser.designation}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Department</span>
            <span className="font-semibold text-gray-900">Computer Science</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={() => setShowPasswordModal(true)}
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
          >
            <Key className="w-4 h-4" /> Change Password
          </button>
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Key className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Update Account Password
            </h3>

            {successMsg ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {successMsg}
              </div>
            ) : (
              <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Current Password</label>
                  <input
                    type="password"
                    required
                    value={passwords.current}
                    onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={passwords.next}
                    onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={passwords.confirm}
                    onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
