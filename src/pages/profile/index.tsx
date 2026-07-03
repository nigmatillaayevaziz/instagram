
// import { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom'; // 1. URL dan userni olish uchun
// import { session } from '@/shared/lib/session';
// import { api } from '@/shared/api/instance'; // 2. Umumiy api instanceni ishlatamiz

// export default function ProfilePage() {
//   const { username } = useParams(); // URL dagi /profile/:username ni oladi
//   const [profileUser, setProfileUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const currentUser = session.getUser(); // O'zingni profilingmi yoki yo'qligini bilish uchun

//   useEffect(() => {
//     if (username) {
//       setLoading(true);
//       // Backenddan o'sha userning ma'lumotlarini olish
//       // Endpointingni tekshirib qo'y, balki '/users/' + username bo'lar
//       api.get(`/users/${username}`) 
//         .then((data: any) => {
//           setProfileUser(data);
//           setLoading(false);
//         })
//         .catch((err) => {
//           console.error("User topilmadi", err);
//           setLoading(false);
//         });
//     }
//   }, [username]); // username o'zgarsa, sahifa yangilanadi

//   // Agar user hali yuklanmagan bo'lsa
//   if (loading) return <div className="text-white text-center mt-10">Loading...</div>;

//   // Agar user topilmasa
//   if (!profileUser) return <div className="text-white text-center mt-10">User topilmadi</div>;

//   // UI uchun qulayliklar
//   const isOwnProfile = currentUser?.username === profileUser?.username;
//   const displayName = profileUser?.username ?? '';
//   const fullName = profileUser?.fullName ?? '';
//   const followers = profileUser?.followers?.length ?? 0;
//   const following = profileUser?.following?.length ?? 0;
//   const avatar = profileUser?.avatar ?? '';

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {avatar ? (
//               <img src={avatar} alt="avatar" className="h-[150px] w-[150px] shrink-0 rounded-full object-cover" />
//             ) : (
//               <div className="h-[150px] w-[150px] shrink-0 rounded-full bg-[#262626]" />
//             )}

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-1">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans">
//                 <span><b className='font-normal text-[15px]'>0</b> posts</span>
//                 <span><b className='font-normal text-[15px]'>{followers}</b> followers</span>
//                 <span><b className='font-normal text-[15px]'>{following}</b> following</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636]">Edit profile</button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636]">View archive</button>
//               </>
//             ) : (
//               <button className="flex-1 rounded-xl bg-blue-500 py-[11px] text-[14px] font-medium font-sans hover:bg-blue-600">Follow</button>
//             )}
//           </div>
//         </header>

//         {/* Qolgan UI qismi o'zgarishsiz qolaveradi */}
//         {/* ... */}

//         {/* ===== EMPTY STATE (Yoki postlar) ===== */}
//         <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">No Posts Yet</h2>
//         </div>
//       </div>
//     </div>
//   );
// }




















// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'

// export default function ProfilePage() {
//   // Parametrdan kelayotgan username'ni tozalab olamiz (agar router xato bergan bo'lsa)
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '') // Agarda dynamic routeda :username bo'lib qolsa, ikki nuqtani olib tashlaydi

//   const navigate = useNavigate()

//   // Tizimga kirgan foydalanuvchi ma'lumotlari (LocalStorage yoki Context'dan)
//   const currentUserData = localStorage.getItem('user_info') 
//   const currentUserId = currentUserData ? JSON.parse(currentUserData)?._id : null
//   const currentUsername = currentUserData ? JSON.parse(currentUserData)?.username : null

//   // Profil egasining ma'lumotlarini serverdan chaqiramiz
//   const { data: user, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username', // Xato so'rov ketishining oldini oladi
//   })

//   // State'lar
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   // Bu sening shaxsiy profilingmi yoki boshqanikimi tekshiramiz
//   // Agarda url'dagi username sening usernamingga teng bo'lsa ham bu sening profiling bo'ladi
//   const isOwnProfile = user?._id === currentUserId || username === currentUsername

//   // =========================================================
//   // SERVEDAN MA'LUMOT KELGANDAGI SYNCHRONIZATION
//   // =========================================================
//   useEffect(() => {
//     if (user) {
//       const uId = user._id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []

//       // LocalStorageda follow qilinganlar ro'yxatida bormi?
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       // Followers va Following massivlarining uzunligi
//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       // Agar local xotirada bor bo'lsa va massivga hali qo'shilmagan bo'lsa, vizual +1 qilamiz
//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }

//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   // =========================================================
//   // FOLLOW TOGGLE TUGMASI LOGIKASI
//   // =========================================================
//   const handleFollowToggle = async () => {
//     const uId = user?._id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     // UI'ni srazy o'zgartiramiz (Optimistic update)
//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       // Xatolik bo'lsa holatni srazy qaytaramiz (Rollback)
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       localStorage.setItem('followed_user_ids', JSON.stringify(ids.filter(id => id !== String(uId))))
//       console.error("Follow error:", err)
//     }
//   }

//   // LOADING - Sahifa yuklanayotgan paytda eski/bo'sh ma'lumotlar ko'rinib qolmasligi uchun zashita
//   if (isLoading) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   // ERROR yoki USER TOPILMAGAN HOLAT
//   if (isError || !user || !username || username === 'username') {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button 
//           onClick={() => navigate(-1)} 
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white px-4 py-8">
//       <div className="mx-auto max-w-[600px]">

//         {/* Profil Header qismi */}
//         <div className="flex items-center gap-8 mb-8">
//           {/* Avatar */}
//           {user.avatar ? (
//             <img src={user.avatar} alt={user.username} className="h-24 w-24 rounded-full object-cover border border-[#262626]" />
//           ) : (
//             <div className="h-24 w-24 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[32px] shrink-0">
//               {user.username?.charAt(0).toUpperCase()}
//             </div>
//           )}

//           {/* User ma'lumotlari */}
//           <div className="flex-1 min-w-0">
//             <h2 className="text-[22px] font-bold text-white truncate mb-1">{user.username}</h2>
//             <p className="text-[14px] text-[#a8a8a8] mb-4">{user.fullName || 'No full name'}</p>

//             {/* Statistika paneli */}
//             <div className="flex gap-6 text-[14px]">
//               <div><span className="font-bold text-white">0</span> posts</div>
//               <div><span className="font-bold text-white">{followersCount}</span> followers</div>
//               <div><span className="font-bold text-white">{followingCount}</span> following</div>
//             </div>
//           </div>
//         </div>

//         {/* Bio qismi */}
//         <div className="mb-6 px-1">
//           {user.bio && <p className="text-[14px] text-white mb-1 whitespace-pre-wrap">{user.bio}</p>}
//           {user.website && (
//             <a href={user.website} target="_blank" rel="noreferrer" className="text-[14px] text-[#0095f6] hover:underline font-medium">
//               {user.website}
//             </a>
//           )}
//         </div>

//         {/* Action tugmalari */}
//         <div className="flex gap-3 w-full border-t border-[#1a1a1a] pt-6">
//           {isOwnProfile ? (
//             <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//               Edit Profile
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={handleFollowToggle}
//                 className={`flex-1 rounded-xl py-2.5 text-[14px] font-semibold transition cursor-pointer ${
//                   isFollowing
//                     ? 'bg-[#262626] text-white hover:bg-[#363636]'
//                     : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
//                 }`}
//               >
//                 {isFollowing ? 'Following' : 'Follow'}
//               </button>

//               <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//                 Message
//               </button>
//             </>
//           )}
//         </div>

//         {/* Postlar bo'limi */}
//         <div className="mt-10 border-t border-[#1a1a1a] pt-10 text-center">
//           <p className="text-[14px] text-[#a8a8a8]">No posts yet.</p>
//         </div>

//       </div>
//     </div>
//   )
// }




















// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import type { User } from '@/entities/user/model/types'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername ? rawUsername.replace(':', '') : ''
//   const navigate = useNavigate()

//   // State'lar
//   const [user, setUser] = useState<User | null>(null)
//   const [isLoading, setIsLoading] = useState<boolean>(true)
//   const [isError, setIsError] = useState<boolean>(false)

//   const [isFollowing, setIsFollowing] = useState<boolean>(false)
//   const [followersCount, setFollowersCount] = useState<number>(0)
//   const [followingCount, setFollowingCount] = useState<number>(0)

//   const currentUserData = localStorage.getItem('user_info') 
//   const currentUserId = currentUserData ? JSON.parse(currentUserData)?._id : null
//   const currentUsername = currentUserData ? JSON.parse(currentUserData)?.username : null

//   const isOwnProfile = user?._id === currentUserId || (!!username && username === currentUsername)

//   // URL O'ZGARISHINI KUZATISH VA MA'LUMOTNI REFRESHSIZ YUKLASH (ENG ASOSIY YECHIM)
//   useEffect(() => {
//     if (!username || username === 'username' || username.startsWith(':')) {
//       setIsError(true)
//       setIsLoading(false)
//       return
//     }

//     let isMounted = true
//     setIsLoading(true)
//     setIsError(false)

//     // TanStack Query'dan dynamic xatoliklar tufayli to'g'ridan-to'g'ri API'ga murojaat qilamiz
//     userApi.getByUsername(username)
//       .then((data) => {
//         if (isMounted) {
//           if (!data || (data as any).status === 404) {
//             setIsError(true)
//           } else {
//             setUser(data)

//             // Follow hisob-kitoblari
//             const uId = data._id
//             const savedFollows = localStorage.getItem('followed_user_ids')
//             const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//             const isCurrentlyFollowed = followedIds.includes(String(uId))

//             setIsFollowing(isCurrentlyFollowed)

//             const baseFollowersCount = Array.isArray(data.followers) ? data.followers.length : 0
//             const baseFollowingCount = Array.isArray(data.following) ? data.following.length : 0

//             setFollowersCount(isCurrentlyFollowed && baseFollowersCount === 0 ? 1 : baseFollowersCount)
//             setFollowingCount(baseFollowingCount)
//           }
//           setIsLoading(false)
//         }
//       })
//       .catch((err) => {
//         if (isMounted) {
//           console.error("User fetch error:", err)
//           setIsError(true)
//           setIsLoading(false)
//         }
//       })

//     return () => {
//       isMounted = false
//     }
//   }, [username]) // username o'zgarganda sahifa avtomat yangi user ma'lumotlarini yuklaydi

//   const handleFollowToggle = async () => {
//     const uId = user?._id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error(err)
//     }
//   }

//   if (isLoading) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if (isError || !user) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button 
//           onClick={() => navigate(-1)} 
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white px-4 py-8">
//       <div className="mx-auto max-w-[600px]">
//         <div className="flex items-center gap-8 mb-8">
//           {user.avatar ? (
//             <img src={user.avatar} alt={user.username} className="h-24 w-24 rounded-full object-cover border border-[#262626]" />
//           ) : (
//             <div className="h-24 w-24 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[32px] shrink-0">
//               {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
//             </div>
//           )}

//           <div className="flex-1 min-w-0">
//             <h2 className="text-[22px] font-bold text-white truncate mb-1">{user.username}</h2>
//             <p className="text-[14px] text-[#a8a8a8] mb-4">{user.fullName || 'No full name'}</p>
//             <div className="flex gap-6 text-[14px]">
//               <div><span className="font-bold text-white">0</span> posts</div>
//               <div><span className="font-bold text-white">{followersCount}</span> followers</div>
//               <div><span className="font-bold text-white">{followingCount}</span> following</div>
//             </div>
//           </div>
//         </div>

//         <div className="mb-6 px-1">
//           {user.bio && <p className="text-[14px] text-white mb-1 whitespace-pre-wrap">{user.bio}</p>}
//           {user.website && (
//             <a href={user.website} target="_blank" rel="noreferrer" className="text-[14px] text-[#0095f6] hover:underline font-medium">
//               {user.website}
//             </a>
//           )}
//         </div>

//         <div className="flex gap-3 w-full border-t border-[#1a1a1a] pt-6">
//           {isOwnProfile ? (
//             <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//               Edit Profile
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={handleFollowToggle}
//                 className={`flex-1 rounded-xl py-2.5 text-[14px] font-semibold transition cursor-pointer ${
//                   isFollowing ? 'bg-[#262626] text-white hover:bg-[#363636]' : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
//                 }`}
//               >
//                 {isFollowing ? 'Following' : 'Follow'}
//               </button>
//               <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//                 Message
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }











































// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'

// export default function ProfilePage() {
//   // Parametrdan kelayotgan username'ni tozalab olamiz
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '') 

//   const navigate = useNavigate()

//   // Tizimga kirgan foydalanuvchi ma'lumotlari
//   const currentUserData = localStorage.getItem('user_info') 
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null

//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   // Profil egasining ma'lumotlarini serverdan chaqiramiz
//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false, // 404 bo'lsa qayta-qayta urib vaqtni yo'qotmaydi
//   })

//   // 🛠️ MUKAMMAL FALLBACK ZASHITA: 
//   // Agar serverdan xato kelsa (404) lekin bu sening profiling bo'lsa, Local Storagedagi ma'lumotni ishlatamiz!
//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   // State'lar
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   // O'z profilimi yoki yo'qmi aniqlash
//   const isOwnProfile = 
//     (user?._id && user._id === currentUserId) || 
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   // =========================================================
//   // SERVEDAN YOKI LOCAL STORAGE'DAN MA'LUMOT KELGANDAGI SYNCHRONIZATION
//   // =========================================================
//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []

//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       // Undefined bo'lib qolishdan massivlarni 100% himoya qilish
//       const baseFollowersCount = user.followers && Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = user.following && Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && user.followers && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }

//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   // =========================================================
//   // FOLLOW TOGGLE TUGMASI LOGIKASI
//   // =========================================================
//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error("Follow error:", err)
//     }
//   }

//   // LOADING zashita (Faqat ma'lumot umuman yo'q bo'lsa va yuklanayotgan bo'lsa ko'rinadi)
//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   // ERROR ZASHITA: Agar server xato bersa-yu, lekin local storageda ham user bo'lmasa, shunda xato ko'rsatadi
//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button 
//           onClick={() => navigate(-1)} 
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white px-4 py-8">
//       <div className="mx-auto max-w-[600px]">

//         {/* Profil Header qismi */}
//         <div className="flex items-center gap-8 mb-8">
//           {user.avatar ? (
//             <img src={user.avatar} alt={user.username} className="h-24 w-24 rounded-full object-cover border border-[#262626]" />
//           ) : (
//             <div className="h-24 w-24 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[32px] shrink-0">
//               {user.username?.charAt(0).toUpperCase() || 'U'}
//             </div>
//           )}

//           <div className="flex-1 min-w-0">
//             <h2 className="text-[22px] font-bold text-white truncate mb-1">{user.username}</h2>
//             <p className="text-[14px] text-[#a8a8a8] mb-4">{user.fullName || 'No full name'}</p>

//             <div className="flex gap-6 text-[14px]">
//               <div><span className="font-bold text-white">0</span> posts</div>
//               <div><span className="font-bold text-white">{followersCount}</span> followers</div>
//               <div><span className="font-bold text-white">{followingCount}</span> following</div>
//             </div>
//           </div>
//         </div>

//         {/* Bio qismi */}
//         <div className="mb-6 px-1">
//           {user.bio && <p className="text-[14px] text-white mb-1 whitespace-pre-wrap">{user.bio}</p>}
//           {user.website && (
//             <a href={user.website} target="_blank" rel="noreferrer" className="text-[14px] text-[#0095f6] hover:underline font-medium">
//               {user.website}
//             </a>
//           )}
//         </div>

//         {/* Action tugmalari */}
//         <div className="flex gap-3 w-full border-t border-[#1a1a1a] pt-6">
//           {isOwnProfile ? (
//             <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//               Edit Profile
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={handleFollowToggle}
//                 className={`flex-1 rounded-xl py-2.5 text-[14px] font-semibold transition cursor-pointer ${
//                   isFollowing
//                     ? 'bg-[#262626] text-white hover:bg-[#363636]'
//                     : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
//                 }`}
//               >
//                 {isFollowing ? 'Following' : 'Follow'}
//               </button>

//               <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//                 Message
//               </button>
//             </>
//           )}
//         </div>

//         <div className="mt-10 border-t border-[#1a1a1a] pt-10 text-center">
//           <p className="text-[14px] text-[#a8a8a8]">No posts yet.</p>
//         </div>

//       </div>
//     </div>
//   )
// }








































// import { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { session } from '@/shared/lib/session';
// import { authApi } from '@/features/auth/api/authApi';
// import { api } from '@/shared/api/instance';

// export default function ProfilePage() {
//   const { username } = useParams<{ username?: string }>();
//   const myAccount = session.getUser();


//   // URL `:username` bo'lib qolsa yoki bo'sh bo'lsa - bu o'zimizning profil
//   const isOwnProfile = !username || username === ':username' || username === myAccount?.username;

//   // State-lar bazadan keladigan dynamic ma'lumotlar uchun
//   const [user, setUser] = useState<any>(() => isOwnProfile ? session.getUser() : null);
//   const [isFollowing, setIsFollowing] = useState(false);
//   const [followersCount, setFollowersCount] = useState(0);
//   const [followingCount, setFollowingCount] = useState(0);

//   useEffect(() => {
//     if (isOwnProfile) {
//       // 🔒 O'Z PROFILING — Bunga umuman tegilmadi, qanday bo'lsa shunday qoldi!
//       authApi.me()
//         .then((data: any) => {
//           const resData = data?.user ? data.user : data;
//           session.setUser(resData);
//           setUser(resData);
//         })
//         .catch((err) => console.error("O'z profilingni yuklashda xato:", err));
//     } else {
//       // 🔍 BOSHQA USER PROFILI (Sening ishlayotgan qidiruv mantig'ing)
//       api.get(`/users?search=${encodeURIComponent(username!)}`)
//         .then((res: any) => {
//           const serverData = res?.data ? res.data : res;
//           let foundUser = null;

//           if (Array.isArray(serverData)) {
//             foundUser = serverData.find((u: any) => u.username?.toLowerCase() === username?.toLowerCase());
//             if (!foundUser && serverData.length > 0) {
//               foundUser = serverData[0];
//             }
//           } else if (serverData && typeof serverData === 'object') {
//             const potentialArray = Object.values(serverData).find(val => Array.isArray(val));
//             if (potentialArray && Array.isArray(potentialArray)) {
//               foundUser = potentialArray.find((u: any) => u.username?.toLowerCase() === username?.toLowerCase()) || potentialArray[0];
//             } else {
//               foundUser = serverData;
//             }
//           }

//           // DANNIYLARNI REAL-TIME ULASH + LOCAL STORAGE BN SYNCHRONIZATION
//           if (foundUser) {
//             setUser(foundUser);
//             const uId = foundUser._id || foundUser.id;

//             // Local storagedan follow holatini tekshirish
//             const savedFollows = localStorage.getItem('followed_user_ids');
//             const followedIds = savedFollows ? JSON.parse(savedFollows) : [];
//             const isCurrentlyFollowed = followedIds.includes(String(uId));

//             setIsFollowing(isCurrentlyFollowed);

//             // 🛠️ BACKEND MASSIVIGA ASOSLANIB SONLARNI TO'G'RI CHIQARISH
//             // Senda backend string massiv qaytaryapti, shuning uchun .length'ni birinchi tekshiramiz!
//             const baseFollowers = Array.isArray(foundUser.followers) 
//               ? foundUser.followers.length 
//               : (typeof foundUser.followers === 'number' ? foundUser.followers : 0);

//             const baseFollowing = Array.isArray(foundUser.following) 
//               ? foundUser.following.length 
//               : (typeof foundUser.following === 'number' ? foundUser.following : 0);

//             // Agar local storageda follow bo'lsa va joriy login qilgan user massivda bo'lmasa +1 vizual qo'shamiz
//             if (isCurrentlyFollowed && Array.isArray(foundUser.followers) && myAccount?._id && !foundUser.followers.includes(myAccount._id)) {
//               setFollowersCount(baseFollowers + 1);
//             } else {
//               setFollowersCount(baseFollowers);
//             }

//             setFollowingCount(baseFollowing);
//           }
//         })
//         .catch((err) => console.error("Boshqa foydalanuvchini yuklashda xato:", err));
//     }
//   }, [username, isOwnProfile, myAccount?._id]);

//   // ⚡ FOLLOW TOGGLE TUGMASI LOGIKASI (Sen tashlagan 2-kod mantiqlari bilan)
//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id;
//     if (!uId || isOwnProfile) return;

//     const previousState = isFollowing;
//     const nextState = !previousState;

//     setIsFollowing(nextState);
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0));

//     // Local storageni yangilash
//     const savedFollows = localStorage.getItem('followed_user_ids');
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : [];

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId));
//     } else {
//       ids = ids.filter(id => id !== String(uId));
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids));

//     try {
//       // Curl bo'yicha POST /users/${uId}/follow
//       const response: any = await api.post(`/users/${uId}/follow`);
//       const resData = response?.data ? response.data : response;

//       // Agar backend senga aniq datani qaytarsa, o'shani dynamic uramiz
//       if (resData && typeof resData.following === 'boolean') {
//         setIsFollowing(resData.following);
//         if (typeof resData.followersCount === 'number') {
//           setFollowersCount(resData.followersCount);
//         }

//         if (!resData.following) {
//           ids = ids.filter(id => id !== String(uId));
//           localStorage.setItem('followed_user_ids', JSON.stringify(ids));
//         }
//       }
//     } catch (err) {
//       // Xato bo'lsa eski holatga qaytarish (Zashita)
//       setIsFollowing(previousState);
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0));

//       if (previousState) {
//         if (!ids.includes(String(uId))) ids.push(String(uId));
//       } else {
//         ids = ids.filter(id => id !== String(uId));
//       }
//       localStorage.setItem('followed_user_ids', JSON.stringify(ids));
//       console.error("Follow error:", err);
//     }
//   };

//   // Dinamik ma'lumotlarni o'qish (Fallbacklar bilan zashita qilingan)
//   const displayName = isOwnProfile ? (myAccount?.username ?? '') : (user?.username ?? username ?? '');
//   const fullName = isOwnProfile ? (myAccount?.fullName ?? '') : (user?.fullName ?? user?.name ?? '');
//   const followers = isOwnProfile ? (myAccount?.followers?.length ?? 0) : followersCount;
//   const following = isOwnProfile ? (myAccount?.following?.length ?? 0) : followingCount;
//   const avatar = isOwnProfile ? (myAccount?.avatar ?? '') : (user?.avatar ?? '');

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {avatar ? (
//               <img src={avatar} alt="avatar" className="h-[150px] w-[150px] shrink-0 rounded-full object-cover" />
//             ) : (
//               <div className="h-[150px] w-[150px] shrink-0 rounded-full bg-[#262626]" />
//             )}

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               <p className="text-[14px] font-normal font-sans text-gray-300">
//                 {fullName || "No full name"}
//               </p>

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span><b className='font-semibold text-[15px]'>{followers}</b> followers</span>
//                 <span><b className='font-semibold text-[15px]'>{following}</b> following</span>
//               </div>
//             </div>
//           </div>

//           {/* ===== TUGMALAR ===== */}
//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button 
//                   onClick={handleFollowToggle}
//                   className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${
//                     isFollowing 
//                       ? "bg-[#262626] text-white hover:bg-[#363636]" 
//                       : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
//                   }`}
//                 >
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span>
//               <img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" />
//             </span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS & FOOTER ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">
//               Share your first photo
//             </button>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }





























// // pages/profile/ProfilePage.tsx
// // TO'LIQ ISHLAYDI - O'z profil ham, boshqa userlar ham

// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '') 
//   const navigate = useNavigate()

//   // Tizimga kirgan foydalanuvchi ma'lumotlari
// const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null

//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   // Profil egasining ma'lumotlarini serverdan chaqiramiz
//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   // Agar serverdan xato kelsa (404) lekin bu sening profiling bo'lsa, Local Storagedagi ma'lumotni ishlatamiz!
//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   // O'z profilimi yoki yo'qmi aniqlash
//   const isOwnProfile = 
//     (user?._id && user._id === currentUserId) || 
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []

//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = user.followers && Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = user.following && Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && user.followers && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }

//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error("Follow error:", err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button 
//           onClick={() => navigate(-1)} 
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white px-4 py-8">
//       <div className="mx-auto max-w-[600px]">

//         <div className="flex items-center gap-8 mb-8">
//           {user.avatar ? (
//             <img src={user.avatar} alt={user.username} className="h-24 w-24 rounded-full object-cover border border-[#262626]" />
//           ) : (
//             <div className="h-24 w-24 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[32px] shrink-0">
//               {user.username?.charAt(0).toUpperCase() || 'U'}
//             </div>
//           )}

//           <div className="flex-1 min-w-0">
//             <h2 className="text-[22px] font-bold text-white truncate mb-1">{user.username}</h2>
//             <p className="text-[14px] text-[#a8a8a8] mb-4">{user.fullName || 'No full name'}</p>

//             <div className="flex gap-6 text-[14px]">
//               <div><span className="font-bold text-white">0</span> posts</div>
//               <div><span className="font-bold text-white">{followersCount}</span> followers</div>
//               <div><span className="font-bold text-white">{followingCount}</span> following</div>
//             </div>
//           </div>
//         </div>

//         <div className="mb-6 px-1">
//           {user.bio && <p className="text-[14px] text-white mb-1 whitespace-pre-wrap">{user.bio}</p>}
//           {user.website && (
//             <a href={user.website} target="_blank" rel="noreferrer" className="text-[14px] text-[#0095f6] hover:underline font-medium">
//               {user.website}
//             </a>
//           )}
//         </div>

//         <div className="flex gap-3 w-full border-t border-[#1a1a1a] pt-6">
//           {isOwnProfile ? (
//             <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//               Edit Profile
//             </button>
//           ) : (
//             <>
//               <button
//                 type="button"
//                 onClick={handleFollowToggle}
//                 className={`flex-1 rounded-xl py-2.5 text-[14px] font-semibold transition cursor-pointer ${
//                   isFollowing
//                     ? 'bg-[#262626] text-white hover:bg-[#363636]'
//                     : 'bg-[#0095f6] text-white hover:bg-[#1877f2]'
//                 }`}
//               >
//                 {isFollowing ? 'Following' : 'Follow'}
//               </button>

//               <button className="flex-1 bg-[#262626] text-white rounded-xl py-2.5 text-[14px] font-semibold hover:bg-[#363636] transition cursor-pointer">
//                 Message
//               </button>
//             </>
//           )}
//         </div>

//         <div className="mt-10 border-t border-[#1a1a1a] pt-10 text-center">
//           <p className="text-[14px] text-[#a8a8a8]">No posts yet.</p>
//         </div>

//       </div>
//     </div>
//   )
// }














// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = user.followers && Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = user.following && Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error("Follow error:", err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button
//           onClick={() => navigate(-1)}
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = user?.avatar ?? ''

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {avatar ? (
//               <img src={avatar} alt="avatar" className="h-[150px] w-[150px] shrink-0 rounded-full object-cover" />
//             ) : (
//               <div className="h-[150px] w-[150px] shrink-0 rounded-full bg-[#262626]" />
//             )}

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span><b className='font-semibold text-[15px]'>{followersCount}</b> followers</span>
//                 <span><b className='font-semibold text-[15px]'>{followingCount}</b> following</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={handleFollowToggle}
//                   className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${
//                     isFollowing
//                       ? "bg-[#262626] text-white hover:bg-[#363636]"
//                       : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
//                   }`}
//                 >
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span>
//               <img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" />
//             </span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">
//               Share your first photo
//             </button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>

//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>

//       </div>
//     </div>
//   )
// }
















// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   // Modal
//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = user.followers && Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = user.following && Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error("Follow error:", err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button
//           onClick={() => navigate(-1)}
//           className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer"
//         >
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = user?.avatar ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {avatar ? (
//               <img src={avatar} alt="avatar" className="h-[150px] w-[150px] shrink-0 rounded-full object-cover" />
//             ) : (
//               <div className="h-[150px] w-[150px] shrink-0 rounded-full bg-[#262626]" />
//             )}

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span
//                   className="cursor-pointer hover:opacity-70"
//                   onClick={() => openModal('followers')}
//                 >
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span
//                   className="cursor-pointer hover:opacity-70"
//                   onClick={() => openModal('following')}
//                 >
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={handleFollowToggle}
//                   className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${
//                     isFollowing
//                       ? "bg-[#262626] text-white hover:bg-[#363636]"
//                       : "bg-[#0095f6] text-white hover:bg-[#1877f2]"
//                   }`}
//                 >
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span>
//               <img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" />
//             </span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">
//               Share your first photo
//             </button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>

//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>

//       </div>

//       {/* ===== MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div
//             className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden"
//             onClick={e => e.stopPropagation()}
//           >
//             {/* Modal header */}
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>

//             {/* Search */}
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" />
//                   <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input
//                   type="text"
//                   placeholder="Search"
//                   value={modalSearch}
//                   onChange={e => setModalSearch(e.target.value)}
//                   className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full"
//                 />
//               </div>
//             </div>

//             {/* User list */}
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10">
//                   <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                 </div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div
//                     key={u._id}
//                     className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] cursor-pointer transition"
//                     onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}
//                   >
//                     <div className="flex items-center gap-3">
//                       {u.avatar ? (
//                         <img src={u.avatar} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <span className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg">Following</span>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

























// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   // Followers/Following modal
//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')

//   // Edit profile modal
//   const [editModal, setEditModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(user?.avatar || '')
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     const previousState = isFollowing
//     const nextState = !previousState

//     setIsFollowing(nextState)
//     setFollowersCount(prev => nextState ? prev + 1 : (prev > 0 ? prev - 1 : 0))

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []

//     if (nextState) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(previousState)
//       setFollowersCount(prev => previousState ? prev + 1 : (prev > 0 ? prev - 1 : 0))
//       console.error('Follow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = user?.avatar ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {/* Avatar */}
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626]" />
//               )}
//               {isOwnProfile && (
//                 <button
//                   onClick={() => fileInputRef.current?.click()}
//                   className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition"
//                 >
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] cursor-pointer transition" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                     <div className="flex items-center gap-3">
//                       {u.avatar ? (
//                         <img src={u.avatar} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <span className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg">Following</span>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             {/* Header */}
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px]">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>

//             {/* Avatar */}
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               <div className="relative">
//                 {avatarPreview ? (
//                   <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//                 ) : (
//                   <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                     {editForm.username?.charAt(0).toUpperCase()}
//                   </div>
//                 )}
//               </div>
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white">
//                 Change photo
//               </button>
//             </div>

//             {/* Form */}
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:border focus:border-[#555]"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





























// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')

//   // Unfollow confirm modal
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(user?.avatar || '')
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       // Unfollow confirm modal
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = async (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   // 🚪 Log out bosilganda follow'larga tegmasdan faqat user ma'lumotlarini o'chirish
//   const handleLogoutClick = () => {
//     localStorage.removeItem('user_data')
//     localStorage.removeItem('token')
//     navigate('/login', { replace: true })
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = user?.avatar ?? ''
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             {/* Avatar */}
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626]" />
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button onClick={handleLogoutClick} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 cursor-pointer">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {/* Bio */}
//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {/* Website */}
//               {website && (
//                 <a 
//                   href={website.startsWith('http') ? website : `https://${website}`}
//                   target="_blank"
//                   rel="noreferrer"
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5"
//                 >
//                   {website}
//                 </a>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id || u.id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar ? (
//                         <img src={u.avatar} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar ? (
//                 <img src={unfollowTarget.avatar} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px]">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               <div className="relative">
//                 {avatarPreview ? (
//                   <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//                 ) : (
//                   <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                     {editForm.username?.charAt(0).toUpperCase()}
//                   </div>
//                 )}
//               </div>
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:border focus:border-[#555]"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





















// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px]">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
























// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile && (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px]">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== LOGOUT MODAL ===== */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => {
//                   session.clear()
//                   navigate('/login')
//                 }}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Log out
//               </button>
//               <button
//                 onClick={() => setLogoutModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }




















// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   // States
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   // New States
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)
//     }
//   }, [user, currentUserId])

//   // Copy Profile Link
//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${displayName}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   // Block User
//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await api.post(`/users/${uId}/block`)
//       setBlockModal(false)
//       setMenuOpen(false)
//       // Optionally navigate away or show message
//       console.log('User blocked')
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   // Report User
//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await api.post(`/users/${uId}/report`)
//       setReportModal(false)
//       setMenuOpen(false)
//       console.log('User reported')
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {/* Copy Notification */}
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100] animate-fade-in-out">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" />
//                         <circle cx="12" cy="12" r="1" />
//                         <circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => setBlockModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Block
//                         </button>
//                         <button onClick={() => setReportModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>0</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== LOGOUT MODAL ===== */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => {
//                   session.clear()
//                   navigate('/login')
//                 }}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Log out
//               </button>
//               <button
//                 onClick={() => setLogoutModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== BLOCK CONFIRM MODAL ===== */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Block @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">They won't be able to see your posts or stories, and you won't see theirs.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleBlockUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Block
//               </button>
//               <button
//                 onClick={() => setBlockModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== REPORT CONFIRM MODAL ===== */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Help us understand the problem. This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleReportUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Report
//               </button>
//               <button
//                 onClick={() => setReportModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:bg-[#333333] transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
























// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   // States
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   // New States
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [likedPosts, setLikedPosts] = useState<string[]>([])
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       // Fetch user posts
//       fetchUserPosts(uId)
//     }
//   }, [user, currentUserId])

//   // Fetch user posts
//   const fetchUserPosts = async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const data: any = await api.get(`/api/posts/user/${userId}`)
//       const postsArray = Array.isArray(data) ? data : data.posts || []
//       setPosts(postsArray)

//       // Get liked posts
//       const likedPostIds = postsArray
//         .filter((post: any) => post.likes && post.likes.includes(String(currentUserId)))
//         .map((post: any) => post._id)
//       setLikedPosts(likedPostIds)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }

//   // Copy Profile Link
//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${displayName}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   // Block User
//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await api.post(`/users/${uId}/block`)
//       setBlockModal(false)
//       setMenuOpen(false)
//       // Optionally navigate away or show message
//       console.log('User blocked')
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   // Report User
//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await api.post(`/users/${uId}/report`)
//       setReportModal(false)
//       setMenuOpen(false)
//       console.log('User reported')
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   // Like/Unlike post
//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/api/posts/${postId}/like`)
      
//       setLikedPosts(prev => {
//         if (prev.includes(postId)) {
//           return prev.filter(id => id !== postId)
//         } else {
//           return [...prev, postId]
//         }
//       })

//       setPosts(prev => prev.map(post => {
//         if (post._id === postId) {
//           if (likedPosts.includes(postId)) {
//             return {
//               ...post,
//               likes: post.likes.filter((id: string) => id !== String(currentUserId))
//             }
//           } else {
//             return {
//               ...post,
//               likes: [...post.likes, String(currentUserId)]
//             }
//           }
//         }
//         return post
//       }))
//     } catch (err) {
//       console.error('Like xatolik:', err)
//     }
//   }

//   // Delete post
//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/api/posts/${postId}`)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {/* Copy Notification */}
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100] animate-fade-in-out">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" />
//                         <circle cx="12" cy="12" r="1" />
//                         <circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => setBlockModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Block
//                         </button>
//                         <button onClick={() => setReportModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== LOGOUT MODAL ===== */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => {
//                   session.clear()
//                   navigate('/login')
//                 }}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Log out
//               </button>
//               <button
//                 onClick={() => setLogoutModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== BLOCK CONFIRM MODAL ===== */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Block @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">They won't be able to see your posts or stories, and you won't see theirs.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleBlockUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Block
//               </button>
//               <button
//                 onClick={() => setBlockModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== REPORT CONFIRM MODAL ===== */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Help us understand the problem. This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleReportUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Report
//               </button>
//               <button
//                 onClick={() => setReportModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:bg-[#333333] transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== DELETE POST CONFIRMATION MODAL ===== */}
//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone. Your post will be permanently deleted.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => handleDeletePost(deleteConfirm)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Delete
//               </button>
//               <button
//                 onClick={() => setDeleteConfirm(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

























// import { useState, useEffect, useRef } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   // States
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   // New States
//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [likedPosts, setLikedPosts] = useState<string[]>([])
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

//   // Block state (YANGI)
//   const [isBlocked, setIsBlocked] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       // Block holatini tekshirish (YANGI)
//       const savedBlocks = localStorage.getItem('blocked_user_ids')
//       const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
//       setIsBlocked(blockedIds.includes(String(uId)))

//       // Fetch user posts
//       fetchUserPosts(uId)
//     }
//   }, [user, currentUserId])

//   // Fetch user posts
//   const fetchUserPosts = async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const data: any = await api.get(`/api/posts/user/${userId}`)
//       const postsArray = Array.isArray(data) ? data : data.posts || []
//       setPosts(postsArray)

//       // Get liked posts
//       const likedPostIds = postsArray
//         .filter((post: any) => post.likes && post.likes.includes(String(currentUserId)))
//         .map((post: any) => post._id)
//       setLikedPosts(likedPostIds)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }

//   // Copy Profile Link
//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${displayName}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   // Block User (BACKENDGA ULANDI)
//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return

//     const newBlocked = !isBlocked
//     setIsBlocked(newBlocked)
//     setBlockModal(false)
//     setMenuOpen(false)

//     const savedBlocks = localStorage.getItem('blocked_user_ids')
//     let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
//     if (newBlocked) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('blocked_user_ids', JSON.stringify(ids))

//     if (newBlocked && isFollowing) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
//       fIds = fIds.filter(id => id !== String(uId))
//       localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
//     }

//     try {
//       await userApi.block(uId)
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   // Report User
//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await api.post(`/users/${uId}/report`)
//       setReportModal(false)
//       setMenuOpen(false)
//       console.log('User reported')
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   // Like/Unlike post
//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/api/posts/${postId}/like`)

//       setLikedPosts(prev => {
//         if (prev.includes(postId)) {
//           return prev.filter(id => id !== postId)
//         } else {
//           return [...prev, postId]
//         }
//       })

//       setPosts(prev => prev.map(post => {
//         if (post._id === postId) {
//           if (likedPosts.includes(postId)) {
//             return {
//               ...post,
//               likes: post.likes.filter((id: string) => id !== String(currentUserId))
//             }
//           } else {
//             return {
//               ...post,
//               likes: [...post.likes, String(currentUserId)]
//             }
//           }
//         }
//         return post
//       }))
//     } catch (err) {
//       console.error('Like xatolik:', err)
//     }
//   }

//   // Delete post
//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/api/posts/${postId}`)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const formData = new FormData()
//       formData.append('fullName', editForm.fullName)
//       formData.append('bio', editForm.bio)
//       formData.append('website', editForm.website)
//       formData.append('username', editForm.username)
//       if (avatarFile) formData.append('avatar', avatarFile)

//       const updated: any = await api.put('/users/profile', formData)
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = await api.get(`/users/${uId}/${type}`)
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await api.post(`/users/${uId}/follow`)
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {/* Copy Notification */}
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100] animate-fade-in-out">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* ===== HEADER ===== */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" />
//                         <circle cx="12" cy="12" r="1" />
//                         <circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => setBlockModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           {isBlocked ? 'Unblock' : 'Block'}
//                         </button>
//                         <button onClick={() => setReportModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* ===== HIGHLIGHTS ===== */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* ===== TABS ===== */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== FOLLOWERS/FOLLOWING MODAL ===== */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== UNFOLLOW CONFIRM MODAL ===== */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== LOGOUT MODAL ===== */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => {
//                   session.clear()
//                   navigate('/login')
//                 }}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Log out
//               </button>
//               <button
//                 onClick={() => setLogoutModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== BLOCK CONFIRM MODAL ===== */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">
//                 {isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}
//               </p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">
//                 {isBlocked
//                   ? 'They will be able to see your profile and follow you again.'
//                   : "They won't be able to see your posts or stories, and you won't see theirs."}
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleBlockUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 {isBlocked ? 'Unblock' : 'Block'}
//               </button>
//               <button
//                 onClick={() => setBlockModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== REPORT CONFIRM MODAL ===== */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Help us understand the problem. This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleReportUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Report
//               </button>
//               <button
//                 onClick={() => setReportModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== EDIT PROFILE MODAL ===== */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:bg-[#333333] transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===== DELETE POST CONFIRMATION MODAL ===== */}
//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone. Your post will be permanently deleted.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => handleDeletePost(deleteConfirm)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Delete
//               </button>
//               <button
//                 onClick={() => setDeleteConfirm(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }























// import { useState, useEffect, useRef, useCallback } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && (username === currentUsername)
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   // States
//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [likedPosts, setLikedPosts] = useState<string[]>([])
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
//   const [isBlocked, setIsBlocked] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   // Fetch user posts - useCallback to prevent infinite loop
//   const fetchUserPosts = useCallback(async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const data: any = await userApi.getUserPosts(userId)
//       const postsArray = Array.isArray(data) ? data : data.posts || []
//       setPosts(postsArray)

//       const likedPostIds = postsArray
//         .filter((post: any) => post.likes && post.likes.includes(String(currentUserId)))
//         .map((post: any) => post._id)
//       setLikedPosts(likedPostIds)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }, [currentUserId])

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       const savedBlocks = localStorage.getItem('blocked_user_ids')
//       const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
//       setIsBlocked(blockedIds.includes(String(uId)))

//       fetchUserPosts(String(uId))
//     }
//   }, [user, currentUserId, fetchUserPosts])

//   // Copy Profile Link
//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${displayName}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   // Block User
//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return

//     const newBlocked = !isBlocked
//     setIsBlocked(newBlocked)
//     setBlockModal(false)
//     setMenuOpen(false)

//     const savedBlocks = localStorage.getItem('blocked_user_ids')
//     let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
//     if (newBlocked) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('blocked_user_ids', JSON.stringify(ids))

//     if (newBlocked && isFollowing) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
//       fIds = fIds.filter(id => id !== String(uId))
//       localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
//     }

//     try {
//       await userApi.block(String(uId))
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   // Report User
//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await userApi.report(String(uId))
//       setReportModal(false)
//       setMenuOpen(false)
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   // Like/Unlike post
//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/api/posts/${postId}/like`)

//       setLikedPosts(prev => {
//         if (prev.includes(postId)) {
//           return prev.filter(id => id !== postId)
//         } else {
//           return [...prev, postId]
//         }
//       })

//       setPosts(prev => prev.map(post => {
//         if (post._id === postId) {
//           if (likedPosts.includes(postId)) {
//             return {
//               ...post,
//               likes: post.likes.filter((id: string) => id !== String(currentUserId))
//             }
//           } else {
//             return {
//               ...post,
//               likes: [...post.likes, String(currentUserId)]
//             }
//           }
//         }
//         return post
//       }))
//     } catch (err) {
//       console.error('Like xatolik:', err)
//     }
//   }

//   // Delete post
//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/api/posts/${postId}`)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const updated: any = await userApi.updateProfile({
//         fullName: editForm.fullName,
//         bio: editForm.bio,
//         website: editForm.website,
//         username: editForm.username,
//         avatar: avatarFile || undefined,
//       })
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = type === 'followers'
//         ? await userApi.getFollowers(String(uId))
//         : await userApi.getFollowing(String(uId))
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return

//     if (isFollowing) {
//       setUnfollowTarget(user)
//       return
//     }

//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await userApi.follow(String(uId))
//     } catch (err) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       console.error('Follow error:', err)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await userApi.follow(String(uId))
//     } catch (err) {
//       setIsFollowing(true)
//       setFollowersCount(prev => prev + 1)
//       console.error('Unfollow error:', err)
//     }
//   }

//   const handleModalUnfollow = (targetUser: any) => {
//     setUnfollowTarget(targetUser)
//   }

//   const handleConfirmModalUnfollow = async () => {
//     const targetUser = unfollowTarget
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)

//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)

//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))

//     try {
//       await userApi.follow(String(uId))
//     } catch (err) {
//       console.error('Unfollow error:', err)
//     }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found or an error occurred.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100]">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" />
//                         <circle cx="12" cy="12" r="1" />
//                         <circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => setBlockModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           {isBlocked ? 'Unblock' : 'Block'}
//                         </button>
//                         <button onClick={() => setReportModal(true)} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}

//               {website && (
//                 <span
//                   onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')}
//                   className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer"
//                 >
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           <div className="flex flex-col items-center justify-center py-16 text-center">
//             <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//               <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                 <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                 <circle cx="12" cy="13" r="4" />
//               </svg>
//             </div>
//             <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//             <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//             <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//           </div>

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* MODALS - Same as before */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2">
//                   <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                 </svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button
//                         onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }}
//                         className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer"
//                       >
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">
//                 Unfollow @{unfollowTarget.username}?
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Unfollow
//               </button>
//               <button
//                 onClick={() => setUnfollowTarget(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => {
//                   session.clear()
//                   navigate('/login')
//                 }}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Log out
//               </button>
//               <button
//                 onClick={() => setLogoutModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">
//                 {isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}
//               </p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">
//                 {isBlocked
//                   ? 'They will be able to see your profile and follow you again.'
//                   : "They won't be able to see your posts or stories, and you won't see theirs."}
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleBlockUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 {isBlocked ? 'Unblock' : 'Block'}
//               </button>
//               <button
//                 onClick={() => setBlockModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Help us understand the problem. This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={handleReportUser}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Report
//               </button>
//               <button
//                 onClick={() => setReportModal(false)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">
//                 Change photo
//               </button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none focus:bg-[#333333] transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone. Your post will be permanently deleted.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button
//                 onClick={() => handleDeletePost(deleteConfirm)}
//                 className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Delete
//               </button>
//               <button
//                 onClick={() => setDeleteConfirm(null)}
//                 className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }



















// import { useState, useEffect, useRef, useCallback } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: string) => {
//   if (!avatar || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// const getMediaUrl = (media: string) => {
//   if (!media || media.trim() === '') return ''
//   if (media.startsWith('http')) return media
//   return `${BASE_URL}${media}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && username === currentUsername
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [likedPosts, setLikedPosts] = useState<string[]>([])
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
//   const [isBlocked, setIsBlocked] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   const fetchUserPosts = useCallback(async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const data: any = await userApi.getUserPosts(userId)
//       const postsArray = Array.isArray(data) ? data : data?.posts || []
//       setPosts(postsArray)
//       const likedPostIds = postsArray
//         .filter((post: any) => post.likes && post.likes.includes(String(currentUserId)))
//         .map((post: any) => post._id)
//       setLikedPosts(likedPostIds)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }, [currentUserId])

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       const savedBlocks = localStorage.getItem('blocked_user_ids')
//       const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
//       setIsBlocked(blockedIds.includes(String(uId)))

//       fetchUserPosts(String(uId))
//     }
//   }, [user, currentUserId, fetchUserPosts])

//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${username}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     const newBlocked = !isBlocked
//     setIsBlocked(newBlocked)
//     setBlockModal(false)
//     setMenuOpen(false)
//     const savedBlocks = localStorage.getItem('blocked_user_ids')
//     let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
//     if (newBlocked) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('blocked_user_ids', JSON.stringify(ids))
//     if (newBlocked && isFollowing) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
//       fIds = fIds.filter(id => id !== String(uId))
//       localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
//     }
//     try {
//       await userApi.block(String(uId))
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await userApi.report(String(uId))
//       setReportModal(false)
//       setMenuOpen(false)
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/posts/${postId}/like`)
//       setLikedPosts(prev =>
//         prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
//       )
//       setPosts(prev => prev.map(post => {
//         if (post._id !== postId) return post
//         const liked = likedPosts.includes(postId)
//         return {
//           ...post,
//           likes: liked
//             ? post.likes.filter((id: string) => id !== String(currentUserId))
//             : [...(post.likes || []), String(currentUserId)]
//         }
//       }))
//     } catch (err) {
//       console.error('Like xatolik:', err)
//     }
//   }

//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/posts/${postId}`)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const updated: any = await userApi.updateProfile({
//         fullName: editForm.fullName,
//         bio: editForm.bio,
//         website: editForm.website,
//         username: editForm.username,
//         avatar: avatarFile || undefined,
//       })
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const data: any = type === 'followers'
//         ? await userApi.getFollowers(String(uId))
//         : await userApi.getFollowing(String(uId))
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return
//     if (isFollowing) { setUnfollowTarget(user); return }
//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try {
//       await userApi.follow(String(uId))
//     } catch {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   const handleModalUnfollow = (targetUser: any) => setUnfollowTarget(targetUser)

//   const handleConfirmModalUnfollow = async () => {
//     const uId = unfollowTarget?._id || unfollowTarget?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100]">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* HEADER */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50 min-w-[180px]">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => { setBlockModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           {isBlocked ? 'Unblock' : 'Block'}
//                         </button>
//                         <button onClick={() => { setReportModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}
//               {website && (
//                 <span onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')} className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer">
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">Edit profile</button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">View archive</button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">Message</button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* HIGHLIGHTS */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* TABS */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           {/* POSTS GRID */}
//           {postsLoading ? (
//             <div className="flex justify-center py-16">
//               <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//             </div>
//           ) : posts.length > 0 ? (
//             <div className="grid grid-cols-3 gap-[3px] mt-1">
//               {posts.map((post: any) => (
//                 <div key={post._id} className="relative aspect-square group cursor-pointer overflow-hidden">
//                   <img
//                     src={getMediaUrl(post.media || post.image || '')}
//                     alt="post"
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6">
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
//                       {post.likes?.length ?? 0}
//                     </span>
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
//                       {post.comments?.length ?? 0}
//                     </span>
//                   </div>
//                   {isOwnProfile && (
//                     <button
//                       onClick={(e) => { e.stopPropagation(); setDeleteConfirm(post._id) }}
//                       className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full hidden group-hover:flex items-center justify-center text-white text-[12px] hover:bg-red-600 transition"
//                     >
//                       ✕
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//                 <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                   <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                   <circle cx="12" cy="13" r="4" />
//                 </svg>
//               </div>
//               <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//               <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//               <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//             </div>
//           )}

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans mt-10">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans mb-6">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* FOLLOWERS/FOLLOWING MODAL */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" /></svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }} className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer">
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* UNFOLLOW CONFIRM */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">Unfollow @{unfollowTarget.username}?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Unfollow</button>
//               <button onClick={() => setUnfollowTarget(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* LOGOUT MODAL */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => { session.clear(); navigate('/login') }} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Log out</button>
//               <button onClick={() => setLogoutModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* BLOCK MODAL */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">{isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">
//                 {isBlocked ? 'They will be able to see your profile and follow you again.' : "They won't be able to see your posts or stories."}
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleBlockUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">{isBlocked ? 'Unblock' : 'Block'}</button>
//               <button onClick={() => setBlockModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* REPORT MODAL */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleReportUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Report</button>
//               <button onClick={() => setReportModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT PROFILE MODAL */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">Change photo</button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* DELETE POST CONFIRM */}
//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => handleDeletePost(deleteConfirm)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Delete</button>
//               <button onClick={() => setDeleteConfirm(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





































// import { useState, useEffect, useRef, useCallback } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { api } from '@/shared/api/instance'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: any) => {
//   if (!avatar || typeof avatar !== 'string' || avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// const getMediaUrl = (media: any) => {
//   if (!media || typeof media !== 'string' || media.trim() === '') return ''
//   if (media.startsWith('http')) return media
//   return `${BASE_URL}${media}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && username === currentUsername
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [likedPosts, setLikedPosts] = useState<string[]>([])
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
//   const [isBlocked, setIsBlocked] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   const fetchUserPosts = useCallback(async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const res: any = await userApi.getUserPosts(userId)
//       const rawData = res?.data || res
//       const postsArray = Array.isArray(rawData) ? rawData : rawData?.posts || []
      
//       setPosts(postsArray)
//       const likedPostIds = postsArray
//         .filter((post: any) => post.likes && post.likes.includes(String(currentUserId)))
//         .map((post: any) => post._id)
//       setLikedPosts(likedPostIds)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }, [currentUserId])

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       const savedBlocks = localStorage.getItem('blocked_user_ids')
//       const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
//       setIsBlocked(blockedIds.includes(String(uId)))

//       fetchUserPosts(String(uId))
//     }
//   }, [user, currentUserId, fetchUserPosts])

//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${username}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     const newBlocked = !isBlocked
//     setIsBlocked(newBlocked)
//     setBlockModal(false)
//     setMenuOpen(false)
//     const savedBlocks = localStorage.getItem('blocked_user_ids')
//     let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
//     if (newBlocked) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('blocked_user_ids', JSON.stringify(ids))
//     if (newBlocked && isFollowing) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
//       fIds = fIds.filter(id => id !== String(uId))
//       localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
//     }
//     try {
//       await userApi.block(String(uId))
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await userApi.report(String(uId))
//       setReportModal(false)
//       setMenuOpen(false)
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/posts/${postId}/like`)
//       setLikedPosts(prev =>
//         prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]
//       )
//       setPosts(prev => prev.map(post => {
//         if (post._id !== postId) return post
//         const liked = likedPosts.includes(postId)
//         return {
//           ...post,
//           likes: liked
//             ? post.likes.filter((id: string) => id !== String(currentUserId))
//             : [...(post.likes || []), String(currentUserId)]
//         }
//       }))
//     } catch (err) {
//       console.error('Like xatolik:', err)
//     }
//   }

//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/posts/${postId}`)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const res: any = await userApi.updateProfile({
//         fullName: editForm.fullName,
//         bio: editForm.bio,
//         website: editForm.website,
//         username: editForm.username,
//         avatar: avatarFile || undefined,
//       })
//       const updated = res?.data || res
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const res: any = type === 'followers'
//         ? await userApi.getFollowers(String(uId))
//         : await userApi.getFollowing(String(uId))
//       const data = res?.data || res
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return
//     if (isFollowing) { setUnfollowTarget(user); return }
//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try {
//       await userApi.follow(String(uId))
//     } catch {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   const handleModalUnfollow = (targetUser: any) => setUnfollowTarget(targetUser)

//   const handleConfirmModalUnfollow = async () => {
//     const uId = unfollowTarget?._id || unfollowTarget?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100]">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">

//         {/* HEADER */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50 min-w-[180px]">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => { setBlockModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           {isBlocked ? 'Unblock' : 'Block'}
//                         </button>
//                         <button onClick={() => { setReportModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}
//               {website && (
//                 <span onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')} className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer">
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* HIGHLIGHTS */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* TABS */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           {/* POSTS GRID */}
//           {postsLoading ? (
//             <div className="flex justify-center py-16">
//               <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//             </div>
//           ) : posts.length > 0 ? (
//             <div className="grid grid-cols-3 gap-[3px] mt-1">
//               {posts.map((post: any) => (
//                 <div key={post._id} className="relative aspect-square group cursor-pointer overflow-hidden">
//                   <img
//                     src={getMediaUrl(post.media || post.image || '')}
//                     alt="post"
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6">
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
//                       {post.likes?.length ?? 0}
//                     </span>
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
//                       {post.comments?.length ?? 0}
//                     </span>
//                   </div>
//                   {isOwnProfile && (
//                     <button
//                       onClick={(e) => { e.stopPropagation(); setDeleteConfirm(post._id) }}
//                       className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full hidden group-hover:flex items-center justify-center text-white text-[12px] hover:bg-red-600 transition"
//                     >
//                       ✕
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//                 <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                   <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                   <circle cx="12" cy="13" r="4" />
//                 </svg>
//               </div>
//               <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//               <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//               <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//             </div>
//           )}

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans mt-10">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans mb-6">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== MODALS ===== */}
      
//       {/* FOLLOWERS/FOLLOWING MODAL */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" /></svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id || u.id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }} className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer">
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* UNFOLLOW CONFIRM */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">Unfollow @{unfollowTarget.username}?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Unfollow</button>
//               <button onClick={() => setUnfollowTarget(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* LOGOUT MODAL */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => { session.clear(); navigate('/login') }} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Log out</button>
//               <button onClick={() => setLogoutModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* BLOCK MODAL */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">{isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">
//                 {isBlocked ? 'They will be able to see your profile and follow you again.' : "They won't be able to see your posts or stories."}
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleBlockUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">{isBlocked ? 'Unblock' : 'Block'}</button>
//               <button onClick={() => setBlockModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* REPORT MODAL */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleReportUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Report</button>
//               <button onClick={() => setReportModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT PROFILE MODAL */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">Change photo</button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm]}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* DELETE POST CONFIRM */}
//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => handleDeletePost(deleteConfirm)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Delete</button>
//               <button onClick={() => setDeleteConfirm(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }


















// import { useState, useEffect, useRef, useCallback } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { useQuery } from '@tanstack/react-query'
// import { userApi } from '@/entities/user'
// import { postApi } from '@/entities/post'
// import { session } from '@/shared/lib/session'

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getAvatarUrl = (avatar: any) => {
//   if (!avatar || typeof avatar !== 'string') return ''
//   if (avatar.trim() === '') return ''
//   if (avatar.startsWith('http')) return avatar
//   return `${BASE_URL}${avatar}`
// }

// const getMediaUrl = (media: any) => {
//   if (!media || typeof media !== 'string') return ''
//   if (media.trim() === '') return ''
//   if (media.startsWith('http')) return media
//   return `${BASE_URL}${media}`
// }

// export default function ProfilePage() {
//   const { username: rawUsername } = useParams<{ username: string }>()
//   const username = rawUsername?.replace(':', '')
//   const navigate = useNavigate()

//   const currentUserData = localStorage.getItem('user_data')
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
//   const currentUserId = parsedUser?._id || parsedUser?.id || null
//   const currentUsername = parsedUser?.username || null

//   const { data: serverUser, isLoading, isError } = useQuery({
//     queryKey: ['user', 'profile', username],
//     queryFn: () => userApi.getByUsername(username || ''),
//     enabled: !!username && username !== 'username' && !username.startsWith(':'),
//     retry: false,
//   })

//   const isProfileMatch = !!username && username === currentUsername
//   const user = serverUser || (isProfileMatch ? parsedUser : null)

//   const [isFollowing, setIsFollowing] = useState(false)
//   const [followersCount, setFollowersCount] = useState(0)
//   const [followingCount, setFollowingCount] = useState(0)

//   const [modal, setModal] = useState<'followers' | 'following' | null>(null)
//   const [modalUsers, setModalUsers] = useState<any[]>([])
//   const [modalLoading, setModalLoading] = useState(false)
//   const [modalSearch, setModalSearch] = useState('')
//   const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

//   const [editModal, setEditModal] = useState(false)
//   const [logoutModal, setLogoutModal] = useState(false)
//   const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
//   const [avatarFile, setAvatarFile] = useState<File | null>(null)
//   const [avatarPreview, setAvatarPreview] = useState('')
//   const [editLoading, setEditLoading] = useState(false)
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [menuOpen, setMenuOpen] = useState(false)
//   const [blockModal, setBlockModal] = useState(false)
//   const [reportModal, setReportModal] = useState(false)
//   const [copyNotification, setCopyNotification] = useState(false)
//   const [posts, setPosts] = useState<any[]>([])
//   const [postsLoading, setPostsLoading] = useState(false)
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
//   const [isBlocked, setIsBlocked] = useState(false)

//   const isOwnProfile =
//     (user?._id && user._id === currentUserId) ||
//     (user?.id && user.id === currentUserId) ||
//     isProfileMatch

//   const fetchUserPosts = useCallback(async (userId: string) => {
//     setPostsLoading(true)
//     try {
//       const res: any = await postApi.getUserPosts(userId)
//       const rawData = res?.data || res
//       const postsArray = Array.isArray(rawData) ? rawData : rawData?.posts || []
//       setPosts(postsArray)
//     } catch (err) {
//       console.error('User posts yuklashda xatolik:', err)
//       setPosts([])
//     } finally {
//       setPostsLoading(false)
//     }
//   }, [])

//   useEffect(() => {
//     if (user) {
//       const uId = user._id || user.id
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       const followedIds = savedFollows ? JSON.parse(savedFollows) : []
//       const isCurrentlyFollowed = followedIds.includes(String(uId))
//       setIsFollowing(isCurrentlyFollowed)

//       const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
//       const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

//       if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
//         setFollowersCount(baseFollowersCount + 1)
//       } else {
//         setFollowersCount(baseFollowersCount)
//       }
//       setFollowingCount(baseFollowingCount)

//       const savedBlocks = localStorage.getItem('blocked_user_ids')
//       const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
//       setIsBlocked(blockedIds.includes(String(uId)))

//       fetchUserPosts(String(uId))
//     }
//   }, [user, currentUserId, fetchUserPosts])

//   const handleCopyProfileLink = async () => {
//     const profileUrl = `${window.location.origin}/profile/${username}`
//     try {
//       await navigator.clipboard.writeText(profileUrl)
//       setCopyNotification(true)
//       setTimeout(() => setCopyNotification(false), 2000)
//     } catch (err) {
//       console.error('Copy failed:', err)
//     }
//   }

//   const handleBlockUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     const newBlocked = !isBlocked
//     setIsBlocked(newBlocked)
//     setBlockModal(false)
//     setMenuOpen(false)
//     const savedBlocks = localStorage.getItem('blocked_user_ids')
//     let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
//     if (newBlocked) {
//       if (!ids.includes(String(uId))) ids.push(String(uId))
//     } else {
//       ids = ids.filter(id => id !== String(uId))
//     }
//     localStorage.setItem('blocked_user_ids', JSON.stringify(ids))
//     if (newBlocked && isFollowing) {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//       const savedFollows = localStorage.getItem('followed_user_ids')
//       let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
//       fIds = fIds.filter(id => id !== String(uId))
//       localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
//     }
//     try {
//       await userApi.block(String(uId))
//     } catch (err) {
//       console.error('Block error:', err)
//     }
//   }

//   const handleReportUser = async () => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     try {
//       await userApi.report(String(uId))
//       setReportModal(false)
//       setMenuOpen(false)
//     } catch (err) {
//       console.error('Report error:', err)
//     }
//   }

//   const handleDeletePost = async (postId: string) => {
//     try {
//       await postApi.delete(postId)
//       setPosts(prev => prev.filter(post => post._id !== postId))
//       setDeleteConfirm(null)
//     } catch (err) {
//       console.error('Delete xatolik:', err)
//     }
//   }

//   const openEditModal = () => {
//     setEditForm({
//       fullName: user?.fullName || '',
//       bio: user?.bio || '',
//       website: user?.website || '',
//       username: user?.username || '',
//     })
//     setAvatarPreview(getAvatarUrl(user?.avatar || ''))
//     setAvatarFile(null)
//     setEditModal(true)
//   }

//   const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0]
//     if (!file) return
//     setAvatarFile(file)
//     setAvatarPreview(URL.createObjectURL(file))
//   }

//   const handleEditSave = async () => {
//     setEditLoading(true)
//     try {
//       const res: any = await userApi.updateProfile({
//         fullName: editForm.fullName,
//         bio: editForm.bio,
//         website: editForm.website,
//         username: editForm.username,
//         avatar: avatarFile || undefined,
//       })
//       const updated = res?.data || res
//       session.setUser(updated)
//       localStorage.setItem('user_data', JSON.stringify(updated))
//       setEditModal(false)
//       window.location.reload()
//     } catch (err) {
//       console.error('Edit profile error:', err)
//     } finally {
//       setEditLoading(false)
//     }
//   }

//   const openModal = async (type: 'followers' | 'following') => {
//     const uId = user?._id || user?.id
//     if (!uId) return
//     setModal(type)
//     setModalSearch('')
//     setModalLoading(true)
//     try {
//       const res: any = type === 'followers'
//         ? await userApi.getFollowers(String(uId))
//         : await userApi.getFollowing(String(uId))
//       const data = res?.data || res
//       setModalUsers(Array.isArray(data) ? data : [])
//     } catch {
//       setModalUsers([])
//     } finally {
//       setModalLoading(false)
//     }
//   }

//   const handleFollowToggle = async () => {
//     const uId = user?._id || user?.id
//     if (!uId || isOwnProfile) return
//     if (isFollowing) { setUnfollowTarget(user); return }
//     setIsFollowing(true)
//     setFollowersCount(prev => prev + 1)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     if (!ids.includes(String(uId))) ids.push(String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try {
//       await userApi.follow(String(uId))
//     } catch {
//       setIsFollowing(false)
//       setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     }
//   }

//   const handleConfirmUnfollow = async (targetUser: any) => {
//     const uId = targetUser?._id || targetUser?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setIsFollowing(false)
//     setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   const handleModalUnfollow = (targetUser: any) => setUnfollowTarget(targetUser)

//   const handleConfirmModalUnfollow = async () => {
//     const uId = unfollowTarget?._id || unfollowTarget?.id
//     if (!uId) return
//     setUnfollowTarget(null)
//     setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
//     setFollowingCount(prev => prev > 0 ? prev - 1 : 0)
//     const savedFollows = localStorage.getItem('followed_user_ids')
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
//     ids = ids.filter(id => id !== String(uId))
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids))
//     try { await userApi.follow(String(uId)) } catch { }
//   }

//   if (isLoading && !user) {
//     return (
//       <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
//         <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//       </div>
//     )
//   }

//   if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
//     return (
//       <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
//         <p className="text-[16px] text-[#a8a8a8]">User not found.</p>
//         <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
//           Go Back
//         </button>
//       </div>
//     )
//   }

//   const displayName = user?.username ?? ''
//   const fullName = user?.fullName ?? ''
//   const avatar = getAvatarUrl(user?.avatar ?? '')
//   const bio = user?.bio ?? ''
//   const website = user?.website ?? ''

//   const filteredModalUsers = modalUsers.filter((u: any) =>
//     u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
//     u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
//   )

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white relative">
//       {copyNotification && (
//         <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100]">
//           ✓ Profile link copied!
//         </div>
//       )}

//       <div className="mx-auto max-w-[935px] px-4 py-10">
//         {/* HEADER */}
//         <header className="mb-11 px-4">
//           <div className="flex items-start gap-8 mb-6 ml-[100px]">
//             <div className="relative shrink-0">
//               {avatar ? (
//                 <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
//               ) : (
//                 <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
//                   {displayName?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               {isOwnProfile && (
//                 <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
//                     <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                     <circle cx="12" cy="13" r="4" />
//                   </svg>
//                 </button>
//               )}
//               <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
//             </div>

//             <div className="flex flex-col gap-1.5 pt-7 flex-1">
//               <div className="flex items-center gap-4">
//                 <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
//                 {isOwnProfile ? (
//                   <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                     <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
//                   </button>
//                 ) : (
//                   <div className="relative">
//                     <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
//                       </svg>
//                     </button>
//                     {menuOpen && (
//                       <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50 min-w-[180px]">
//                         <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           Copy profile link
//                         </button>
//                         <button onClick={() => { setBlockModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
//                           {isBlocked ? 'Unblock' : 'Block'}
//                         </button>
//                         <button onClick={() => { setReportModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
//                           Report
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

//               <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
//                 <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
//                   <b className='font-semibold text-[15px]'>{followersCount}</b> followers
//                 </span>
//                 <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
//                   <b className='font-semibold text-[15px]'>{followingCount}</b> following
//                 </span>
//               </div>

//               {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}
//               {website && (
//                 <span onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')} className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer">
//                   {website}
//                 </span>
//               )}
//             </div>
//           </div>

//           <div className="flex gap-3 w-[590px] ml-[100px]">
//             {isOwnProfile ? (
//               <>
//                 <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   Edit profile
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
//                   View archive
//                 </button>
//               </>
//             ) : (
//               <>
//                 <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
//                   {isFollowing ? "Following" : "Follow"}
//                 </button>
//                 <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
//                   Message
//                 </button>
//               </>
//             )}
//           </div>
//         </header>

//         {/* HIGHLIGHTS */}
//         <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
//           <div className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
//             <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
//             <span className="text-[12px] font-sans font-medium">New</span>
//           </div>
//         </div>

//         {/* TABS */}
//         <div>
//           <div className="flex justify-center gap-45">
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
//               <div className="w-10 border-t border-white"></div>
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
//             </button>
//             <button className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
//               <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
//             </button>
//           </div>
//           <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

//           {/* POSTS GRID */}
//           {postsLoading ? (
//             <div className="flex justify-center py-16">
//               <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//             </div>
//           ) : posts.length > 0 ? (
//             <div className="grid grid-cols-3 gap-[3px] mt-1">
//               {posts.map((post: any) => (
//                 <div key={post._id} className="relative aspect-square group cursor-pointer overflow-hidden">
//                   <img
//                     src={getMediaUrl(post.media || post.image || '')}
//                     alt="post"
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6">
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
//                       {post.likes?.length ?? 0}
//                     </span>
//                     <span className="text-white font-bold text-[15px] flex items-center gap-1">
//                       <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
//                       {post.comments?.length ?? 0}
//                     </span>
//                   </div>
//                   {isOwnProfile && (
//                     <button
//                       onClick={(e) => { e.stopPropagation(); setDeleteConfirm(post._id) }}
//                       className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full hidden group-hover:flex items-center justify-center text-white text-[12px] hover:bg-red-600 transition"
//                     >
//                       ✕
//                     </button>
//                   )}
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="flex flex-col items-center justify-center py-16 text-center">
//               <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
//                 <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
//                   <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
//                   <circle cx="12" cy="13" r="4" />
//                 </svg>
//               </div>
//               <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
//               <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
//               <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
//             </div>
//           )}

//           <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans mt-10">
//             {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
//               <a key={link} href="#" className="hover:underline transition">{link}</a>
//             ))}
//           </div>
//           <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans mb-6">
//             <span className="cursor-pointer hover:underline transition">English ˇ</span>
//             <span>© 2026 Instagram from Meta</span>
//           </div>
//         </div>
//       </div>

//       {/* ===== MODALS ===== */}
      
//       {/* FOLLOWERS/FOLLOWING MODAL */}
//       {modal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
//               <div className="w-6" />
//               <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
//               <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" /></svg>
//               </button>
//             </div>
//             <div className="px-4 py-3 border-b border-[#2a2a2a]">
//               <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
//                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg>
//                 <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
//               </div>
//             </div>
//             <div className="overflow-y-auto flex-1">
//               {modalLoading ? (
//                 <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
//               ) : filteredModalUsers.length === 0 ? (
//                 <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
//               ) : (
//                 filteredModalUsers.map((u: any) => (
//                   <div key={u._id || u.id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
//                     <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
//                       {u.avatar && typeof u.avatar === 'string' && u.avatar.trim() !== '' ? (
//                         <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
//                       ) : (
//                         <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
//                           {u.username?.charAt(0).toUpperCase()}
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-[14px] font-semibold text-white">{u.username}</p>
//                         {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
//                       </div>
//                     </div>
//                     {modal === 'following' && (
//                       <button onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }} className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer">
//                         Following
//                       </button>
//                     )}
//                   </div>
//                 ))
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* UNFOLLOW CONFIRM */}
//       {unfollowTarget && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               {unfollowTarget.avatar && typeof unfollowTarget.avatar === 'string' && unfollowTarget.avatar.trim() !== '' ? (
//                 <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
//                   {unfollowTarget.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <p className="text-[16px] text-white text-center mb-6">Unfollow @{unfollowTarget.username}?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Unfollow</button>
//               <button onClick={() => setUnfollowTarget(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* LOGOUT MODAL */}
//       {logoutModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Log out</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => { session.clear(); navigate('/login') }} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Log out</button>
//               <button onClick={() => setLogoutModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* BLOCK MODAL */}
//       {blockModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">{isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">
//                 {isBlocked ? 'They will be able to see your profile and follow you again.' : "They won't be able to see your posts or stories."}
//               </p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleBlockUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">{isBlocked ? 'Unblock' : 'Block'}</button>
//               <button onClick={() => setBlockModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* REPORT MODAL */}
//       {reportModal && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-2 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
//               <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">This won't let the user know who reported them.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={handleReportUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Report</button>
//               <button onClick={() => setReportModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT PROFILE MODAL */}
//       {editModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
//               <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
//               <p className="text-[16px] font-semibold text-white">Edit profile</p>
//               <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
//                 {editLoading ? 'Saving...' : 'Done'}
//               </button>
//             </div>
//             <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
//               {avatarPreview ? (
//                 <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
//               ) : (
//                 <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
//                   {editForm.username?.charAt(0).toUpperCase()}
//                 </div>
//               )}
//               <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">Change photo</button>
//             </div>
//             <div className="flex flex-col gap-4 px-6 py-5">
//               {[
//                 { label: 'Name', key: 'fullName', placeholder: 'Name' },
//                 { label: 'Username', key: 'username', placeholder: 'Username' },
//                 { label: 'Bio', key: 'bio', placeholder: 'Bio' },
//                 { label: 'Website', key: 'website', placeholder: 'Website' },
//               ].map(({ label, key, placeholder }) => (
//                 <div key={key}>
//                   <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
//                   <input
//                     type="text"
//                     placeholder={placeholder}
//                     value={editForm[key as keyof typeof editForm] || ''}
//                     onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
//                     className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none transition"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* DELETE POST CONFIRM */}
//       {deleteConfirm && (
//         <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
//           <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex flex-col items-center pt-8 pb-4 px-4">
//               <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
//               <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone.</p>
//             </div>
//             <div className="border-t border-[#2a2a2a]">
//               <button onClick={() => handleDeletePost(deleteConfirm)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Delete</button>
//               <button onClick={() => setDeleteConfirm(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }





























import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/entities/user'
import { postApi } from '@/entities/post'
import { session } from '@/shared/lib/session'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'

const getAvatarUrl = (avatar: any) => {
  if (!avatar || typeof avatar !== 'string') return ''
  if (avatar.trim() === '') return ''
  if (avatar.startsWith('http')) return avatar
  return `${BASE_URL}${avatar}`
}

// Backend turli nomda qaytarishi mumkin (media, image, imageUrl, photo, url, images[0]) — hammasini tekshiramiz
const getMediaUrl = (post: any) => {
  if (!post) return ''
  if (Array.isArray(post.media) && post.media[0]?.url) {
    const mediaUrl = post.media[0].url
    return mediaUrl.startsWith('http') ? mediaUrl : `${BASE_URL}${mediaUrl}`
  }
  if (post.media?.url) {
    const mediaUrl = post.media.url
    return mediaUrl.startsWith('http') ? mediaUrl : `${BASE_URL}${mediaUrl}`
  }
  const candidate =
    post.media ||
    post.image ||
    post.imageUrl ||
    post.photo ||
    post.url ||
    (Array.isArray(post.images) ? post.images[0] : '') ||
    ''
  if (!candidate || typeof candidate !== 'string' || candidate.trim() === '') return ''
  if (candidate.startsWith('http')) return candidate
  return `${BASE_URL}${candidate}`
}

const getPostMediaType = (post: any) => {
  if (Array.isArray(post?.media) && post.media[0]?.type) return post.media[0].type
  if (post?.media?.type) return post.media.type
  const url = getMediaUrl(post).toLowerCase()
  return url.endsWith('.mp4') || url.endsWith('.mov') || url.endsWith('.webm') ? 'video' : 'image'
}

const getArchiveKey = (userId?: string | null) => `instagram_archive_${userId || 'me'}`
const getHighlightsKey = (userId?: string | null) => `instagram_highlights_${userId || 'me'}`

const readLocalList = (key: string) => {
  try {
    const saved = localStorage.getItem(key)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

const writeLocalList = (key: string, value: any[]) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const getPostAuthor = (post: any, fallback: any) => (
  post?.author || post?.user || post?.owner || fallback || {}
)

const getCommentAuthorName = (comment: any) => (
  comment?.author?.username ||
  comment?.user?.username ||
  comment?.owner?.username ||
  comment?.sender?.username ||
  comment?.username ||
  comment?.authorName ||
  'unknown'
)

const getLikeName = (like: any) => {
  if (!like || typeof like === 'string') return ''
  return like.username || like.user?.username || like.author?.username || like.fullName || ''
}

const mergeComments = (post: any, commentsData: any) => {
  const raw = commentsData?.data || commentsData
  const comments = Array.isArray(raw) ? raw : raw?.comments || raw?.data || []
  return comments.length ? { ...post, comments, commentsCount: comments.length } : post
}

export default function ProfilePage() {
  const { username: rawUsername } = useParams<{ username: string }>()
  const username = rawUsername?.replace(':', '')
  const navigate = useNavigate()

  const currentUserData = localStorage.getItem('user_data')
  const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
  const currentUserId = parsedUser?._id || parsedUser?.id || null
  const currentUsername = parsedUser?.username || null

  const { data: serverUser, isLoading, isError } = useQuery({
    queryKey: ['user', 'profile', username],
    queryFn: () => userApi.getByUsername(username || ''),
    enabled: !!username && username !== 'username' && !username.startsWith(':'),
    retry: false,
  })

  const isProfileMatch = !!username && username === currentUsername
  const user = serverUser || (isProfileMatch ? parsedUser : null)

  const [isFollowing, setIsFollowing] = useState(false)
  const [followersCount, setFollowersCount] = useState(0)
  const [followingCount, setFollowingCount] = useState(0)

  const [modal, setModal] = useState<'followers' | 'following' | null>(null)
  const [modalUsers, setModalUsers] = useState<any[]>([])
  const [modalLoading, setModalLoading] = useState(false)
  const [modalSearch, setModalSearch] = useState('')
  const [unfollowTarget, setUnfollowTarget] = useState<any>(null)

  const [editModal, setEditModal] = useState(false)
  const [logoutModal, setLogoutModal] = useState(false)
  const [editForm, setEditForm] = useState({ fullName: '', bio: '', website: '', username: '' })
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarPreview, setAvatarPreview] = useState('')
  const [editLoading, setEditLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [menuOpen, setMenuOpen] = useState(false)
  const [blockModal, setBlockModal] = useState(false)
  const [reportModal, setReportModal] = useState(false)
  const [copyNotification, setCopyNotification] = useState(false)
  const [posts, setPosts] = useState<any[]>([])
  const [savedPosts, setSavedPosts] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState<'posts' | 'reels' | 'saved' | 'reposts' | 'tagged'>('posts')
  const [postsLoading, setPostsLoading] = useState(false)
  const [savedLoading, setSavedLoading] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [isBlocked, setIsBlocked] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [archivedPosts, setArchivedPosts] = useState<any[]>([])
  const [highlightOpen, setHighlightOpen] = useState(false)
  const [highlightName, setHighlightName] = useState('')
  const [highlights, setHighlights] = useState<any[]>([])

  // Post detail modal (YANGI)
  const [selectedPost, setSelectedPost] = useState<any>(null)

  const isOwnProfile =
    (user?._id && user._id === currentUserId) ||
    (user?.id && user.id === currentUserId) ||
    isProfileMatch

  const fetchUserPosts = useCallback(async (userId: string) => {
    setPostsLoading(true)
    try {
      const res: any = await postApi.getUserPosts(userId)
      const rawData = res?.data || res
      const postsArray = Array.isArray(rawData) ? rawData : rawData?.posts || []
      setPosts(postsArray)
    } catch (err) {
      console.error('User posts yuklashda xatolik:', err)
      setPosts([])
    } finally {
      setPostsLoading(false)
    }
  }, [])

  const fetchSavedPosts = useCallback(async () => {
    setSavedLoading(true)
    try {
      const res: any = await postApi.getSaved()
      const rawData = res?.data || res
      const postsArray = Array.isArray(rawData) ? rawData : rawData?.posts || []
      setSavedPosts(postsArray)
    } catch (err) {
      console.error('Saved posts yuklashda xatolik:', err)
      setSavedPosts([])
    } finally {
      setSavedLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) {
      const uId = user._id || user.id
      const savedFollows = localStorage.getItem('followed_user_ids')
      const followedIds = savedFollows ? JSON.parse(savedFollows) : []
      const isCurrentlyFollowed = followedIds.includes(String(uId))
      setIsFollowing(isCurrentlyFollowed)

      const baseFollowersCount = Array.isArray(user.followers) ? user.followers.length : 0
      const baseFollowingCount = Array.isArray(user.following) ? user.following.length : 0

      if (isCurrentlyFollowed && Array.isArray(user.followers) && currentUserId && !user.followers.includes(currentUserId)) {
        setFollowersCount(baseFollowersCount + 1)
      } else {
        setFollowersCount(baseFollowersCount)
      }
      setFollowingCount(baseFollowingCount)

      const savedBlocks = localStorage.getItem('blocked_user_ids')
      const blockedIds = savedBlocks ? JSON.parse(savedBlocks) : []
      setIsBlocked(blockedIds.includes(String(uId)))
      setArchivedPosts(readLocalList(getArchiveKey(String(uId))))
      setHighlights(readLocalList(getHighlightsKey(String(uId))))

      fetchUserPosts(String(uId))
      if (isOwnProfile) fetchSavedPosts()
    }
  }, [user, currentUserId, fetchUserPosts, fetchSavedPosts, isOwnProfile])

  const handleCopyProfileLink = async () => {
    const profileUrl = `${window.location.origin}/profile/${username}`
    try {
      await navigator.clipboard.writeText(profileUrl)
      setCopyNotification(true)
      setTimeout(() => setCopyNotification(false), 2000)
    } catch (err) {
      console.error('Copy failed:', err)
    }
  }

  const handleBlockUser = async () => {
    const uId = user?._id || user?.id
    if (!uId) return
    const newBlocked = !isBlocked
    setIsBlocked(newBlocked)
    setBlockModal(false)
    setMenuOpen(false)
    const savedBlocks = localStorage.getItem('blocked_user_ids')
    let ids: string[] = savedBlocks ? JSON.parse(savedBlocks) : []
    if (newBlocked) {
      if (!ids.includes(String(uId))) ids.push(String(uId))
    } else {
      ids = ids.filter(id => id !== String(uId))
    }
    localStorage.setItem('blocked_user_ids', JSON.stringify(ids))
    if (newBlocked && isFollowing) {
      setIsFollowing(false)
      setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
      const savedFollows = localStorage.getItem('followed_user_ids')
      let fIds: string[] = savedFollows ? JSON.parse(savedFollows) : []
      fIds = fIds.filter(id => id !== String(uId))
      localStorage.setItem('followed_user_ids', JSON.stringify(fIds))
    }
    try {
      await userApi.block(String(uId))
    } catch (err) {
      console.error('Block error:', err)
    }
  }

  const handleReportUser = async () => {
    const uId = user?._id || user?.id
    if (!uId) return
    try {
      await userApi.report(String(uId))
      setReportModal(false)
      setMenuOpen(false)
    } catch (err) {
      console.error('Report error:', err)
    }
  }

  const handleDeletePost = async (postId: string) => {
    try {
      await postApi.delete(postId)
      setPosts(prev => prev.filter(post => post._id !== postId))
      setArchivedPosts(prev => {
        const next = prev.filter(post => post._id !== postId)
        writeLocalList(getArchiveKey(currentUserId), next)
        return next
      })
      setDeleteConfirm(null)
      setSelectedPost(null)
    } catch (err) {
      console.error('Delete xatolik:', err)
    }
  }

  const handleArchivePost = (post: any) => {
    if (!post?._id) return
    const nextArchive = [post, ...archivedPosts.filter(item => item._id !== post._id)]
    setArchivedPosts(nextArchive)
    writeLocalList(getArchiveKey(currentUserId), nextArchive)
    setPosts(prev => prev.filter(item => item._id !== post._id))
    setSelectedPost(null)
  }

  const handleRestorePost = (post: any) => {
    if (!post?._id) return
    const nextArchive = archivedPosts.filter(item => item._id !== post._id)
    setArchivedPosts(nextArchive)
    writeLocalList(getArchiveKey(currentUserId), nextArchive)
    setPosts(prev => prev.some(item => item._id === post._id) ? prev : [post, ...prev])
    setSelectedPost(null)
  }

  const handleCreateHighlight = () => {
    const title = highlightName.trim() || 'Highlight'
    const cover = avatar || getMediaUrl(posts[0])
    const nextHighlights = [
      { id: `highlight-${Date.now()}`, title, cover },
      ...highlights,
    ]
    setHighlights(nextHighlights)
    writeLocalList(getHighlightsKey(currentUserId), nextHighlights)
    setHighlightName('')
    setHighlightOpen(false)
  }

  const handleOpenPost = async (post: any) => {
    setSelectedPost(post)
    try {
      const [postRes, commentsRes] = await Promise.allSettled([
        postApi.getById(post._id),
        postApi.getComments(post._id),
      ])
      const freshRaw = postRes.status === 'fulfilled' ? (postRes.value?.data || postRes.value) : post
      const freshPost = freshRaw?.post || freshRaw?.data || freshRaw || post
      const withComments = commentsRes.status === 'fulfilled' ? mergeComments(freshPost, commentsRes.value) : freshPost
      setSelectedPost(withComments)
    } catch (err) {
      console.error('Post detail yuklashda xatolik:', err)
    }
  }

  const handleUnsaveSavedPost = async (postId: string) => {
    try {
      await postApi.save(postId)
      setSavedPosts(prev => prev.filter(post => post._id !== postId))
      const saved = localStorage.getItem('saved_posts_status')
      const savedMap = saved ? new Map(JSON.parse(saved)) : new Map()
      savedMap.delete(postId)
      localStorage.setItem('saved_posts_status', JSON.stringify(Array.from(savedMap.entries())))
    } catch (err) {
      console.error('Unsave xatolik:', err)
    }
  }

  const openEditModal = () => {
    setEditForm({
      fullName: user?.fullName || '',
      bio: user?.bio || '',
      website: user?.website || '',
      username: user?.username || '',
    })
    setAvatarPreview(getAvatarUrl(user?.avatar || ''))
    setAvatarFile(null)
    setEditModal(true)
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
  }

  const handleEditSave = async () => {
    setEditLoading(true)
    try {
      const res: any = await userApi.updateProfile({
        fullName: editForm.fullName,
        bio: editForm.bio,
        website: editForm.website,
        username: editForm.username,
        avatar: avatarFile || undefined,
      })
      const updated = res?.data || res
      session.setUser(updated)
      localStorage.setItem('user_data', JSON.stringify(updated))
      setEditModal(false)
      window.location.reload()
    } catch (err) {
      console.error('Edit profile error:', err)
    } finally {
      setEditLoading(false)
    }
  }

  const openModal = async (type: 'followers' | 'following') => {
    const uId = user?._id || user?.id
    if (!uId) return
    setModal(type)
    setModalSearch('')
    setModalLoading(true)
    try {
      const res: any = type === 'followers'
        ? await userApi.getFollowers(String(uId))
        : await userApi.getFollowing(String(uId))
      const data = res?.data || res
      setModalUsers(Array.isArray(data) ? data : [])
    } catch {
      setModalUsers([])
    } finally {
      setModalLoading(false)
    }
  }

  const handleFollowToggle = async () => {
    const uId = user?._id || user?.id
    if (!uId || isOwnProfile) return
    if (isFollowing) { setUnfollowTarget(user); return }
    setIsFollowing(true)
    setFollowersCount(prev => prev + 1)
    const savedFollows = localStorage.getItem('followed_user_ids')
    let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
    if (!ids.includes(String(uId))) ids.push(String(uId))
    localStorage.setItem('followed_user_ids', JSON.stringify(ids))
    try {
      await userApi.follow(String(uId))
    } catch {
      setIsFollowing(false)
      setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
    }
  }

  const handleConfirmUnfollow = async (targetUser: any) => {
    const uId = targetUser?._id || targetUser?.id
    if (!uId) return
    setUnfollowTarget(null)
    setIsFollowing(false)
    setFollowersCount(prev => prev > 0 ? prev - 1 : 0)
    const savedFollows = localStorage.getItem('followed_user_ids')
    let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
    ids = ids.filter(id => id !== String(uId))
    localStorage.setItem('followed_user_ids', JSON.stringify(ids))
    try { await userApi.follow(String(uId)) } catch { }
  }

  const handleModalUnfollow = (targetUser: any) => setUnfollowTarget(targetUser)

  const handleConfirmModalUnfollow = async () => {
    const uId = unfollowTarget?._id || unfollowTarget?.id
    if (!uId) return
    setUnfollowTarget(null)
    setModalUsers(prev => prev.filter((item: any) => (item._id || item.id) !== uId))
    setFollowingCount(prev => prev > 0 ? prev - 1 : 0)
    const savedFollows = localStorage.getItem('followed_user_ids')
    let ids: string[] = savedFollows ? JSON.parse(savedFollows) : []
    ids = ids.filter(id => id !== String(uId))
    localStorage.setItem('followed_user_ids', JSON.stringify(ids))
    try { await userApi.follow(String(uId)) } catch { }
  }

  if (isLoading && !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0d0f12]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
      </div>
    )
  }

  if ((isError && !user) || !user || !username || username === 'username' || username.startsWith(':')) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0d0f12] text-white">
        <p className="text-[16px] text-[#a8a8a8]">User not found.</p>
        <button onClick={() => navigate(-1)} className="mt-4 bg-[#262626] border border-[#363636] text-white font-semibold text-[14px] px-6 py-2 rounded-xl hover:bg-[#363636] transition cursor-pointer">
          Go Back
        </button>
      </div>
    )
  }

  const displayName = user?.username ?? ''
  const fullName = user?.fullName ?? ''
  const avatar = getAvatarUrl(user?.avatar ?? '')
  const bio = user?.bio ?? ''
  const website = user?.website ?? ''

  const filteredModalUsers = modalUsers.filter((u: any) =>
    u.username?.toLowerCase().includes(modalSearch.toLowerCase()) ||
    u.fullName?.toLowerCase().includes(modalSearch.toLowerCase())
  )

  const visiblePosts = activeTab === 'saved'
    ? savedPosts
    : activeTab === 'reels'
      ? posts.filter((post: any) => getPostMediaType(post) === 'video')
      : activeTab === 'posts'
        ? posts
        : []
  const visibleLoading = activeTab === 'saved' ? savedLoading : activeTab === 'posts' || activeTab === 'reels' ? postsLoading : false

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white relative">
      {copyNotification && (
        <div className="fixed top-4 right-4 bg-[#262626] px-4 py-2 rounded-lg text-white text-sm z-[100]">
          ✓ Profile link copied!
        </div>
      )}

      <div className="mx-auto max-w-[935px] px-4 py-10">
        {/* HEADER */}
        <header className="mb-11 px-4">
          <div className="flex items-start gap-8 mb-6 ml-[100px]">
            <div className="relative shrink-0">
              {avatar ? (
                <img src={avatar} alt="avatar" className="h-[150px] w-[150px] rounded-full object-cover" />
              ) : (
                <div className="h-[150px] w-[150px] rounded-full bg-[#262626] flex items-center justify-center text-white font-bold text-[50px]">
                  {displayName?.charAt(0).toUpperCase()}
                </div>
              )}
              {isOwnProfile && (
                <button onClick={() => fileInputRef.current?.click()} className="absolute bottom-2 right-2 w-8 h-8 bg-[#0095f6] rounded-full flex items-center justify-center hover:bg-[#1877f2] transition">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </button>
              )}
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </div>

            <div className="flex flex-col gap-1.5 pt-7 flex-1">
              <div className="flex items-center gap-4">
                <h2 className="text-[23px] font-bold font-sans">{displayName}</h2>
                {isOwnProfile ? (
                  <button onClick={() => setLogoutModal(true)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
                    <img className='w-[24px] h-[23px]' src="/imgs/nas.png" alt="settings" />
                  </button>
                ) : (
                  <div className="relative">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center justify-center rounded-full p-1 hover:opacity-60 transition">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
                      </svg>
                    </button>
                    {menuOpen && (
                      <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg overflow-hidden z-50 min-w-[180px]">
                        <button onClick={() => { handleCopyProfileLink(); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-white text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
                          Copy profile link
                        </button>
                        <button onClick={() => { setBlockModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] border-b border-[#2a2a2a] transition">
                          {isBlocked ? 'Unblock' : 'Block'}
                        </button>
                        <button onClick={() => { setReportModal(true); setMenuOpen(false) }} className="block w-full text-left px-4 py-3 text-red-500 text-[14px] hover:bg-[#2a2a2a] transition">
                          Report
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {fullName && <p className="text-[14px] font-normal font-sans text-gray-300">{fullName}</p>}

              <div className="flex gap-5 text-[15px] font-normal font-sans mt-2">
                <span><b className='font-semibold text-[15px]'>{posts.length}</b> posts</span>
                <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('followers')}>
                  <b className='font-semibold text-[15px]'>{followersCount}</b> followers
                </span>
                <span className="cursor-pointer hover:opacity-70 transition" onClick={() => openModal('following')}>
                  <b className='font-semibold text-[15px]'>{followingCount}</b> following
                </span>
              </div>

              {bio && <p className="text-[14px] font-normal font-sans text-white mt-1">{bio}</p>}
              {website && (
                <span onClick={() => window.open(website.startsWith('http') ? website : `https://${website}`, '_blank')} className="text-[14px] font-medium text-[#0095f6] hover:underline mt-0.5 cursor-pointer">
                  {website}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-3 w-[590px] ml-[100px]">
            {isOwnProfile ? (
              <>
                <button onClick={openEditModal} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
                  Edit profile
                </button>
                <button onClick={() => setArchiveOpen(true)} className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-medium font-sans hover:bg-[#363636] cursor-pointer transition">
                  View archive
                </button>
              </>
            ) : (
              <>
                <button onClick={handleFollowToggle} className={`flex-1 rounded-xl py-[11px] text-[14px] font-semibold font-sans transition cursor-pointer ${isFollowing ? "bg-[#262626] text-white hover:bg-[#363636]" : "bg-[#0095f6] text-white hover:bg-[#1877f2]"}`}>
                  {isFollowing ? "Following" : "Follow"}
                </button>
                <button className="flex-1 rounded-xl bg-[#262626] py-[11px] text-[14px] font-semibold font-sans hover:bg-[#363636] text-white cursor-pointer transition">
                  Message
                </button>
              </>
            )}
          </div>
        </header>

        {/* HIGHLIGHTS */}
        <div className="mb-11 flex gap-8 ml-[100px] mt-[10px]">
          {highlights.map((item) => (
            <div key={item.id} className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
              <span className="flex h-[83px] w-[83px] items-center justify-center overflow-hidden rounded-full border border-[#363636] bg-[#1a1a1a] p-[3px]">
                {item.cover ? (
                  <img className="h-full w-full rounded-full object-cover" src={item.cover} alt={item.title} />
                ) : (
                  <span className="text-[22px] font-semibold">{String(item.title || 'H').charAt(0).toUpperCase()}</span>
                )}
              </span>
              <span className="max-w-[84px] truncate text-[12px] font-sans font-medium">{item.title}</span>
            </div>
          ))}
          <div onClick={() => setHighlightOpen(true)} className="flex flex-col items-center gap-2 cursor-pointer hover:opacity-70 transition">
            <span><img className='w-[83px] h-[83px]' src="/imgs/new.png" alt="new" /></span>
            <span className="text-[12px] font-sans font-medium">New</span>
          </div>
        </div>

        {/* TABS */}
        <div>
          <div className="flex justify-center gap-45">
            <button onClick={() => setActiveTab('posts')} className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
              <img className='w-[21px] h-[25px] mb-3' src="/imgs/post.png" alt="posts" />
              {activeTab === 'posts' && <div className="w-10 border-t border-white"></div>}
            </button>
            <button onClick={() => setActiveTab('reels')} className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
              <img className='w-[24px] h-[24px] mb-3' src="/imgs/video.png" alt="reels" />
              {activeTab === 'reels' && <div className="w-10 border-t border-white"></div>}
            </button>
            <button onClick={() => setActiveTab('saved')} className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
              <img className='w-[19px] h-[22px] mb-3' src="/imgs/save.png" alt="saved" />
              {activeTab === 'saved' && <div className="w-10 border-t border-white"></div>}
            </button>
            <button onClick={() => setActiveTab('reposts')} className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
              <img className='w-[25px] h-[25px] mb-3' src="/imgs/repost.png" alt="reposts" />
              {activeTab === 'reposts' && <div className="w-10 border-t border-white"></div>}
            </button>
            <button onClick={() => setActiveTab('tagged')} className="flex flex-col items-center pt-3 text-white hover:opacity-70 transition">
              <img className='w-[27px] h-[25px] mb-3' src="/imgs/end.png" alt="tagged" />
              {activeTab === 'tagged' && <div className="w-10 border-t border-white"></div>}
            </button>
          </div>
          <hr className="h-[0.5px] w-full border-0 bg-zinc-800" />

          {/* POSTS GRID */}
          {visibleLoading ? (
            <div className="flex justify-center py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
            </div>
          ) : visiblePosts.length > 0 ? (
            <div className="grid grid-cols-3 gap-[3px] mt-1">
              {visiblePosts.map((post: any) => (
                <div
                  key={post._id}
                  className="relative aspect-square group cursor-pointer overflow-hidden bg-[#1a1a1a]"
                  onClick={() => handleOpenPost(post)}
                >
                  <img
                    src={getMediaUrl(post)}
                    alt="post"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-6">
                    <span className="text-white font-bold text-[15px] flex items-center gap-1">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
                      {post.likes?.length ?? 0}
                    </span>
                    <span className="text-white font-bold text-[15px] flex items-center gap-1">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
                      {post.comments?.length ?? 0}
                    </span>
                  </div>
                  {isOwnProfile && (
                    <button
                      onClick={(e) => { e.stopPropagation(); activeTab === 'saved' ? handleUnsaveSavedPost(post._id) : setDeleteConfirm(post._id) }}
                      className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full hidden group-hover:flex items-center justify-center text-white text-[12px] hover:bg-red-600 transition"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-5 flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 border-white">
                <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h2 className="mb-3 text-[28px] font-extrabold">Share Photos</h2>
              <p className="mb-4 text-[14px] text-white font-sans">When you share photos, they will appear on your profile.</p>
              <button className="text-[14px] font-semibold text-blue-300 hover:text-white font-sans transition">Share your first photo</button>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#a8a8a8] mb-4 font-sans mt-10">
            {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Popular', 'Instagram Lite', 'Meta AI', 'Threads', 'Contact Uploading & Non-Users', 'Meta Verified'].map((link) => (
              <a key={link} href="#" className="hover:underline transition">{link}</a>
            ))}
          </div>
          <div className="flex justify-center gap-4 text-[12px] text-[#a8a8a8] font-sans mb-6">
            <span className="cursor-pointer hover:underline transition">English ˇ</span>
            <span>© 2026 Instagram from Meta</span>
          </div>
        </div>
      </div>

      {/* ===== MODALS ===== */}

      {/* FOLLOWERS/FOLLOWING MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setModal(null)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] max-h-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-4 border-b border-[#2a2a2a]">
              <div className="w-6" />
              <p className="text-[16px] font-semibold text-white capitalize">{modal}</p>
              <button onClick={() => setModal(null)} className="text-white hover:opacity-70 transition">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" /></svg>
              </button>
            </div>
            <div className="px-4 py-3 border-b border-[#2a2a2a]">
              <div className="flex items-center gap-2 bg-[#2a2a2a] rounded-lg px-3 py-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg>
                <input type="text" placeholder="Search" value={modalSearch} onChange={e => setModalSearch(e.target.value)} className="bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none w-full" />
              </div>
            </div>
            <div className="overflow-y-auto flex-1">
              {modalLoading ? (
                <div className="flex justify-center py-10"><div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>
              ) : filteredModalUsers.length === 0 ? (
                <p className="text-center text-[14px] text-[#a8a8a8] py-10">No users found.</p>
              ) : (
                filteredModalUsers.map((u: any) => (
                  <div key={u._id || u.id} className="flex items-center justify-between px-4 py-3 hover:bg-[#2a2a2a] transition">
                    <div className="flex items-center gap-3 cursor-pointer flex-1" onClick={() => { setModal(null); navigate(`/profile/${u.username}`) }}>
                      {u.avatar && typeof u.avatar === 'string' && u.avatar.trim() !== '' ? (
                        <img src={getAvatarUrl(u.avatar)} alt={u.username} className="w-10 h-10 rounded-full object-cover shrink-0" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[16px] shrink-0">
                          {u.username?.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="text-[14px] font-semibold text-white">{u.username}</p>
                        {u.fullName && <p className="text-[12px] text-[#a8a8a8]">{u.fullName}</p>}
                      </div>
                    </div>
                    {modal === 'following' && (
                      <button onClick={(e) => { e.stopPropagation(); handleModalUnfollow(u) }} className="text-[13px] font-semibold text-white bg-[#363636] px-4 py-1.5 rounded-lg hover:bg-[#444] transition ml-2 shrink-0 cursor-pointer">
                        Following
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* UNFOLLOW CONFIRM */}
      {unfollowTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setUnfollowTarget(null)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-4 px-4">
              {unfollowTarget.avatar && typeof unfollowTarget.avatar === 'string' && unfollowTarget.avatar.trim() !== '' ? (
                <img src={getAvatarUrl(unfollowTarget.avatar)} alt={unfollowTarget.username} className="w-20 h-20 rounded-full object-cover mb-4" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px] mb-4">
                  {unfollowTarget.username?.charAt(0).toUpperCase()}
                </div>
              )}
              <p className="text-[16px] text-white text-center mb-6">Unfollow @{unfollowTarget.username}?</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={() => modal ? handleConfirmModalUnfollow() : handleConfirmUnfollow(unfollowTarget)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Unfollow</button>
              <button onClick={() => setUnfollowTarget(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* LOGOUT MODAL */}
      {logoutModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setLogoutModal(false)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-2 px-4">
              <p className="text-[18px] font-bold text-white mb-1">Log out</p>
              <p className="text-[14px] text-[#a8a8a8] mb-4">Are you sure you want to log out?</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={() => { session.clear(); navigate('/login')  }} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Log out</button>
              <button onClick={() => setLogoutModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* BLOCK MODAL */}
      {blockModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(false)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-2 px-4">
              <p className="text-[18px] font-bold text-white mb-1">{isBlocked ? `Unblock @${displayName}?` : `Block @${displayName}?`}</p>
              <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">
                {isBlocked ? 'They will be able to see your profile and follow you again.' : "They won't be able to see your posts or stories."}
              </p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={handleBlockUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">{isBlocked ? 'Unblock' : 'Block'}</button>
              <button onClick={() => setBlockModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* REPORT MODAL */}
      {reportModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setReportModal(false)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-2 px-4">
              <p className="text-[18px] font-bold text-white mb-1">Report @{displayName}?</p>
              <p className="text-[14px] text-[#a8a8a8] mb-4 text-center">This won't let the user know who reported them.</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={handleReportUser} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Report</button>
              <button onClick={() => setReportModal(false)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {editModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setEditModal(false)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[500px] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a]">
              <button onClick={() => setEditModal(false)} className="text-white hover:opacity-70 text-[14px] transition">Cancel</button>
              <p className="text-[16px] font-semibold text-white">Edit profile</p>
              <button onClick={handleEditSave} disabled={editLoading} className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition">
                {editLoading ? 'Saving...' : 'Done'}
              </button>
            </div>
            <div className="flex flex-col items-center py-6 border-b border-[#2a2a2a]">
              {avatarPreview ? (
                <img src={avatarPreview} alt="avatar" className="w-20 h-20 rounded-full object-cover" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[28px]">
                  {editForm.username?.charAt(0).toUpperCase()}
                </div>
              )}
              <button onClick={() => fileInputRef.current?.click()} className="mt-3 text-[14px] font-semibold text-[#0095f6] hover:text-white cursor-pointer transition">Change photo</button>
            </div>
            <div className="flex flex-col gap-4 px-6 py-5">
              {[
                { label: 'Name', key: 'fullName', placeholder: 'Name' },
                { label: 'Username', key: 'username', placeholder: 'Username' },
                { label: 'Bio', key: 'bio', placeholder: 'Bio' },
                { label: 'Website', key: 'website', placeholder: 'Website' },
              ].map(({ label, key, placeholder }) => (
                <div key={key}>
                  <p className="text-[12px] text-[#a8a8a8] mb-1">{label}</p>
                  <input
                    type="text"
                    placeholder={placeholder}
                    value={editForm[key as keyof typeof editForm] || ''}
                    onChange={e => setEditForm(prev => ({ ...prev, [key]: e.target.value }))}
                    className="w-full bg-[#2a2a2a] rounded-lg px-4 py-2.5 text-[14px] text-white placeholder-[#555] outline-none transition"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DELETE POST CONFIRM */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-4 px-4">
              <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
              <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone.</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={() => handleDeletePost(deleteConfirm)} className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer">Delete</button>
              <button onClick={() => setDeleteConfirm(null)} className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {highlightOpen && (
        <div className="fixed inset-0 z-[62] flex items-center justify-center bg-black/60" onClick={() => setHighlightOpen(false)}>
          <div className="w-[380px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={e => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-5 py-4 text-center">
              <p className="text-[16px] font-semibold text-white">New highlight</p>
            </div>
            <div className="px-5 py-5">
              <input
                value={highlightName}
                onChange={(e) => setHighlightName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleCreateHighlight() }}
                placeholder="Highlight name"
                className="w-full rounded-lg bg-[#262626] px-4 py-3 text-[14px] text-white outline-none placeholder-[#a8a8a8]"
              />
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button onClick={handleCreateHighlight} className="w-full border-b border-[#2a2a2a] py-3.5 text-[14px] font-bold text-[#0095f6] hover:bg-[#2a2a2a]">Add</button>
              <button onClick={() => setHighlightOpen(false)} className="w-full py-3.5 text-[14px] text-white hover:bg-[#2a2a2a]">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {archiveOpen && (
        <div className="fixed inset-0 z-[62] flex items-center justify-center bg-black/70" onClick={() => setArchiveOpen(false)}>
          <div className="flex max-h-[82vh] w-[720px] flex-col overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#2a2a2a] px-5 py-4">
              <p className="text-[16px] font-semibold text-white">Archive</p>
              <button onClick={() => setArchiveOpen(false)} className="text-white hover:opacity-70">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            {archivedPosts.length === 0 ? (
              <p className="py-12 text-center text-[14px] text-[#a8a8a8]">No archived posts.</p>
            ) : (
              <div className="grid grid-cols-3 gap-[3px] overflow-y-auto p-4">
                {archivedPosts.map((post) => (
                  <button
                    key={post._id}
                    onClick={() => { setArchiveOpen(false); setSelectedPost(post) }}
                    className="aspect-square overflow-hidden bg-black"
                  >
                    {getPostMediaType(post) === 'video' ? (
                      <video src={getMediaUrl(post)} className="h-full w-full object-cover" muted />
                    ) : (
                      <img src={getMediaUrl(post)} alt="archive" className="h-full w-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* POST DETAIL MODAL (YANGI) */}
      {selectedPost && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/80" onClick={() => setSelectedPost(null)}>
          <div className="bg-[#1a1a1a] rounded-xl flex max-w-[935px] w-[90vw] max-h-[90vh] overflow-hidden" onClick={e => e.stopPropagation()}>
            {/* Image side */}
            <div className="flex-1 bg-black flex items-center justify-center">
              {getPostMediaType(selectedPost) === 'video' ? (
                <video
                  src={getMediaUrl(selectedPost)}
                  className="max-h-[90vh] w-full object-contain"
                  controls
                  playsInline
                />
              ) : (
                <img
                  src={getMediaUrl(selectedPost)}
                  alt="post"
                  className="max-h-[90vh] w-full object-contain"
                />
              )}
            </div>

            {/* Info side */}
            <div className="w-[340px] shrink-0 flex flex-col border-l border-[#2a2a2a]">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2a2a2a]">
                {(() => {
                  const author = getPostAuthor(selectedPost, user)
                  const authorName = author?.username || displayName
                  const authorAvatar = getAvatarUrl(author?.avatar) || avatar
                  return authorAvatar ? (
                    <img src={authorAvatar} alt={authorName} className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#363636] flex items-center justify-center text-white font-bold text-[12px]">
                      {authorName?.charAt(0).toUpperCase()}
                    </div>
                  )
                })()}
                <p className="text-[14px] font-semibold text-white">
                  {getPostAuthor(selectedPost, user)?.username || displayName}
                </p>
                {isOwnProfile && (
                  <button
                    onClick={() => { setDeleteConfirm(selectedPost._id) }}
                    className="ml-auto text-red-500 text-[13px] font-semibold hover:opacity-70 transition mr-2"
                  >
                    Delete
                  </button>
                )}
                {isOwnProfile && (
                  archivedPosts.some(post => post._id === selectedPost._id) ? (
                    <button onClick={() => handleRestorePost(selectedPost)} className="text-[#0095f6] text-[13px] font-semibold hover:opacity-70 transition mr-2">
                      Restore
                    </button>
                  ) : (
                    <button onClick={() => handleArchivePost(selectedPost)} className="text-white text-[13px] font-semibold hover:opacity-70 transition mr-2">
                      Archive
                    </button>
                  )
                )}
                <button onClick={() => setSelectedPost(null)} className={`${isOwnProfile ? '' : 'ml-auto'} text-white hover:opacity-70 transition`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-3">
                {selectedPost.caption && (
                  <p className="text-[14px] text-white mb-4">
                    <span className="font-semibold">{getPostAuthor(selectedPost, user)?.username || displayName}</span> {selectedPost.caption}
                  </p>
                )}
                {(selectedPost.comments || []).length === 0 && (
                  <p className="text-[13px] text-[#a8a8a8]">No comments yet.</p>
                )}
                {(selectedPost.comments || []).map((c: any, i: number) => (
                  <div key={c._id || i} className="mb-3 flex gap-3">
                    <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full bg-[#363636] flex items-center justify-center text-[11px] font-bold">
                      {c.author?.avatar || c.user?.avatar ? (
                        <img src={getAvatarUrl(c.author?.avatar || c.user?.avatar)} alt={getCommentAuthorName(c)} className="h-full w-full object-cover" />
                      ) : (
                        getCommentAuthorName(c).charAt(0).toUpperCase()
                      )}
                    </div>
                    <p className="text-[14px] text-white">
                      <span className="font-semibold">{getCommentAuthorName(c)}</span> {c.text || c.comment || c.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#2a2a2a] px-4 py-3">
                {(() => {
                  const likes = selectedPost.likes || []
                  const names = likes.map(getLikeName).filter(Boolean)
                  const count = selectedPost.likesCount ?? likes.length ?? 0
                  if (names.length > 0) {
                    const shown = names.slice(0, 2).join(', ')
                    const extra = count > names.length ? ` and ${count - names.length} others` : names.length > 2 ? ` and ${names.length - 2} others` : ''
                    return <p className="text-[14px] font-semibold text-white">Liked by {shown}{extra}</p>
                  }
                  return (
                    <p className="text-[14px] font-semibold text-white">
                      {count} {count === 1 ? 'like' : 'likes'}
                    </p>
                  )
                })()}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
