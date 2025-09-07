"use client"
import { useFetchSingleProject, useUpdateProject } from '@/hooks/use-project'
import React, { ReactNode, useState } from 'react'
export interface projectProps{
    id:string;
    name:string;
    description:string;
    status:string;
    userId:string

}
function EditProject({project}:{project:projectProps}) {
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    
    const [formData, setFormData] = useState({
       
        name: project?.name,
        description:project?.description,
        status: project?.status,
        userId:project?.userId
    })
    const id=project.id
  
const updateProject=useUpdateProject()
 const handlesubmit=async(e:React.FormEvent)=>{
    e.preventDefault()
    try {
        await updateProject.mutateAsync({id, data: formData})
        alert('Project updated successfully!')
        setIsDialogOpen(false)
    } catch (error) {
        alert('Failed to update project')
    }
}
    
    return (
        <>
            <button 
                onClick={() => setIsDialogOpen(true)}
                className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
            >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            </button>

            {/* Dialog */}
            {isDialogOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-black rounded-3xl p-8 w-full max-w-md border border-white/20">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">Edit Project</h2>
                            <button
                                onClick={() => setIsDialogOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form className="space-y-6" onSubmit={handlesubmit}>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Project Name</label>
                                <input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    type="text"
                                    placeholder="Enter project name"
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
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
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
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
                                    onClick={() => setIsDialogOpen(false)}
                                    className="flex-1 px-6 py-3 border border-white/20 text-gray-300 rounded-xl hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold"
                                >
                                    Update
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default EditProject