// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { useDebounce } from '@/shared/hooks/useDebounce'
// import { PATHS } from '@/shared/config/routes'


// export default function SearchPage() {
//   const navigate = useNavigate()
//   const [query, setQuery] = useState('')
//   const debouncedQuery = useDebounce(query.trim(), 400)

//   const { data: users = [], isFetching } = useQuery({
//     queryKey: ['users', 'search', debouncedQuery],
//     queryFn: () => userApi.search(debouncedQuery),
//     enabled: debouncedQuery.length > 0,
//   })

//   const hasQuery = debouncedQuery.length > 0

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* Search input */}
//       <div className="flex items-center gap-3 px-8 py-5 justify-center">
//         <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         </button>
//         <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <input
//             type="text"
//             autoFocus
//             placeholder="Search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
//           />
//           {query && (
//             <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 <circle cx="12" cy="12" r="12" opacity="0.4" />
//                 <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
//               </svg>
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Natijalar */}
//       <div className="mx-auto max-w-[600px] px-4">

//         {/* Recent */}
//         {!hasQuery && (
//           <div className="mt-4">
//             <p className="text-[16px] font-semibold text-white mb-3 px-2">Recent</p>
//             <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
//           </div>
//         )}

//         {/* Loading */}
//         {hasQuery && isFetching && (
//           <div className="flex justify-center py-10">
//             <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {/* Hech narsa topilmadi */}
//         {hasQuery && !isFetching && users.length === 0 && (
//           <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
//         )}

//         {/* Natijalar */}
//         {hasQuery && !isFetching && users.length > 0 && (
//           <div className="flex flex-col">
//             {users.map((user) => (
//               <button
//                 key={user._id}
//                 type="button"
//                 onClick={() => navigate(`/profile/${user.username}`)}
//                 className="flex w-full items-center gap-3 px-2 py-3 text-left hover:bg-[#1a1a1a] rounded-xl transition"
//               >
//                 {user.avatar ? (
//                   <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
//                 ) : (
//                   <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
//                     {user.username.charAt(0).toUpperCase()}
//                   </div>
//                 )}
//                 <div className="min-w-0">
//                   <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
//                   <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName}</p>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }


















// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { useDebounce } from '@/shared/hooks/useDebounce'

// export default function SearchPage() {
//   const navigate = useNavigate()
//   const [query, setQuery] = useState('')
//   const debouncedQuery = useDebounce(query.trim(), 400)

//   const { data: users = [], isFetching } = useQuery({
//     queryKey: ['users', 'search', debouncedQuery],
//     queryFn: () => userApi.search(debouncedQuery),
//     enabled: debouncedQuery.length > 0,
//   })

//   const hasQuery = debouncedQuery.length > 0

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* Search input */}
//       <div className="flex items-center gap-3 justify-center px-8 py-5">
//         <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         </button>
//         <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <input
//             autoFocus
//             type="text"
//             placeholder="Search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
//           />
//           {query && (
//             <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 <circle cx="12" cy="12" r="12" opacity="0.4" />
//                 <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
//               </svg>
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Natijalar */}
//       <div className="mx-auto max-w-[600px] px-4">

//         {!hasQuery && (
//           <div className="mt-4">
//             <p className="text-[16px] font-semibold text-white mb-3 px-2">Recent</p>
//             <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
//           </div>
//         )}

//         {hasQuery && isFetching && (
//           <div className="flex justify-center py-10">
//             <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {hasQuery && !isFetching && users.length === 0 && (
//           <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
//         )}

//         {hasQuery && !isFetching && users.length > 0 && (
//           <div className="flex flex-col">
//             {(users as any[]).map((user) => (
//               <button
//                 key={user._id}
//                 type="button"
//                 onClick={() => navigate(`/profile/${user.username}`)}
//                 className="flex w-full items-center gap-3 px-2 py-3 hover:bg-[#1a1a1a] rounded-xl transition"
//               >
//                 {user.avatar ? (
//                   <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
//                 ) : (
//                   <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
//                     {user.username.charAt(0).toUpperCase()}
//                   </div>
//                 )}
//                 <div className="min-w-0 text-left">
//                   <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
//                   <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName}</p>
//                 </div>
//               </button>
//             ))}
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }






































// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery, useQueryClient } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { useDebounce } from '@/shared/hooks/useDebounce'
// import { api } from '@/shared/api/instance'

// export default function SearchPage() {
//   const navigate = useNavigate()
//   const queryClient = useQueryClient()
//   const [query, setQuery] = useState('')
//   const debouncedQuery = useDebounce(query.trim(), 400)

//   // Mahalliy holat: qaysi userlarni follow qilganimizni eslab qolish uchun
//   const [localFollowedIds, setLocalFollowedIds] = useState<string[]>([])

//   const { data: users = [], isFetching } = useQuery({
//     queryKey: ['users', 'search', debouncedQuery],
//     queryFn: () => userApi.search(debouncedQuery),
//     enabled: debouncedQuery.length > 0,
//   })

//   // Backenddan yangi natijalar kelganda, follow holatini tekshirib olamiz
//   useEffect(() => {
//     if (users && users.length > 0) {
//       const followedFromBackend = (users as any[])
//         .filter(u => u.isFollowing === true)
//         .map(u => u.id); // DIQQAT: _id emas, id!
      
//       setLocalFollowedIds(prev => Array.from(new Set([...prev, ...followedFromBackend])));
//     }
//   }, [users])

//   // Follow bosilganda ishlaydigan funksiya
//   const handleFollowClick = async (e: React.MouseEvent, userId: string) => {
//     e.preventDefault()
//     e.stopPropagation() // Klik hodisasi profil diviga o'tib ketishini to'xtatadi

//     // 1. SRAZI UI-da "Following"ga o'zgartiramiz (Tez ishlashi uchun)
//     setLocalFollowedIds(prev => [...prev, userId])

//     try {
//       // 2. Real Backend API ga so'rov yuboramiz
//       await api.post(`/users/${userId}/follow`)
      
//       // 3. Backend yangilangach, TanStack Query keshlarini tozalaymiz
//       // Bu profilingga qaytganingda follower/following sonini srazi +1 qilib beradi
//       queryClient.invalidateQueries({ queryKey: ['users'] })
//       queryClient.invalidateQueries({ queryKey: ['profile'] })
//       queryClient.invalidateQueries({ queryKey: ['following'] })
//     } catch (err) {
//       console.error("Backendda follow qilishda xatolik:", err)
//       // Agar backendda xatolik bo'lsa, UI holatini darhol orqaga qaytaramiz
//       setLocalFollowedIds(prev => prev.filter(id => id !== userId))
//     }
//   }

//   const hasQuery = debouncedQuery.length > 0

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* SEARCH INPUT QISMI */}
//       <div className="flex items-center gap-3 justify-center px-8 py-5">
//         <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         </button>
//         <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <input
//             autoFocus
//             type="text"
//             placeholder="Search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
//           />
//           {query && (
//             <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 <circle cx="12" cy="12" r="12" opacity="0.4" />
//                 <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
//               </svg>
//             </button>
//           )}
//         </div>
//       </div>

//       {/* NATIJALAR RO'YXATI */}
//       <div className="mx-auto max-w-[600px] px-4">

//         {!hasQuery && (
//           <div className="mt-4">
//             <p className="text-[16px] font-semibold text-white mb-3 px-2">Recent</p>
//             <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
//           </div>
//         )}

//         {hasQuery && isFetching && (
//           <div className="flex justify-center py-10">
//             <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {hasQuery && !isFetching && users.length === 0 && (
//           <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
//         )}

//         {hasQuery && !isFetching && users.length > 0 && (
//           <div className="flex flex-col gap-1">
//             {(users as any[]).map((user) => {
//               // Ushbu foydalanuvchi follow qilinganmi yoki yo'qligini aniqlaymiz
//               const isUserFollowed = localFollowedIds.includes(user.id);

//               return (
//                 <div
//                   key={user.id}
//                   className="flex w-full items-center justify-between px-3 py-3 hover:bg-[#1a1a1a] rounded-xl transition"
//                 >
//                   {/* Profil qismi: faqat mana shu qism bosilganda profilga o'tadi */}
//                   <div 
//                     onClick={() => navigate(`/profile/${user.username}`)}
//                     className="flex items-center gap-3 cursor-pointer flex-1 min-w-0 pr-4 select-none"
//                   >
//                     {user.avatar ? (
//                       <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
//                     ) : (
//                       <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
//                         {user.username.charAt(0).toUpperCase()}
//                       </div>
//                     )}
//                     <div className="min-w-0 text-left">
//                       <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
//                       <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName}</p>
//                     </div>
//                   </div>

//                   {/* REAL BACKEND FOLLOW TUGMASI (BUTKUL MUSTAQIL) */}
//                   <button 
//                     type="button"
//                     onClick={(e) => handleFollowClick(e, user.id)}
//                     className={`text-[13px] font-semibold px-5 py-2 rounded-lg transition-all shrink-0 active:scale-95 cursor-pointer z-10 ${
//                       isUserFollowed 
//                         ? "bg-[#262626] text-white hover:bg-[#363636]" 
//                         : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
//                     }`}
//                   >
//                     {isUserFollowed ? "Following" : "Follow"}
//                   </button>

//                 </div>
//               );
//             })}
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }















// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery, useQueryClient } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { useDebounce } from '@/shared/hooks/useDebounce'
// import { api } from '@/shared/api/instance'
// import { buildPath } from '@/shared/config/routes' // Helperni import qildik

// export default function SearchPage() {
//   const navigate = useNavigate()
//   const queryClient = useQueryClient()
//   const [query, setQuery] = useState('')
//   const debouncedQuery = useDebounce(query.trim(), 400)

//   // Real-time UI yangilanishi uchun lokal state
//   const [localFollowedIds, setLocalFollowedIds] = useState<string[]>([])

//   const { data: users = [], isFetching } = useQuery({
//     queryKey: ['users', 'search', debouncedQuery],
//     queryFn: () => userApi.search(debouncedQuery),
//     enabled: debouncedQuery.length > 0,
//   })

//   // Backenddan qidiruv natijasi kelganda, kimlarni follow qilganimizni holatini saqlaymiz
//   useEffect(() => {
//     if (users && users.length > 0) {
//       const followedFromBackend = (users as any[])
//         .filter(u => u.isFollowing === true)
//         .map(u => u._id) // Sening backend ma'lumotlar bazangdagi _id kaliti
      
//       setLocalFollowedIds(prev => Array.from(new Set([...prev, ...followedFromBackend])))
//     }
//   }, [users])

//   // REAL BACKEND FOLLOW FUNKSIYASI
//   const handleFollowClick = async (e: React.MouseEvent, userId: string) => {
//     e.preventDefault()
//     e.stopPropagation() // Profilga o'tib ketish hodisasini 100% to'xtatadi!

//     // UI-da darhol "Following" qilamiz (Foydalanuvchiga srazi bildirish uchun)
//     setLocalFollowedIds(prev => [...prev, userId])

//     try {
//       // Sening real POST /api/users/:id/follow endpointingga so'rov ketadi
//       await api.post(`/users/${userId}/follow`)
      
//       // Keshni tozalaymiz: profilga o'tganda counter (+1) bo'lib turishi uchun
//       queryClient.invalidateQueries({ queryKey: ['users'] })
//       queryClient.invalidateQueries({ queryKey: ['profile'] })
//     } catch (err) {
//       console.error("Follow qilishda xatolik:", err)
//       // Tarmoqda yoki backendda xato bo'lsa, UI holatini qaytarib olamiz
//       setLocalFollowedIds(prev => prev.filter(id => id !== userId))
//     }
//   }

//   const hasQuery = debouncedQuery.length > 0

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* SEARCH INPUT */}
//       <div className="flex items-center gap-3 justify-center px-8 py-5">
//         <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         </button>
//         <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <input
//             autoFocus
//             type="text"
//             placeholder="Search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
//           />
//           {query && (
//             <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 <circle cx="12" cy="12" r="12" opacity="0.4" />
//                 <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
//               </svg>
//             </button>
//           )}
//         </div>
//       </div>

//       {/* NATIJALAR */}
//       <div className="mx-auto max-w-[600px] px-4">

//         {!hasQuery && (
//           <div className="mt-4">
//             <p className="text-[16px] font-semibold text-white mb-3 px-2">Recent</p>
//             <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
//           </div>
//         )}

//         {hasQuery && isFetching && (
//           <div className="flex justify-center py-10">
//             <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {hasQuery && !isFetching && users.length === 0 && (
//           <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
//         )}

//         {hasQuery && !isFetching && users.length > 0 && (
//           <div className="flex flex-col gap-1">
//             {(users as any[]).map((user) => {
//               const isUserFollowed = localFollowedIds.includes(user._id)

//               return (
//                 // KATALIZATOR: BARCHA QATORNI BUTTON EMAS, DIV QILDIK
//                 <div
//                   key={user._id}
//                   className="flex w-full items-center justify-between px-3 py-3 hover:bg-[#1a1a1a] rounded-xl transition"
//                 >
//                   {/* 1. PROFIL MANZILI: Sening maxsus buildPath helpering orqali o'sha userning shaxsiy profiliga o'tadi */}
//                   <div 
//                     onClick={() => navigate(buildPath.profile(user.username))}
//                     className="flex items-center gap-3 cursor-pointer flex-1 min-w-0 pr-4 select-none"
//                   >
//                     {user.avatar ? (
//                       <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
//                     ) : (
//                       <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
//                         {user.username.charAt(0).toUpperCase()}
//                       </div>
//                     )}
//                     <div className="min-w-0 text-left">
//                       <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
//                       <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName}</p>
//                     </div>
//                   </div>

//                   {/* 2. MUSTAQIL TUGMA: Kliklanganda faqat follow funktsiyasi ishlaydi */}
//                   <button 
//                     type="button"
//                     onClick={(e) => handleFollowClick(e, user._id)}
//                     className={`text-[13px] font-semibold px-5 py-2 rounded-lg transition-all shrink-0 active:scale-95 cursor-pointer z-10 ${
//                       isUserFollowed 
//                         ? "bg-[#262626] text-white hover:bg-[#363636]" 
//                         : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
//                     }`}
//                   >
//                     {isUserFollowed ? "Following" : "Follow"}
//                   </button>

//                 </div>
//               )
//             })}
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }

































// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { useDebounce } from '@/shared/hooks/useDebounce'
// import { useFollow } from '@/shared/hooks/useFollow' // 1-qadamda ochgan hookimiz

// // ==========================================
// // 2-QADAM: SHU FAYLNI ICHIDA YANGA KOMPONENT
// // ==========================================
// interface UserRowProps {
//   user: any;
// }

// function SearchUserRow({ user }: UserRowProps) {
//   const navigate = useNavigate();
//   // Serverdan kelgan user.isFollowing holatini localStore zashitasi bilan hookka beramiz
//   const { isFollowing, toggleFollow } = useFollow(user._id, user.isFollowing ?? false);

//   return (
//     <div
//       onClick={() => navigate(`/profile/${user.username}`)}
//       className="flex w-full items-center justify-between px-2 py-3 hover:bg-[#1a1a1a] rounded-xl transition cursor-pointer"
//     >
//       <div className="flex items-center gap-3 min-w-0">
//         {user.avatar ? (
//           <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
//         ) : (
//           <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
//             {user.username.charAt(0).toUpperCase()}
//           </div>
//         )}
//         <div className="min-w-0">
//           <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
//           <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName}</p>
//         </div>
//       </div>

//       {/* Mustahkam va o'chib ketmaydigan Follow tugmasi */}
//       <button
//         type="button"
//         onClick={toggleFollow}
//         className={`rounded-lg px-4 py-1.5 text-[13px] font-semibold transition shrink-0 cursor-pointer ${
//           isFollowing
//             ? 'bg-[#262626] text-white hover:bg-[#363636]'
//             : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
//         }`}
//       >
//         {isFollowing ? 'Following' : 'Follow'}
//       </button>
//     </div>
//   );
// }


// // ==========================================
// // ASOSIY SEARCH PAGE KOMPONENTI
// // ==========================================
// export default function SearchPage() {
//   const navigate = useNavigate()
//   const [query, setQuery] = useState('')
//   const debouncedQuery = useDebounce(query.trim(), 400)

//   const { data: users = [], isFetching } = useQuery({
//     queryKey: ['users', 'search', debouncedQuery],
//     queryFn: () => userApi.search(debouncedQuery),
//     enabled: debouncedQuery.length > 0,
//   })

//   const hasQuery = debouncedQuery.length > 0

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">

//       {/* Search input */}
//       <div className="flex items-center gap-3 px-8 py-5 justify-center">
//         <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0 cursor-pointer">
//           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//             <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
//           </svg>
//         </button>
//         <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
//           <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//             <circle cx="11" cy="11" r="8" />
//             <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//           </svg>
//           <input
//             type="text"
//             autoFocus
//             placeholder="Search"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
//           />
//           {query && (
//             <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white cursor-pointer">
//               <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
//                 <circle cx="12" cy="12" r="12" opacity="0.4" />
//                 <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
//               </svg>
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Natijalar */}
//       <div className="mx-auto max-w-[600px] px-4">

//         {/* Recent */}
//         {!hasQuery && (
//           <div className="mt-4">
//             <p className="text-[16px] font-semibold text-white mb-3 px-2">Recent</p>
//             <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
//           </div>
//         )}

//         {/* Loading */}
//         {hasQuery && isFetching && (
//           <div className="flex justify-center py-10">
//             <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {/* Hech narsa topilmadi */}
//         {hasQuery && !isFetching && users.length === 0 && (
//           <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
//         )}

//         {/* Natijalar ro'yxati (Har bitta user yangi komponent orqali render bo'ladi) */}
//         {hasQuery && !isFetching && users.length > 0 && (
//           <div className="flex flex-col gap-1">
//             {users.map((user: any) => (
//               <SearchUserRow key={user._id} user={user} />
//             ))}
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }































import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/entities/user'
import { useDebounce } from '@/shared/hooks/useDebounce'
import { useFollow } from '@/shared/hooks/useFollow'

function SearchUserRow({ user, onUserClick }: { user: any; onUserClick: () => void }) {
  const navigate = useNavigate();
  const { isFollowing, toggleFollow } = useFollow(user, user.isFollowing ?? false);

  return (
    <div
      onClick={() => {
        onUserClick();
        navigate(`/profile/${user.username}`);
      }}
      className="flex w-full items-center justify-between px-2 py-3 hover:bg-[#1a1a1a] rounded-xl transition cursor-pointer"
    >
      <div className="flex items-center gap-3 min-w-0">
        {user.avatar ? (
          <img src={user.avatar} alt={user.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
        ) : (
          <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
            {user.username?.charAt(0).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-white truncate">{user.username}</p>
          <p className="text-[12px] text-[#a8a8a8] truncate">{user.fullName || 'No full name'}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleFollow}
        className={`rounded-lg px-4 py-1.5 text-[13px] font-semibold transition shrink-0 cursor-pointer ${
          isFollowing
            ? 'bg-[#262626] text-white hover:bg-[#363636]'
            : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
        }`}
      >
        {isFollowing ? 'Following' : 'Follow'}
      </button>
    </div>
  );
}

export default function SearchPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState<any[]>([])
  const debouncedQuery = useDebounce(query.trim(), 400)

  // LocalStoragedan qidiruv tarixini o'qish
  useEffect(() => {
    const saved = localStorage.getItem('recent_searches')
    if (saved) setRecentSearches(JSON.parse(saved))
  }, [])

  const { data: users = [], isFetching } = useQuery({
    queryKey: ['users', 'search', debouncedQuery],
    queryFn: () => userApi.search(debouncedQuery),
    enabled: debouncedQuery.length > 0,
  })

  // Tarixga qo'shish
  const handleSaveToRecent = (clickedUser: any) => {
    let updated = [clickedUser, ...recentSearches.filter(u => u._id !== clickedUser._id)]
    updated = updated.slice(0, 10) // top 10 ta user
    setRecentSearches(updated)
    localStorage.setItem('recent_searches', JSON.stringify(updated))
  }

  // Tarixdan o'chirish
  const handleRemoveRecent = (e: React.MouseEvent, id: string) => {
    e.stopPropagation()
    const updated = recentSearches.filter(u => u._id !== id)
    setRecentSearches(updated)
    localStorage.setItem('recent_searches', JSON.stringify(updated))
  }

  const handleClearAllRecent = () => {
    setRecentSearches([])
    localStorage.removeItem('recent_searches')
  }

  const hasQuery = debouncedQuery.length > 0

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white">
      {/* Search Input */}
      <div className="flex items-center gap-3 px-8 py-5 justify-center">
        <button onClick={() => navigate(-1)} className="text-white hover:opacity-70 shrink-0 cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="flex items-center gap-3 rounded-[20px] bg-[#262626] px-4 py-2.5 w-[500px]">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            autoFocus
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-[14.5px] text-white placeholder-[#a8a8a8] outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-[#a8a8a8] hover:text-white cursor-pointer">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="12" opacity="0.4" />
                <path d="M15 9l-6 6M9 9l6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[600px] px-4">
        {/* RECENT SEARCHES PANEL */}
        {!hasQuery && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-3 px-2">
              <p className="text-[16px] font-semibold text-white">Recent</p>
              {recentSearches.length > 0 && (
                <button onClick={handleClearAllRecent} className="text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer">
                  Clear all
                </button>
              )}
            </div>

            {recentSearches.length === 0 ? (
              <p className="text-[14px] text-[#a8a8a8] text-center py-10">No recent searches.</p>
            ) : (
              <div className="flex flex-col gap-1">
                {recentSearches.map((u) => (
                  <div
                    key={u._id}
                    onClick={() => navigate(`/profile/${u.username}`)}
                    className="flex w-full items-center justify-between px-2 py-3 hover:bg-[#1a1a1a] rounded-xl transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {u.avatar ? (
                        <img src={u.avatar} alt={u.username} className="h-11 w-11 rounded-full object-cover shrink-0" />
                      ) : (
                        <div className="h-11 w-11 rounded-full bg-[#363636] flex items-center justify-center shrink-0 text-white font-semibold text-[16px]">
                          {u.username?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[14px] font-semibold text-white truncate">{u.username}</p>
                        <p className="text-[12px] text-[#a8a8a8] truncate">{u.fullName || 'No full name'}</p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleRemoveRecent(e, u._id)}
                      className="text-[#a8a8a8] hover:text-white p-1 cursor-pointer"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Loading / Empty states */}
        {hasQuery && isFetching && (
          <div className="flex justify-center py-10">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
          </div>
        )}

        {hasQuery && !isFetching && users.length === 0 && (
          <p className="text-center text-[14px] text-[#a8a8a8] py-10">No results found.</p>
        )}

        {/* Real-time qidiruv natijalari */}
        {hasQuery && !isFetching && users.length > 0 && (
          <div className="flex flex-col gap-1">
            {users.map((user: any) => (
              <SearchUserRow 
                key={user._id} 
                user={user} 
                onUserClick={() => handleSaveToRecent(user)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}