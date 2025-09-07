"use client";
import { useEffect, useState } from "react";
import NewProject from "./NewProject";
import { useDeleteProject, useProjectsFetch } from "@/hooks/use-project";
import EditProject from "./EditProject";

export default function Projects() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const {data:project}=useProjectsFetch()
  const[searchData,setSearchData]=useState("")
  
  const handleProjectSuccess = () => {
    // Refresh projects list here
    console.log('Project created successfully');
  };
  const filteredProject = project?.filter((a) => 
    a.name.toLowerCase().includes(searchData.toLowerCase()) ||
    a.description.toLowerCase().includes(searchData.toLowerCase())
  )
  const delProject=useDeleteProject()

  const deleteProject= async(id:string)=>{
    try {
      await delProject.mutateAsync(id)
      alert('Project deleted successfully!')
    } catch (error) {
      alert('Failed to delete project')
    }
  }
  return (
    <div className="flex-1 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-4">Projects</h2>
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <input
            onChange={(e)=>setSearchData(e.target.value)}
              type="text"
              placeholder="Search projects..."
              className="w-full px-4 py-2 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button 
            onClick={() => setIsDialogOpen(true)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 font-semibold flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Project</span>
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {
          (searchData ? filteredProject : project)?.map((a) => (
            <div key={a.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div className="flex space-x-2">
                  <EditProject project={a} />
                 
                  <button className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                  onClick={()=>deleteProject(a.id)}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{a.name}</h3>
              <p className="text-gray-300 mb-4">{a.description}</p>
              <div className="flex items-center space-x-1 text-sm text-gray-400">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>{a.status}</span>
              </div>
            </div>
          ))
        }
      
      </div>
      <NewProject 
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSuccess={handleProjectSuccess}
      />
    </div>
  );
}