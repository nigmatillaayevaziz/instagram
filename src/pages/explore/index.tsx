// // pages/explore — kashf qilish gridi (placeholder)

// export default function ExplorePage() {
//   return (
//     <div className="py-6">
//       <h2 className="mb-4 text-lg font-semibold">Kashf qilish</h2>
//       <div className="grid grid-cols-3 gap-1 sm:gap-2">
//         {Array.from({ length: 12 }).map((_, i) => (
//           <div key={i} className="aspect-square rounded bg-gray-200" />
//         ))}
//       </div>
//     </div>
//   )
// }





// import { useNavigate } from 'react-router-dom';
// import { PATHS } from '@/shared/config/routes';

// export default function ExplorePage() {
//   const navigate = useNavigate();

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* Search input - bosilganda SearchPage ga o'tadi */}
//       <div className="bg-[#0d0f12] px-8 py-5 flex justify-center">
//         <div
//           onClick={() => navigate(PATHS.SEARCH)}
//           className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px] cursor-text"
//         >
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <span className="text-[14.5px] text-[#a8a8a8]">Search</span>
//         </div>
//       </div>

//       {/* Grid */}
//       <div className="px-19.5">
//         <div className="grid grid-cols-3 gap-[1px]">
//           {Array.from({ length: 12 }).map((_, i) => {
//             const colIndex = i % 3;
//             let roundedClass = '';
//             if (colIndex === 0) roundedClass = 'rounded-l-[5px]';
//             else if (colIndex === 2) roundedClass = 'rounded-r-[5px]';

//             return (
//               <div
//                 key={i}
//                 className={`relative w-full h-[400px] cursor-pointer bg-[#262626] hover:opacity-90 transition-opacity ${roundedClass}`}
//               >
//                 <div className="absolute right-2 top-2">
//                   <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
//                     <path d="M5 3l14 9-14 9V3z" />
//                   </svg>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//     </div>
//   );
// }















import { useNavigate } from 'react-router-dom'

import { PATHS } from '@/shared/config/routes'
export default function ExplorePage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white">

      {/* Search input - bosilganda SearchPage ga o'tadi */}
      <div className="flex justify-center bg-[#0d0f12] px-8 py-5">
        <div
          onClick={() => navigate(PATHS.SEARCH)}
          className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px] cursor-text"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          <span className="text-[14.5px] text-[#a8a8a8]">Search</span>
        </div>
      </div>

      {/* Grid */}
      <div className="px-[78px]">
        <div className="grid grid-cols-3 gap-[1px]">
          {Array.from({ length: 12 }).map((_, i) => {
            const colIndex = i % 3
            let roundedClass = ''
            if (colIndex === 0) roundedClass = 'rounded-l-[5px]'
            else if (colIndex === 2) roundedClass = 'rounded-r-[5px]'
            return (
              <div
                key={i}
                className={`relative w-full h-[400px] cursor-pointer bg-[#262626] hover:opacity-90 transition-opacity ${roundedClass}`}
              >
                <div className="absolute right-2 top-2">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="white">
                    <path d="M5 3l14 9-14 9V3z" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>

    </div>
  )
}














// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { userApi } from '@/entities/user'
// import { reelsApi } from '@/entities/reels/api/reelsApi'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getFileUrl = (url: any) => {
//   if (!url || typeof url !== 'string' || url.trim() === '') return ''
//   if (url.startsWith('http')) return url
//   return `${BASE_URL}${url}`
// }

// interface SearchUser {
//   _id: string
//   username: string
//   fullName?: string
//   avatar?: string
// }

// interface SearchReel {
//   _id: string
//   video: string | { url: string }
//   thumbnail?: string
//   caption: string
//   likes: number
//   comments: number
//   views: number
//   author: { username: string; avatar?: string }
// }

// export default function SearchPage() {
//   const navigate = useNavigate()

//   const [searchQuery, setSearchQuery] = useState('')
//   const [users, setUsers] = useState<SearchUser[]>([])
//   const [reels, setReels] = useState<SearchReel[]>([])
//   const [searching, setSearching] = useState(false)
//   const [activeTab, setActiveTab] = useState<'users' | 'reels'>('users')

//   // Debounced search
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (searchQuery.trim().length > 0) {
//         handleSearch(searchQuery)
//       } else {
//         setUsers([])
//         setReels([])
//       }
//     }, 300)

//     return () => clearTimeout(timer)
//   }, [searchQuery])

//   const handleSearch = async (query: string) => {
//     setSearching(true)
//     try {
//       // Search users
//       const usersData: any = await userApi.search(query)
//       const usersArray = Array.isArray(usersData) ? usersData : usersData.users || usersData.data || []
//       setUsers(usersArray.slice(0, 12))

//       // Search reels
//       const reelsData: any = await reelsApi.search(query)
//       const reelsArray = Array.isArray(reelsData) ? reelsData : reelsData.reels || reelsData.data || []
//       setReels(reelsArray.slice(0, 12))
//     } catch (err) {
//       console.error('Search xatolik:', err)
//       setUsers([])
//       setReels([])
//     } finally {
//       setSearching(false)
//     }
//   }

//   const getVideoThumbnail = (reel: SearchReel) => {
//     if (reel.thumbnail) return getFileUrl(reel.thumbnail)
//     if (typeof reel.video === 'string') return getFileUrl(reel.video)
//     if (reel.video?.url) return getFileUrl(reel.video.url)
//     return ''
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="max-w-[935px] mx-auto px-4 py-8">
//         {/* Search Box */}
//         <div className="mb-8">
//           <div className="flex items-center gap-2 bg-[#262626] rounded-full px-6 py-3 max-w-[500px]">
//             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//               <circle cx="11" cy="11" r="8"></circle>
//               <path d="m21 21-4.35-4.35"></path>
//             </svg>
//             <input
//               type="text"
//               placeholder="Search users, hashtags, videos..."
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               className="bg-transparent text-[16px] text-white placeholder-[#a8a8a8] outline-none flex-1"
//               autoFocus
//             />
//             {searchQuery && (
//               <button onClick={() => setSearchQuery('')} className="text-[#a8a8a8] hover:text-white transition">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12"></path>
//                 </svg>
//               </button>
//             )}
//           </div>
//         </div>

//         {searchQuery.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-20 text-center">
//             <div className="w-20 h-20 rounded-full bg-[#262626] flex items-center justify-center mb-4">
//               <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <circle cx="11" cy="11" r="8"></circle>
//                 <path d="m21 21-4.35-4.35"></path>
//               </svg>
//             </div>
//             <h3 className="text-[24px] font-bold mb-2">Search for users, videos, and more</h3>
//             <p className="text-[14px] text-[#a8a8a8]">Find creators, reels, and content you love</p>
//           </div>
//         ) : searching ? (
//           <div className="flex justify-center py-10">
//             <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         ) : (
//           <>
//             {/* Tabs */}
//             {(users.length > 0 || reels.length > 0) && (
//               <div className="flex gap-6 mb-8 border-b border-[#2a2a2a]">
//                 <button
//                   onClick={() => setActiveTab('users')}
//                   className={`pb-4 font-semibold text-[14px] transition ${
//                     activeTab === 'users' ? 'text-white border-b-2 border-white' : 'text-[#a8a8a8] hover:text-white'
//                   }`}
//                 >
//                   Users ({users.length})
//                 </button>
//                 <button
//                   onClick={() => setActiveTab('reels')}
//                   className={`pb-4 font-semibold text-[14px] transition ${
//                     activeTab === 'reels' ? 'text-white border-b-2 border-white' : 'text-[#a8a8a8] hover:text-white'
//                   }`}
//                 >
//                   Videos ({reels.length})
//                 </button>
//               </div>
//             )}

//             {/* Users Results */}
//             {activeTab === 'users' && (
//               <>
//                 {users.length === 0 ? (
//                   <div className="text-center py-10">
//                     <p className="text-[14px] text-[#a8a8a8]">No users found for "{searchQuery}"</p>
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {users.map((user) => (
//                       <button
//                         key={user._id}
//                         onClick={() => navigate(`/profile/${user.username}`)}
//                         className="w-full flex items-center gap-4 p-4 hover:bg-[#1a1a1a] rounded-lg transition text-left"
//                       >
//                         <div className="w-14 h-14 rounded-full bg-[#363636] overflow-hidden flex items-center justify-center text-white font-bold text-[18px] shrink-0">
//                           {user.avatar ? (
//                             <img src={getFileUrl(user.avatar)} alt={user.username} className="w-full h-full object-cover" />
//                           ) : (
//                             user.username?.charAt(0).toUpperCase()
//                           )}
//                         </div>
//                         <div className="flex-1">
//                           <p className="text-[14px] font-semibold">{user.username}</p>
//                           {user.fullName && <p className="text-[13px] text-[#a8a8a8]">{user.fullName}</p>}
//                         </div>
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </>
//             )}

//             {/* Reels Results */}
//             {activeTab === 'reels' && (
//               <>
//                 {reels.length === 0 ? (
//                   <div className="text-center py-10">
//                     <p className="text-[14px] text-[#a8a8a8]">No videos found for "{searchQuery}"</p>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-3 gap-2">
//                     {reels.map((reel) => (
//                       <button
//                         key={reel._id}
//                         onClick={() => navigate(`/reels/${reel._id}`)}
//                         className="relative aspect-[9/16] bg-black rounded-lg overflow-hidden group cursor-pointer"
//                       >
//                         {/* Thumbnail */}
//                         <img
//                           src={getVideoThumbnail(reel)}
//                           alt="reel"
//                           className="w-full h-full object-cover"
//                         />

//                         {/* Overlay */}
//                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
//                           <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
//                             <polygon points="5 3 19 12 5 21 5 3"></polygon>
//                           </svg>
//                         </div>

//                         {/* Stats */}
//                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
//                           <div className="flex items-center justify-between text-white text-[12px]">
//                             <div className="flex items-center gap-1">
//                               <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
//                                 <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                               </svg>
//                               <span>{reel.likes}</span>
//                             </div>
//                             <div className="flex items-center gap-1">
//                               <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
//                                 <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
//                               </svg>
//                               <span>{reel.comments}</span>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Caption overlay on hover */}
//                         {reel.caption && (
//                           <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black to-transparent p-2 opacity-0 group-hover:opacity-100 transition">
//                             <p className="text-white text-[12px] line-clamp-2">{reel.caption}</p>
//                           </div>
//                         )}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   )
// }