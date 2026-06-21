import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    
  return (
    <div className='text-center my-10 bg-gray-800 text-white p-6 text-2xl flex flex-col items-center justify-center gap-6 rounded-2xl shadow-xl max-w-md mx-auto border border-gray-700'>
        <h2 className='text-3xl font-semibold text-orange-500'>Github Profile</h2>
        <div className='font-medium'>Followers: <span className='text-orange-400 font-bold'>{data?.followers ?? 0}</span></div>
        {data?.avatar_url && (
            <img className='rounded-full border-4 border-orange-600 shadow-lg hover:scale-105 transition-transform duration-300' src={data.avatar_url} alt="Github Avatar" width={200} />
        )}
        <div className='text-sm text-gray-400'>@{data?.login || 'kshitij1110'}</div>
    </div>
  ) 
}

export default Github

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/kshitij1110')
    if (!response.ok) {
        throw new Error('Failed to fetch Github user details')
    }
    return response.json()
}
