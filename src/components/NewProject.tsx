"use client";
import { useAuth } from "@/hooks/use-auth";
import { useCreateProject } from "@/hooks/use-project";
import { useState } from "react";

interface NewProjectProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}


export default function NewProject({ isOpen, onClose, onSuccess }: NewProjectProps) {
      const {user}=useAuth()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "",
    userId:user?.id
  });

  
const createProject=useCreateProject()
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try{
        await createProject.mutateAsync(formData)
        alert('Project created successfully!')
        setFormData({ name: "", description: "", status: "",userId:"" });
        onClose();
        onSuccess();
    }catch(err){
        alert('Failed to create project')
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 w-full max-w-md border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Add New Project</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Project Name</label>
            <input
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              type="text"
              placeholder="Enter project name"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter project description"
              rows={4}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
              required
            >
              <option value="" className="bg-gray-800">Select status</option>
              <option value="bug" className="bg-gray-800">Bug</option>
              <option value="task" className="bg-gray-800">Task</option>
              <option value="ongoing" className="bg-gray-800">Ongoing</option>
              <option value="planning" className="bg-gray-800">Planning</option>
              <option value="completed" className="bg-gray-800">Completed</option>
              <option value="on-hold" className="bg-gray-800">On Hold</option>
            </select>
          </div>

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-white/20 text-gray-300 rounded-xl hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}