// pages/feed — asosiy lenta (hozircha placeholder, API keyin ulanadi)

// export default function FeedPage() {
//   return (
//     <div className="mx-auto max-w-[470px] py-6">
//       <h2 className="mb-4 text-lg font-semibold">Lenta</h2>
//       <div className="space-y-4">
//         {[1, 2, 3].map((i) => (
//           <div key={i} className="rounded-lg border border-gray-200 bg-white">
//             <div className="flex items-center gap-3 p-3">
//               <div className="h-9 w-9 rounded-full bg-gray-200" />
//               <div className="h-3 w-24 rounded bg-gray-200" />
//             </div>
//             <div className="aspect-square w-full bg-gray-100" />
//             <div className="space-y-2 p-3">
//               <div className="h-3 w-32 rounded bg-gray-200" />
//               <div className="h-3 w-48 rounded bg-gray-100" />
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }




// const STORIES = [
//   { id: 1, username: 'behruz_kh' },
//   { id: 2, username: 'us1manov' },
//   { id: 3, username: 'shaxriyor_mma' },
//   { id: 4, username: 'sardor_3518' },
//   { id: 5, username: 'beaxy_028' },
//   { id: 6, username: 'jxsbhcew' },
//   { id: 7, username: 'azamatov_07' },
//   { id: 8, username: 'sotimboyev_09' },
//   { id: 9, username: 'krinchlar' },
// ]

// const POSTS = [
//   { id: 1, username: 'abdulkhamidov.61', location: 'MOSCOW', time: '19h', likes: 124, repost: 30, caption: 'Amazing view 🌃' },
//   { id: 2, username: 'ssrrrr_7', location: 'TASHKENT', time: '2h', likes: 89, caption: 'Good times 🙌' },
//   { id: 3, username: 'bea1y_x', location: '', time: '5h', likes: 201, caption: '✨' },
// ]

// const SUGGESTIONS = [
//   { id: 1, username: 'swagmiracl', sub: 'Suggested for you' },
//   { id: 2, username: 'lesbayeva_02_', sub: 'Followed by ayish__em + 1 more' },
//   { id: 3, username: '1badullayeva_17', sub: 'Followed by 9_b_vospominar' },
//   { id: 4, username: 'tot samiy 800', sub: 'Suggested for you' },
//   { id: 5, username: 'shirin 🤍', sub: 'Followed by ulug.23_' },
// ]

// const AVATAR_LIST = [
//   { id: 1, avatar: '/imgs/avatar.png', username: 'behruz_kh' },
//   { id: 2, avatar: '/imgs/avatar2.png', username: 'us1manov' },
//   { id: 3, avatar: '/imgs/avatar3.png', username: 'shaxriyor' },
//   { id: 4, avatar: '/imgs/avatar4.png', username: 'sardor_3' },
//   { id: 5, avatar: '/imgs/avatar5.png', username: 'beaxy_028' },
//   { id: 6, avatar: '/imgs/avatar6.png', username: 'jxsbhcew' },
//   { id: 7, avatar: '/imgs/avatar7.png', username: 'azamato' },
// ];


// export default function FeedPage() {

//   return (
//     <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen">

//       {/* ── Markaziy feed ── */}
//       <div className="w-full max-w-[470px]">

//         {/* Stories */}
//         <div className="-ml-[50px] pb-3">
//           <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
//             {STORIES.map((s) => (
//               // 3. flex-shrink-0: elementlar siqilib ketmasligi uchun
//               <div key={s.id} className="flex flex-col gap-1 items-center flex-shrink-0">
//                 <div className="w-21 h-21 rounded-full p-[3px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                   <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
//                     <div className="w-full h-full rounded-full overflow-hidden">
//                     </div>
//                   </div>
//                 </div>
//                 <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">
//                   {s.username}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Posts */}
//         {POSTS.map((post) => (
//           <div key={post.id} className="mb-4 w-[450px] rounded-[10px]">

//             {/* Post header */}
//             <div className="relative w-full"> {/* Parent konteyner relative bo'lishi shart */}

//               {/* POST HEADER: Absolute orqali vidio ustiga chiqarildi */}
//               <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
//                 <div className="flex items-center gap-2.5">
//                   {/* Profil rasmi */}
//                   <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                     <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12]" />
//                   </div>
//                   {/* Username va Location */}
//                   <div className="flex items-center gap-1">
//                     <p className="text-[14px] font-medium text-white">{post.username}</p>
//                     <span className="text-[#a8a8a8] text-[14px]">• {post.time}</span>
//                   </div>
//                 </div>

//                 {/* Follow va Options */}
//                 <div className="flex items-center gap-3">
//                   <button className="text-[14px] font-[600] text-white font-sans">Follow</button>
//                   <button className="text-white">
//                     <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
//                       <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="19" r="1.5" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>

//               {/* VIDIO YOKI RASM QISMI */}
//               <div className="w-[450px] h-[570px] bg-black rounded-[10px]">
//                 {/* Video komponentingiz shu yerda */}
//               </div>
//             </div>

//             {/* Post image */}
//             <div className="w-[450px]" />

//             {/* Actions */}
//   <div className="px-3 pt-8 pb-2">
//   <div className="flex items-center justify-between mb-2">
//     <div className="flex items-center gap-4">
//       {/* Like ikonka va soni */}
//       <div className="flex items-center gap-1.5">
//         <button className="text-white">
//           <img className="w-[27px] h-[26px]" src="/imgs/notification.png" alt="" />
//         </button>
//         <span className="text-[14px] font-semibold text-white font-sans">{post.likes}</span>
//       </div>

//       {/* Comment ikonka (soni yo'q bo'lsa faqat ikonka) */}
//       <button className="text-white">
//         <img className="w-[23px] h-[23px]" src="/imgs/cament.png" alt="" />
//       </button>

//       {/* <button className="text-white">
//         <img className="w-[22px] h-[25px]" src="/imgs/oq.png" alt="" />
//          <span className="text-[14px] font-semibold text-white">{post.repost}</span>
//       </button> */}

//          <div className="flex items-center gap-2">
//         <button className="text-white">
//           <img className="w-[22px] h-[25px]" src="/imgs/oq.png" alt="" />
//         </button>
//         <span className="text-[14px] font-semibold text-white font-sans">{post.repost}</span>
//       </div>

//       <button className="text-white">
//         <img className="w-[26px] h-[24px]" src="/imgs/send.png" alt="" />
//       </button>
//     </div>

//     <button className="text-white">
//       <img className="w-[21px] h-[24px]" src="/imgs/save.png" alt="" />
//     </button>
//   </div>

  
//   <p className="text-[14px] text-white">
//     <span className="font-medium font-sans">{post.username}</span> {post.caption}
//   </p>
// </div>
//           </div>
//         ))}
//       </div>

//       {/* ── O'ng panel ── */}
//       {/* ── O'ng panel ── */}
//       <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
//         {/* User Info */}
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-full bg-[#333]" />
//             <div>
//               <p className="text-[14px] font-[540] text-white font-sans">nigmaatillayeyev</p>
//               <p className="text-[14px] text-[#a8a8a8] font-normal">Азиз 👣</p>
//             </div>
//           </div>
//           <button className="text-[13px] font-[500] text-blue-300 font-sans">Switch</button>
//         </div>

//         {/* Suggested for you */}
//         <div className="flex items-center justify-between mb-4 mt-6">
//           <p className="text-[14px] font-[540] text-[white] font-sans">Suggested for you</p>
//           <button className="text-[12px] font-[500] text-white font-sans">See all</button>
//         </div>

//         {/* Suggestions List */}
//         {SUGGESTIONS.map((s) => (
//           <div key={s.id} className="flex items-center justify-between mb-4">
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 rounded-full bg-[#333]" />
//               <div>
//                 {/* Bu yerda asosiy qalinlik 550 */}
//                 <p className="text-[14px] font-[550] text-white leading-[18px]  font-sans">{s.username}</p>
//                 <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">{s.sub}</p>
//               </div>
//             </div>
//             <button className="text-[12px] font-[600] text-blue-300  font-sans">Follow</button>
//           </div>
//         ))}

//         {/* Footer */}
//         <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
//           {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
//             <span key={item} className="cursor-pointer hover:underline text-[#737373]">
//               {item}
//               {index !== 9 && <span className="mx-[2px]">·</span>}
//             </span>
//           ))}
//         </div>
//         <p className="mt-5 text-[12px] text-[#737373] font-normal uppercase">© 2026 INSTAGRAM FROM META</p>
//       </div>

//     </div>
//   )
// }




































// import { useEffect, useState } from 'react';
// import { api } from '@/shared/api/instance';
// import { useNavigate } from 'react-router-dom'
// const STORIES = [
//   { id: 1, username: 'behruz_kh' },
//   { id: 2, username: 'us1manov' },
//   { id: 3, username: 'shaxriyor_mma' },
//   { id: 4, username: 'sardor_3518' },
//   { id: 5, username: 'beaxy_028' },
//   { id: 6, username: 'jxsbhcew' },
//   { id: 7, username: 'azamatov_07' },
//   { id: 8, username: 'sotimboyev_09' },
//   { id: 9, username: 'krinchlar' },
// ]

// const POSTS = [
//   { id: 1, username: 'abdulkhamidov.61', location: 'MOSCOW', time: '19h', likes: 124, repost: 30, caption: 'Amazing view 🌃' },
//   { id: 2, username: 'ssrrrr_7', location: 'TASHKENT', time: '2h', likes: 89, caption: 'Good times 🙌' },
//   { id: 3, username: 'bea1y_x', location: '', time: '5h', likes: 201, caption: '✨' },
// ]

// export default function FeedPage() {
//   const [suggestions, setSuggestions] = useState<any[]>([]);

//   useEffect(() => {
//     // Backenddan ma'lumotni olish
//     api.get('/users/suggestions')
//       .then((data: any) => {
//         setSuggestions(data);
//       })
//       .catch((err) => console.error("Suggestions yuklashda xatolik:", err));
//   }, []);

  
//   return (
//     <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen">
//       <div className="w-full max-w-[470px]">
//         {/* Stories */}
//         <div className="-ml-[50px] pb-3">
//           <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
//             {STORIES.map((s) => (
//               <div key={s.id} className="flex flex-col gap-1 items-center flex-shrink-0">
//                 <div className="w-21 h-21 rounded-full p-[3px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                   <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
//                     <div className="w-full h-full rounded-full overflow-hidden"></div>
//                   </div>
//                 </div>
//                 <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">{s.username}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Posts */}
//         {POSTS.map((post) => (
//           <div key={post.id} className="mb-4 w-[450px] rounded-[10px]">
//             <div className="relative w-full">
//               <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
//                 <div className="flex items-center gap-2.5">
//                   <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                     <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12]" />
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <p className="text-[14px] font-medium text-white">{post.username}</p>
//                     <span className="text-[#a8a8a8] text-[14px]">• {post.time}</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <button className="text-[14px] font-[600] text-white font-sans">Follow</button>
//                 </div>
//               </div>
//               <div className="w-[450px] h-[570px] bg-black rounded-[10px]" />
//             </div>
//             <div className="px-3 pt-8 pb-2">
//               <div className="flex items-center justify-between mb-2">
//                 <div className="flex items-center gap-4">
//                   <button className="text-white"><img className="w-[27px] h-[26px]" src="/imgs/notification.png" alt="" /></button>
//                   <span className="text-[14px] font-semibold text-white font-sans">{post.likes}</span>
//                   <button className="text-white"><img className="w-[23px] h-[23px]" src="/imgs/cament.png" alt="" /></button>
//                   <div className="flex items-center gap-2">
//                     <button className="text-white"><img className="w-[22px] h-[25px]" src="/imgs/oq.png" alt="" /></button>
//                     <span className="text-[14px] font-semibold text-white font-sans">{post.repost}</span>
//                   </div>
//                   <button className="text-white"><img className="w-[26px] h-[24px]" src="/imgs/send.png" alt="" /></button>
//                 </div>
//                 <button className="text-white"><img className="w-[21px] h-[24px]" src="/imgs/save.png" alt="" /></button>
//               </div>
//               <p className="text-[14px] text-white">
//                 <span className="font-medium font-sans">{post.username}</span> {post.caption}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* O'ng panel */}
//       <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-full bg-[#333]" />
//             <div>
//               <p className="text-[14px] font-[540] text-white font-sans">nigmaatillayeyev</p>
//               <p className="text-[14px] text-[#a8a8a8] font-normal">Азиз 👣</p>
//             </div>
//           </div>
//           <button className="text-[13px] font-[500] text-blue-300 font-sans">Switch</button>
//         </div>

//         <div className="flex items-center justify-between mb-4 mt-6">
//           <p className="text-[14px] font-[540] text-[white] font-sans">Suggested for you</p>
//           <button className="text-[12px] font-[500] text-white font-sans">See all</button>
//         </div>

//         {/* Backenddan kelgan dinamik ro'yxat */}
//    {suggestions.map((s: any) => (
//   <div key={s.id} className="flex items-center justify-between mb-4">
//     <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/profile/${s.username}`)}>
//               <div className="w-8 h-8 rounded-full bg-[#333]" />
//               <div>
//                 <p className="text-[14px] font-[550] text-white leading-[18px] font-sans">{s.username}</p>
//                 <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">Suggested for you</p>
//               </div>
//             </div>
//             <button className="text-[12px] font-[600] text-blue-300 font-sans">Follow</button>
//           </div>
//         ))}

//         <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
//           {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
//             <span key={item} className="cursor-pointer hover:underline text-[#737373]">
//               {item}
//               {index !== 9 && <span className="mx-[2px]">·</span>}
//             </span>
//           ))}
//         </div>
//         <p className="mt-5 text-[12px] text-[#737373] font-normal uppercase">© 2026 INSTAGRAM FROM META</p>
//       </div>
//     </div>
//   )
// }




























// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { api } from '@/shared/api/instance';

// const STORIES = [
//   { id: 1, username: 'behruz_kh' },
//   { id: 2, username: 'us1manov' },
//   { id: 3, username: 'shaxriyor_mma' },
//   { id: 4, username: 'sardor_3518' },
//   { id: 5, username: 'beaxy_028' },
//   { id: 6, username: 'jxsbhcew' },
//   { id: 7, username: 'azamatov_07' },
//   { id: 8, username: 'sotimboyev_09' },
//   { id: 9, username: 'krinchlar' },
// ]

// const POSTS = [
//   { id: 1, username: 'abdulkhamidov.61', location: 'MOSCOW', time: '19h', likes: 124, repost: 30, caption: 'Amazing view 🌃' },
//   { id: 2, username: 'ssrrrr_7', location: 'TASHKENT', time: '2h', likes: 89, caption: 'Good times 🙌' },
//   { id: 3, username: 'bea1y_x', location: '', time: '5h', likes: 201, caption: '✨' },
// ]

// export default function FeedPage() {
//   const navigate = useNavigate();
//   const [suggestions, setSuggestions] = useState<any[]>([]);

//   useEffect(() => {
//     api.get('/users/suggestions')
//       .then((data: any) => setSuggestions(data))
//       .catch((err) => console.error("Suggestions yuklashda xatolik:", err));
//   }, []);

//   return (
//     <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen">
//       <div className="w-full max-w-[470px]">
//         {/* Stories - O'z joyida */}
//         <div className="-ml-[50px] pb-3">
//           <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
//             {STORIES.map((s) => (
//               <div key={s.id} className="flex flex-col gap-1 items-center flex-shrink-0">
//                 <div className="w-21 h-21 rounded-full p-[3px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                   <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
//                     <div className="w-full h-full rounded-full overflow-hidden"></div>
//                   </div>
//                 </div>
//                 <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">{s.username}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Posts */}
//         {POSTS.map((post) => (
//           <div key={post.id} className="mb-4 w-[450px] rounded-[10px]">
//             <div className="relative w-full">
//               <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
//                 <div className="flex items-center gap-2.5">
//                   <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                     <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12]" />
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <p className="text-[14px] font-medium text-white">{post.username}</p>
//                     <span className="text-[#a8a8a8] text-[14px]">• {post.time}</span>
//                   </div>
//                 </div>
//               </div>
//               <div className="w-[450px] h-[570px] bg-black rounded-[10px]" />
//             </div>
//             <div className="px-3 pt-8 pb-2">
//               <p className="text-[14px] text-white">
//                 <span className="font-medium font-sans">{post.username}</span> {post.caption}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* O'ng panel (Suggestions) */}
//       <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-full bg-[#333]" />
//             <div>
//               <p className="text-[14px] font-[540] text-white font-sans">nigmaatillayeyev</p>
//               <p className="text-[14px] text-[#a8a8a8] font-normal">Азиз 👣</p>
//             </div>
//           </div>
//           <button className="text-[13px] font-[500] text-blue-300 font-sans">Switch</button>
//         </div>

//         <div className="flex items-center justify-between mb-4 mt-6">
//           <p className="text-[14px] font-[540] text-[white] font-sans">Suggested for you</p>
//           <button className="text-[12px] font-[500] text-white font-sans">See all</button>
//         </div>

//         {/* Backenddan kelgan dinamik ro'yxat */}
//         {suggestions.map((s: any) => (
//           <div 
//             key={s.id} 
//             onClick={() => navigate(`/profile/${s.username}`)}
//             className="flex items-center justify-between mb-4 cursor-pointer hover:opacity-80"
//           >
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 rounded-full bg-[#333]">
//                 {s.avatarUrl && <img src={s.avatarUrl} className="w-full h-full rounded-full" />}
//               </div>
//               <div>
//                 <p className="text-[14px] font-[550] text-white leading-[18px] font-sans">{s.username}</p>
//                 <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">Suggested for you</p>
//               </div>
//             </div>
//             <button className="text-[12px] font-[600] text-blue-300 font-sans">Follow</button>
//           </div>
//         ))}

//         <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
//           {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
//             <span key={item} className="cursor-pointer hover:underline text-[#737373]">
//               {item}
//               {index !== 9 && <span className="mx-[2px]">·</span>}
//             </span>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }































import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { postApi } from '@/entities/post'
import { userApi } from '@/entities/user'
import { messageApi } from '@/entities/message'
import { api } from '@/shared/api/instance'

const BASE_URL = 'https://adetal-ff-production.up.railway.app'
const VIEWED_STORIES_KEY = 'instagram_viewed_story_ids'

const getFileUrl = (url: any) => {
  if (!url || typeof url !== 'string' || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `${BASE_URL}${url}`
}

interface Post {
  _id: string
  author: { _id: string; username: string; fullName?: string; avatar?: string }
  caption: string
  media: Array<{ url: string; type: 'image' | 'video' }>
  likes: string[]
  likesCount: number
  isLiked: boolean
  isSaved: boolean
  comments: Array<{ _id: string; author: { _id: string; username: string; avatar?: string }; text: string; createdAt?: string }>
  commentsCount: number
  createdAt: string
}

interface StoryUser {
  id: string
  username: string
  avatar?: string
  isOwn: boolean
  isCloseFriends?: boolean
  stories: StoryItem[]
}

interface StoryItem {
  _id: string
  author: { _id: string; username: string; avatar?: string }
  media: { url: string; type: 'image' | 'video' }
  caption?: string
  viewers?: any[]
  createdAt?: string
  audience?: string
  isCloseFriends?: boolean
}

const getArrayFromResponse = (data: any) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.stories)) return data.stories
  if (Array.isArray(data?.storyGroups)) return data.storyGroups
  if (Array.isArray(data?.users)) return data.users
  return []
}

const readViewedStories = () => {
  try {
    const saved = localStorage.getItem(VIEWED_STORIES_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed.map(String) : []
  } catch {
    return []
  }
}

const writeViewedStories = (ids: string[]) => {
  localStorage.setItem(VIEWED_STORIES_KEY, JSON.stringify(Array.from(new Set(ids))))
}

const normalizeStoryItem = (item: any): StoryItem | null => {
  const media = item?.media || item
  const author = item?.author || item?.user || item?.owner || {}
  const id = item?._id || item?.id
  const url = media?.url || item?.url || item?.image || item?.imageUrl

  if (!id || !url) return null

  return {
    _id: String(id),
    author: {
      _id: String(author?._id || author?.id || item?.userId || ''),
      username: author?.username || item?.username || 'user',
      avatar: author?.avatar || item?.avatar || item?.userAvatar,
    },
    media: {
      url,
      type: media?.type === 'video' ? 'video' : 'image',
    },
    caption: item?.caption || '',
    viewers: Array.isArray(item?.viewers) ? item.viewers : [],
    createdAt: item?.createdAt,
    audience: item?.audience || item?.visibility || '',
    isCloseFriends: Boolean(item?.isCloseFriends || item?.closeFriends || item?.audience === 'close_friends' || item?.visibility === 'close_friends'),
  }
}

const normalizeStories = (data: any, currentUserId?: string | null): StoryUser[] => {
  const storyUsers = new Map<string, StoryUser>()

  getArrayFromResponse(data).forEach((item: any, index: number) => {
    const user = item?.user || item?.author || item?.owner || item
    const rawStories = Array.isArray(item?.stories) ? item.stories : [item]
    const stories = rawStories
      .map((story: any) => normalizeStoryItem(story))
      .filter(Boolean) as StoryItem[]
    const firstStory = stories[0]
    const id = String(user?._id || user?.id || item?.userId || item?._id || index)
    const username = user?.username || item?.username || firstStory?.author?.username

    if (!username) return

    const existing = storyUsers.get(id)
    if (existing) {
      existing.stories.push(...stories)
      return
    }

    storyUsers.set(id, {
      id,
      username,
      avatar: user?.avatar || item?.avatar || firstStory?.author?.avatar,
      isOwn: !!currentUserId && id === String(currentUserId),
      isCloseFriends: stories.some(story => story.isCloseFriends),
      stories,
    })
  })

  return Array.from(storyUsers.values())
}

export default function FeedPage() {
  const navigate = useNavigate()
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [posts, setPosts] = useState<Post[]>([])
  const [stories, setStories] = useState<StoryUser[]>([])
  const [viewerGroup, setViewerGroup] = useState<StoryUser | null>(null)
  const [viewerIndex, setViewerIndex] = useState(0)
  const [uploadingStory, setUploadingStory] = useState(false)
  const [storyAudience, setStoryAudience] = useState<'public' | 'close_friends'>('public')
  const [loading, setLoading] = useState(false)
  const [viewedStoryIds, setViewedStoryIds] = useState<string[]>(() => readViewedStories())
  const [likedPosts, setLikedPosts] = useState<string[]>([])
  const [savedPosts, setSavedPosts] = useState<string[]>([])
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)
  const [heartPostId, setHeartPostId] = useState('')

  // Comment modal
  const [commentPost, setCommentPost] = useState<Post | null>(null)
  const [commentText, setCommentText] = useState('')
  const [commentLoading, setCommentLoading] = useState(false)
  const [storyReplyText, setStoryReplyText] = useState('')
  const [toastMessage, setToastMessage] = useState('')
  const [storyViewersOpen, setStoryViewersOpen] = useState(false)
  const [sharePost, setSharePost] = useState<Post | null>(null)
  const [shareQuery, setShareQuery] = useState('')
  const [shareUsers, setShareUsers] = useState<any[]>([])

  // Post menu (Follow, Block, etc)
  const [postMenuOpen, setPostMenuOpen] = useState<string | null>(null)
  const [blockModal, setBlockModal] = useState<any>(null)

  // Current user
  const currentUserData = localStorage.getItem('user_data')
  const parsedUser = currentUserData ? JSON.parse(currentUserData) : null
  const currentUserId = parsedUser?._id || parsedUser?.id || null
  const currentUsername = parsedUser?.username || null

  // Fetch posts
  useEffect(() => {
    fetchPosts()
    fetchStories()
    fetchSuggestions()
  }, [])

  useEffect(() => {
    if (!sharePost) return
    const timer = window.setTimeout(async () => {
      try {
        const res: any = shareQuery.trim()
          ? await userApi.search(shareQuery.trim())
          : await userApi.getSuggestions()
        const raw = res?.data || res
        setShareUsers(Array.isArray(raw) ? raw.slice(0, 8) : (raw?.users || raw?.data || []).slice(0, 8))
      } catch {
        setShareUsers([])
      }
    }, 250)

    return () => window.clearTimeout(timer)
  }, [sharePost, shareQuery])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const data: any = await postApi.getFeed(1, 12)
      const postsArray: Post[] = Array.isArray(data) ? data : data.posts || []
      setPosts(postsArray)

      const likedPostIds = postsArray
        .filter((post) => post.isLiked)
        .map((post) => post._id)
      setLikedPosts(likedPostIds)

      const savedPostIds = postsArray
        .filter((post) => post.isSaved)
        .map((post) => post._id)
      setSavedPosts(savedPostIds)
    } catch (err) {
      console.error('Posts yuklashda xatolik:', err)
      setPosts([])
    } finally {
      setLoading(false)
    }
  }

  const fetchSuggestions = async () => {
    try {
      const data = await userApi.getSuggestions()
      setSuggestions(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Suggestions yuklashda xatolik:', err)
    }
  }

  const fetchStories = async () => {
    try {
      const data = await api.get('/stories/feed')
      const normalized = normalizeStories(data, currentUserId)
      setStories(ensureOwnStorySlot(normalized))
    } catch (err) {
      try {
        const data = await api.get('/stories')
        const normalized = normalizeStories(data, currentUserId)
        setStories(ensureOwnStorySlot(normalized))
      } catch (secondErr) {
        console.error('Stories yuklashda xatolik:', secondErr)
        setStories(ensureOwnStorySlot([]))
      }
    }
  }

  const ensureOwnStorySlot = (items: StoryUser[]) => {
    if (!currentUserId || items.some(item => item.isOwn || item.id === String(currentUserId))) return items
    return [
      {
        id: String(currentUserId),
        username: currentUsername || 'Your story',
        avatar: parsedUser?.avatar,
        isOwn: true,
        isCloseFriends: false,
        stories: [],
      },
      ...items,
    ]
  }

  const handleStoryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingStory(true)
    try {
      const formData = new FormData()
      formData.append('media', file)
      formData.append('caption', '')
      formData.append('audience', storyAudience)
      formData.append('visibility', storyAudience)
      if (storyAudience === 'close_friends') formData.append('closeFriends', 'true')
      await api.post('/stories', formData)
      await fetchStories()
    } catch (err) {
      console.error('Story yuklashda xatolik:', err)
    } finally {
      setUploadingStory(false)
      e.target.value = ''
    }
  }

  const openStoryViewer = async (group: StoryUser) => {
    if (group.stories.length === 0) return
    setViewerGroup(group)
    setViewerIndex(0)
    const nextViewed = [...viewedStoryIds, group.stories[0]._id]
    setViewedStoryIds(Array.from(new Set(nextViewed)))
    writeViewedStories(nextViewed)
    try {
      await api.post(`/stories/${group.stories[0]._id}/view`)
    } catch (err) {
      console.error('Story view xatolik:', err)
    }
  }

  const closeStoryViewer = () => {
    setViewerGroup(null)
    setViewerIndex(0)
  }

  const goNextStory = async () => {
    if (!viewerGroup) return
    const nextIndex = viewerIndex + 1
    if (nextIndex < viewerGroup.stories.length) {
      setViewerIndex(nextIndex)
      const nextViewed = [...viewedStoryIds, viewerGroup.stories[nextIndex]._id]
      setViewedStoryIds(Array.from(new Set(nextViewed)))
      writeViewedStories(nextViewed)
      try {
        await api.post(`/stories/${viewerGroup.stories[nextIndex]._id}/view`)
      } catch (err) {
        console.error('Story view xatolik:', err)
      }
    } else {
      closeStoryViewer()
    }
  }

  const goPrevStory = () => {
    if (viewerIndex > 0) setViewerIndex(prev => prev - 1)
  }

  const handleDeleteStory = async (storyId: string) => {
    try {
      await api.delete(`/stories/${storyId}`)
      closeStoryViewer()
      await fetchStories()
    } catch (err) {
      console.error("Story o'chirishda xatolik:", err)
    }
  }

  const showToast = (message: string) => {
    setToastMessage(message)
    window.setTimeout(() => setToastMessage(''), 1800)
  }

  const sendStoryMessage = async (text: string) => {
    if (!viewerGroup || viewerGroup.isOwn) return
    const story = viewerGroup.stories[viewerIndex]
    const recipient = story.author || { _id: viewerGroup.id, username: viewerGroup.username, avatar: viewerGroup.avatar }
    await messageApi.sendSharedMedia(String(recipient._id || viewerGroup.id), {
      text,
      storyId: story._id,
      mediaUrl: getFileUrl(story.media.url),
      mediaType: story.media.type,
      caption: text,
      recipient,
    })
  }

  const handleStoryReaction = async (reaction: string) => {
    if (!viewerGroup) return
    try {
      await sendStoryMessage(`${reaction} reacted to your story`)
      showToast(`${reaction} sent`)
    } catch (err) {
      console.error('Story reaction xatolik:', err)
      showToast('Reaction failed')
    }
  }

  const handleStoryReply = async () => {
    if (!storyReplyText.trim()) return
    const text = storyReplyText.trim()
    setStoryReplyText('')
    try {
      await sendStoryMessage(text)
      showToast('Reply sent')
    } catch (err) {
      console.error('Story reply xatolik:', err)
      showToast('Reply failed')
    }
  }

  const handleShareToUser = async (user: any) => {
    if (!sharePost) return
    const media = sharePost.media?.[0]
    setSharePost(null)
    setShareQuery('')
    showToast('Sending...')
    try {
      await messageApi.sendSharedMedia(String(user._id || user.id), {
        text: sharePost.caption || 'Shared a post',
        postId: sharePost._id,
        mediaUrl: media ? getFileUrl(media.url) : '',
        mediaType: media?.type === 'video' ? 'video' : 'image',
        caption: sharePost.caption,
        recipient: user,
      })
      showToast(`Sent to ${user.username || 'user'}`)
    } catch (err) {
      console.error('Feed share xatolik:', err)
      showToast('Send failed')
    }
  }

  // Like/Unlike
  const handleLikePost = async (postId: string) => {
    const wasLiked = likedPosts.includes(postId)
    setLikedPosts(prev => wasLiked ? prev.filter(id => id !== postId) : [...prev, postId])
    setPosts(prev => prev.map(post => {
      if (post._id === postId) {
        return {
          ...post,
          likesCount: wasLiked ? Math.max(0, (post.likesCount || 0) - 1) : (post.likesCount || 0) + 1,
        }
      }
      return post
    }))

    try {
      await postApi.like(postId)
    } catch (err) {
      setLikedPosts(prev => wasLiked ? [...prev, postId] : prev.filter(id => id !== postId))
      setPosts(prev => prev.map(post => {
        if (post._id === postId) {
          return {
            ...post,
            likesCount: wasLiked ? (post.likesCount || 0) + 1 : Math.max(0, (post.likesCount || 0) - 1),
          }
        }
        return post
      }))
      console.error('Like xatolik:', err)
    }
  }

  // Save/Unsave
  const handleSavePost = async (postId: string) => {
    const wasSaved = savedPosts.includes(postId)
    setSavedPosts(prev => wasSaved ? prev.filter(id => id !== postId) : [...prev, postId])
    const saved = localStorage.getItem('saved_posts_status')
    const savedMap = saved ? new Map(JSON.parse(saved)) : new Map()
    if (wasSaved) savedMap.delete(postId)
    else savedMap.set(postId, true)
    localStorage.setItem('saved_posts_status', JSON.stringify(Array.from(savedMap.entries())))

    try {
      await postApi.save(postId)
    } catch (err) {
      setSavedPosts(prev => wasSaved ? [...prev, postId] : prev.filter(id => id !== postId))
      if (wasSaved) savedMap.set(postId, true)
      else savedMap.delete(postId)
      localStorage.setItem('saved_posts_status', JSON.stringify(Array.from(savedMap.entries())))
      console.error('Save xatolik:', err)
    }
  }

  const handleDoubleTapLike = (postId: string, isLiked: boolean) => {
    setHeartPostId(postId)
    window.setTimeout(() => setHeartPostId(''), 900)
    if (!isLiked) handleLikePost(postId)
  }

  // Delete post
  const handleDeletePost = async (postId: string) => {
    try {
      await postApi.delete(postId)
      setPosts(prev => prev.filter(post => post._id !== postId))
      setDeleteConfirm(null)
    } catch (err) {
      console.error('Delete xatolik:', err)
    }
  }

  // Open comment modal
  const openCommentModal = (post: Post) => {
    setCommentPost(post)
    setCommentText('')
  }

  // Add comment
  const handleAddComment = async () => {
    if (!commentPost || !commentText.trim()) return
    setCommentLoading(true)
    const text = commentText.trim()

    const optimisticComment = {
      _id: `temp-${Date.now()}`,
      author: { _id: currentUserId, username: parsedUser?.username || 'you', avatar: parsedUser?.avatar || '' },
      text,
    }

    setPosts(prev => prev.map(post => {
      if (post._id === commentPost._id) {
        return { ...post, comments: [...(post.comments || []), optimisticComment], commentsCount: (post.commentsCount || 0) + 1 }
      }
      return post
    }))
    setCommentPost(prev => prev ? {
      ...prev,
      comments: [...(prev.comments || []), optimisticComment],
      commentsCount: (prev.commentsCount || 0) + 1,
    } : prev)
    setCommentText('')

    try {
      await postApi.addComment(commentPost._id, text)
    } catch (err) {
      console.error('Comment qo\'shishda xatolik:', err)
    } finally {
      setCommentLoading(false)
    }
  }

  // Follow user
  const handleFollowUser = async (userId: string) => {
    try {
      await userApi.follow(userId)
      // UI yangilash (follow tugmasi qo'shimcha state qo'shish kerak edi)
    } catch (err) {
      console.error('Follow xatolik:', err)
    }
  }

  // Block user
  const handleBlockUser = async (userId: string) => {
    try {
      await userApi.block(userId)
      setBlockModal(null)
      setPostMenuOpen(null)
    } catch (err) {
      console.error('Block xatolik:', err)
    }
  }

  // Format time
  const formatTime = (createdAt: string) => {
    const postDate = new Date(createdAt)
    const now = new Date()
    const diffMs = now.getTime() - postDate.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'now'
    if (diffMins < 60) return `${diffMins}m`
    if (diffHours < 24) return `${diffHours}h`
    if (diffDays < 7) return `${diffDays}d`

    return postDate.toLocaleDateString()
  }

  return (
    <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen overflow-x-hidden max-md:block max-md:px-0 max-md:py-3">
      {toastMessage && (
        <div className="fixed left-1/2 top-5 z-[120] -translate-x-1/2 rounded-lg bg-[#262626] px-4 py-2 text-[13px] text-white shadow-lg">
          {toastMessage}
        </div>
      )}
      <div className="w-full max-w-[470px] max-md:mx-auto max-md:max-w-none max-md:px-3">
        {/* Stories */}
        <div className="-ml-[50px] pb-3">
          <div className="mb-3 flex w-[590px] items-center justify-between max-md:w-full max-md:px-2">
            <div className="flex rounded-full bg-[#1a1a1a] p-1 text-[12px] font-semibold text-white">
              <button
                onClick={() => setStoryAudience('public')}
                className={`rounded-full px-3 py-1.5 transition ${storyAudience === 'public' ? 'bg-[#363636]' : 'text-[#a8a8a8]'}`}
              >
                Public
              </button>
              <button
                onClick={() => setStoryAudience('close_friends')}
                className={`rounded-full px-3 py-1.5 transition ${storyAudience === 'close_friends' ? 'bg-[#1f7a3a] text-white' : 'text-[#a8a8a8]'}`}
              >
                Close friends
              </button>
            </div>
            {storyAudience === 'close_friends' && (
              <span className="rounded-full bg-[#1f7a3a]/20 px-3 py-1 text-[12px] font-semibold text-[#65d981]">
                Green story
              </span>
            )}
          </div>
          <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
            {stories.map((s) => {
              const hasStory = s.stories.length > 0
              const isViewed = hasStory && s.stories.every(story => viewedStoryIds.includes(story._id))
              const closeFriendsStory = s.isCloseFriends || s.stories.some(story => story.isCloseFriends)
              return (
              <div
                key={s.id}
                className="flex flex-col gap-1 items-center flex-shrink-0 cursor-pointer hover:opacity-70 transition relative"
                onClick={() => {
                  if (s.isOwn && !hasStory) {
                    document.getElementById('story-upload-input')?.click()
                  } else {
                    openStoryViewer(s)
                  }
                }}
              >
                <div className={`w-21 h-21 rounded-full p-[3px] ${hasStory ? (isViewed ? 'bg-[#3a3a3a]' : closeFriendsStory ? 'bg-[#1fdd55]' : 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]') : 'bg-[#363636]'}`}>
                  <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#262626] flex items-center justify-center">
                      {s.avatar ? (
                        <img src={getFileUrl(s.avatar)} alt={s.username} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-white font-bold text-[20px]">{s.username?.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                  </div>
                </div>
                {s.isOwn && !hasStory && (
                  <div className="absolute bottom-5 right-0 w-6 h-6 bg-[#0095f6] rounded-full flex items-center justify-center border-2 border-[#0d0f12]">
                    {uploadingStory ? (
                      <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <span className="text-white text-[14px] leading-none">+</span>
                    )}
                  </div>
                )}
                <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">{s.isOwn ? 'Your story' : s.username}</span>
              </div>
            )})}
            <input
              id="story-upload-input"
              type="file"
              accept="image/*,video/*"
              className="hidden"
              onChange={handleStoryFileChange}
            />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-10">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
          </div>
        )}

        {/* Posts */}
        {!loading && posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10">
            <p className="text-[#a8a8a8] text-[14px]">No posts yet</p>
          </div>
        ) : (
          posts.map((post) => {
            const isLiked = likedPosts.includes(post._id)
            const isSaved = savedPosts.includes(post._id)
            const isOwnPost = post.author?._id === currentUserId
            const likesCount = post.likesCount ?? post.likes?.length ?? 0
            const commentsCount = post.commentsCount ?? post.comments?.length ?? 0
            const mediaItem = post.media?.[0]
            const mediaUrl = mediaItem ? getFileUrl(mediaItem.url) : ''

            return (
              <div key={post._id} className="mb-4 w-[450px] rounded-[10px] bg-[#1a1a1a]">
                {/* Post Header */}
                <div className="relative w-full">
                  <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
                    <div
                      className="flex items-center gap-2.5 cursor-pointer hover:opacity-70 transition"
                      onClick={() => navigate(`/profile/${post.author?.username}`)}
                    >
                      <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
                        <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12] overflow-hidden flex items-center justify-center">
                          {post.author?.avatar ? (
                            <img src={getFileUrl(post.author.avatar)} alt={post.author.username} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-white text-[11px] font-bold">{post.author?.username?.charAt(0).toUpperCase()}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <p className="text-[14px] font-medium text-white">{post.author?.username}</p>
                        <span className="text-[#a8a8a8] text-[14px]">• {formatTime(post.createdAt)}</span>
                      </div>
                    </div>

                    {/* Post Menu - Follow, Block, Report */}
                    <div className="relative">
                      <button
                        onClick={() => setPostMenuOpen(postMenuOpen === post._id ? null : post._id)}
                        className="text-white hover:opacity-70 transition"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <circle cx="12" cy="5" r="1" />
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="12" cy="19" r="1" />
                        </svg>
                      </button>

                      {postMenuOpen === post._id && (
                        <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg z-50 overflow-hidden">
                          {!isOwnPost && (
                            <>
                              <button
                                onClick={() => handleFollowUser(post.author?._id)}
                                className="block w-full text-left px-4 py-2 text-white text-[13px] hover:bg-[#2a2a2a] transition whitespace-nowrap"
                              >
                                Follow
                              </button>
                              <button
                                onClick={() => setBlockModal(post.author)}
                                className="block w-full text-left px-4 py-2 text-red-500 text-[13px] hover:bg-[#2a2a2a] transition whitespace-nowrap"
                              >
                                Block
                              </button>
                            </>
                          )}
                          {isOwnPost && (
                            <button
                              onClick={() => setDeleteConfirm(post._id)}
                              className="block w-full text-left px-4 py-2 text-red-500 text-[13px] hover:bg-[#2a2a2a] transition whitespace-nowrap"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Post Media */}
                  <div
                    onDoubleClick={() => {
                      handleDoubleTapLike(post._id, isLiked)
                    }}
                    className="relative w-[450px] h-[570px] bg-black rounded-[10px] overflow-hidden flex items-center justify-center"
                  >
                    {heartPostId === post._id && (
                      <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 insta-heart-pop text-[105px] drop-shadow-2xl">❤️</div>
                    )}
                    {mediaUrl && mediaItem?.type === 'video' ? (
                      <video src={mediaUrl} className="w-full h-full object-cover" controls />
                    ) : mediaUrl ? (
                      <img src={mediaUrl} alt="post" className="w-full h-full object-cover" />
                    ) : null}
                  </div>
                </div>

                {/* Post Footer */}
                <div className="px-3 pt-4 pb-3">
                  {/* Action Buttons */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-4">
                      {/* Like */}
                      <button
                        onClick={() => handleLikePost(post._id)}
                        className="hover:opacity-70 transition"
                      >
                        <svg width="27" height="26" viewBox="0 0 24 24" fill={isLiked ? '#ed4956' : 'none'} stroke={isLiked ? '#ed4956' : 'white'} strokeWidth="2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                      </button>

                      {/* Comment */}
                      <button
                        onClick={() => openCommentModal(post)}
                        className="hover:opacity-70 transition"
                      >
                        <img src="/imgs/cament.png" alt="comment" className="w-[23px] h-[23px]" />
                      </button>

                      {/* Repost */}
                      <button className="hover:opacity-70 transition">
                        <img src="/imgs/oq.png" alt="repost" className="w-[22px] h-[25px]" />
                      </button>

                      {/* Send */}
                      <button onClick={() => setSharePost(post)} className="hover:opacity-70 transition">
                        <img src="/imgs/send.png" alt="send" className="w-[26px] h-[24px]" />
                      </button>
                    </div>

                    {/* Save */}
                    <button
                      onClick={() => handleSavePost(post._id)}
                      className="hover:opacity-70 transition"
                    >
                      <svg width="21" height="24" viewBox="0 0 24 24" fill={isSaved ? 'white' : 'none'} stroke="white" strokeWidth="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </button>
                  </div>

                  {/* Likes Count */}
                  {likesCount > 0 && (
                    <p className="text-[14px] font-semibold text-white mb-2">
                      {likesCount} {likesCount === 1 ? 'like' : 'likes'}
                    </p>
                  )}

                  {/* Caption */}
                  {post.caption && (
                    <p className="text-[14px] text-white mb-2">
                      <span className="font-medium">{post.author?.username}</span> {post.caption}
                    </p>
                  )}

                  {/* Comments */}
                  {commentsCount > 0 ? (
                    <p
                      onClick={() => openCommentModal(post)}
                      className="text-[14px] text-[#a8a8a8] cursor-pointer hover:opacity-70"
                    >
                      View all {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
                    </p>
                  ) : (
                    <p
                      onClick={() => openCommentModal(post)}
                      className="text-[14px] text-[#a8a8a8] cursor-pointer hover:opacity-70"
                    >
                      Add a comment...
                    </p>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Right Panel - Suggestions */}
      <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#333] overflow-hidden">
              {parsedUser?.avatar && (
                <img src={getFileUrl(parsedUser.avatar)} alt="avatar" className="w-full h-full rounded-full object-cover" />
              )}
            </div>
            <div>
              <p className="text-[14px] font-[540] text-white font-sans">{parsedUser?.username || 'User'}</p>
              <p className="text-[14px] text-[#a8a8a8] font-normal">{parsedUser?.fullName || 'Instagram User'}</p>
            </div>
          </div>
          <button className="text-[13px] font-[500] text-blue-300 font-sans hover:opacity-70 transition">Switch</button>
        </div>

        <div className="flex items-center justify-between mb-4 mt-6">
          <p className="text-[14px] font-[540] text-white font-sans">Suggested for you</p>
          <button className="text-[12px] font-[500] text-white font-sans hover:opacity-70 transition">See all</button>
        </div>

        {/* Suggestions */}
        {suggestions.map((s: any) => (
          <div
            key={s._id || s.id}
            onClick={() => navigate(`/profile/${s.username}`)}
            className="flex items-center justify-between mb-4 cursor-pointer hover:opacity-80 transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#333] overflow-hidden">
                {s.avatar && <img src={getFileUrl(s.avatar)} alt={s.username} className="w-full h-full object-cover" />}
              </div>
              <div>
                <p className="text-[14px] font-[550] text-white leading-[18px] font-sans">{s.username}</p>
                <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">Suggested for you</p>
              </div>
            </div>
            <button className="text-[12px] font-[600] text-blue-300 font-sans hover:opacity-70 transition">Follow</button>
          </div>
        ))}

        <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
          {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
            <span key={item} className="cursor-pointer hover:underline text-[#737373] transition">
              {item}
              {index !== 9 && <span className="mx-[2px]">·</span>}
            </span>
          ))}
        </div>
      </div>

      {/* Story Viewer */}
      {viewerGroup && viewerGroup.stories[viewerIndex] && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90" onClick={closeStoryViewer}>
          <div className="relative w-[420px] h-[740px] max-h-[90vh] bg-black rounded-xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="absolute top-2 left-2 right-2 flex gap-1 z-20">
              {viewerGroup.stories.map((_, i) => (
                <div key={i} className={`h-[2px] flex-1 rounded ${i <= viewerIndex ? 'bg-white' : 'bg-white/30'}`} />
              ))}
            </div>

            <div className="absolute top-6 left-3 right-3 flex items-center justify-between z-20">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-[#262626] flex items-center justify-center">
                  {viewerGroup.avatar ? (
                    <img src={getFileUrl(viewerGroup.avatar)} alt={viewerGroup.username} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white font-bold text-[14px]">{viewerGroup.username?.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <p className="text-white text-[14px] font-medium">{viewerGroup.isOwn ? 'Your story' : viewerGroup.username}</p>
              </div>

              <div className="flex items-center gap-3">
                {viewerGroup.isOwn && (
                  <>
                    <button onClick={() => setStoryViewersOpen(true)} className="text-[12px] font-semibold text-white hover:opacity-70 transition">
                      Seen by {viewerGroup.stories[viewerIndex].viewers?.length || 0}
                    </button>
                    <button onClick={() => handleDeleteStory(viewerGroup.stories[viewerIndex]._id)} className="text-white hover:opacity-70 transition">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                        <path d="M10 11v6"></path>
                        <path d="M14 11v6"></path>
                      </svg>
                    </button>
                  </>
                )}
                <button onClick={closeStoryViewer} className="text-white hover:opacity-70 transition">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>

            {viewerGroup.stories[viewerIndex].media.type === 'video' ? (
              <video
                src={getFileUrl(viewerGroup.stories[viewerIndex].media.url)}
                className="w-full h-full object-cover"
                autoPlay
                controls
              />
            ) : (
              <img
                src={getFileUrl(viewerGroup.stories[viewerIndex].media.url)}
                alt="story"
                className="w-full h-full object-cover"
              />
            )}

            {viewerGroup.stories[viewerIndex].caption && (
              <p className="absolute bottom-24 left-3 right-3 text-white text-[14px] z-20">
                {viewerGroup.stories[viewerIndex].caption}
              </p>
            )}

            <div className="absolute bottom-4 left-3 right-3 z-30">
              <div className="mb-3 flex justify-center gap-3">
                {['❤️', '😂', '🔥', '👏', '😍'].map((reaction) => (
                  <button
                    key={reaction}
                    onClick={() => handleStoryReaction(reaction)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-[20px] backdrop-blur transition hover:scale-110"
                  >
                    {reaction}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-4 py-2 backdrop-blur">
                <input
                  value={storyReplyText}
                  onChange={(e) => setStoryReplyText(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleStoryReply() }}
                  placeholder={`Reply to ${viewerGroup.isOwn ? 'your story' : viewerGroup.username}...`}
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder-white/70"
                />
                <button onClick={handleStoryReply} disabled={!storyReplyText.trim()} className="text-[13px] font-semibold text-[#0095f6] disabled:opacity-40">
                  Send
                </button>
              </div>
            </div>

            <button onClick={goPrevStory} className="absolute left-0 top-0 w-1/3 h-full z-10" />
            <button onClick={goNextStory} className="absolute right-0 top-0 w-1/3 h-full z-10" />
          </div>
        </div>
      )}

      {storyViewersOpen && viewerGroup && viewerGroup.stories[viewerIndex] && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/65" onClick={() => setStoryViewersOpen(false)}>
          <div className="flex max-h-[520px] w-[380px] flex-col overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#2a2a2a] px-4 py-4">
              <p className="text-[16px] font-semibold text-white">Viewers</p>
              <button onClick={() => setStoryViewersOpen(false)} className="text-white hover:opacity-70">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="overflow-y-auto px-4 py-3">
              {(viewerGroup.stories[viewerIndex].viewers || []).length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">No viewers yet.</p>
              ) : (
                (viewerGroup.stories[viewerIndex].viewers || []).map((viewer: any, index: number) => {
                  const name = typeof viewer === 'string' ? viewer : viewer?.username || viewer?.user?.username || 'user'
                  const avatar = typeof viewer === 'string' ? '' : viewer?.avatar || viewer?.user?.avatar
                  return (
                    <div key={`${name}-${index}`} className="flex items-center gap-3 py-2">
                      <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#333]">
                        {avatar ? <img src={getFileUrl(avatar)} alt={name} className="h-full w-full object-cover" /> : <span className="text-[13px] font-bold">{name.charAt(0).toUpperCase()}</span>}
                      </div>
                      <p className="text-[14px] font-semibold text-white">{name}</p>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Post Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setDeleteConfirm(null)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-4 px-4">
              <p className="text-[18px] font-bold text-white mb-1">Delete post?</p>
              <p className="text-[14px] text-[#a8a8a8] text-center mb-4">This can't be undone. Your post will be permanently deleted.</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button
                onClick={() => handleDeletePost(deleteConfirm)}
                className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Block Modal */}
      {blockModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60" onClick={() => setBlockModal(null)}>
          <div className="bg-[#1c1c1c] rounded-2xl w-[400px] overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex flex-col items-center pt-8 pb-4 px-4">
              <p className="text-[18px] font-bold text-white mb-1">Block @{blockModal?.username}?</p>
              <p className="text-[14px] text-[#a8a8a8] text-center mb-4">They won't be able to see your profile or posts.</p>
            </div>
            <div className="border-t border-[#2a2a2a]">
              <button
                onClick={() => handleBlockUser(blockModal?._id)}
                className="w-full py-3.5 text-[14px] font-bold text-red-500 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] transition cursor-pointer"
              >
                Block
              </button>
              <button
                onClick={() => setBlockModal(null)}
                className="w-full py-3.5 text-[14px] font-normal text-white hover:bg-[#2a2a2a] transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Comment Modal */}
      {commentPost && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/70" onClick={() => setCommentPost(null)}>
          <div className="bg-[#1a1a1a] rounded-xl w-[420px] max-h-[80vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a]">
              <p className="text-[15px] font-semibold text-white">Comments</p>
              <button onClick={() => setCommentPost(null)} className="text-white hover:opacity-70 transition">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3">
              {commentPost.caption && (
                <p className="text-[14px] text-white mb-3">
                  <span className="font-semibold">{commentPost.author?.username}</span> {commentPost.caption}
                </p>
              )}
              {(commentPost.comments || []).length === 0 ? (
                <p className="text-[13px] text-[#a8a8a8]">No comments yet. Be the first to comment.</p>
              ) : (
                (commentPost.comments || []).map((c: any, i: number) => (
                  <div key={c._id || i} className="flex items-start gap-2 mb-3">
                    <div className="w-7 h-7 rounded-full bg-[#363636] overflow-hidden shrink-0 flex items-center justify-center">
                      {c.author?.avatar ? (
                        <img src={getFileUrl(c.author.avatar)} alt={c.author.username} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-white text-[10px] font-bold">{c.author?.username?.charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <p className="text-[14px] text-white">
                      <span className="font-semibold">{c.author?.username || 'user'}</span> {c.text}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#2a2a2a] px-4 py-3 flex items-center gap-2">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !commentLoading) handleAddComment() }}
                placeholder="Add a comment..."
                className="flex-1 bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none"
              />
              <button
                onClick={handleAddComment}
                disabled={!commentText.trim() || commentLoading}
                className="text-[14px] font-semibold text-[#0095f6] hover:text-white disabled:opacity-40 transition"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {sharePost && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70" onClick={() => setSharePost(null)}>
          <div className="w-[430px] overflow-hidden rounded-2xl bg-[#1c1c1c]" onClick={(e) => e.stopPropagation()}>
            <div className="border-b border-[#2a2a2a] px-4 py-3 text-center text-[16px] font-semibold text-white">Share</div>
            <div className="border-b border-[#2a2a2a] px-4 py-3">
              <input
                value={shareQuery}
                onChange={(e) => setShareQuery(e.target.value)}
                placeholder="Search"
                className="w-full rounded-lg bg-[#262626] px-4 py-2 text-[14px] text-white outline-none placeholder-[#a8a8a8]"
              />
            </div>
            <div className="max-h-[360px] overflow-y-auto p-3">
              {shareUsers.length === 0 ? (
                <p className="py-8 text-center text-[14px] text-[#a8a8a8]">User topilmadi.</p>
              ) : shareUsers.map((user) => (
                <button key={user._id || user.id} onClick={() => handleShareToUser(user)} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-[#262626]">
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#363636] text-[13px] font-bold text-white">
                    {user.avatar ? <img src={getFileUrl(user.avatar)} alt={user.username} className="h-full w-full object-cover" /> : user.username?.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-semibold text-white">{user.username}</p>
                    {user.fullName && <p className="truncate text-[12px] text-[#a8a8a8]">{user.fullName}</p>}
                  </div>
                  <span className="rounded-lg bg-[#0095f6] px-4 py-1.5 text-[13px] font-semibold text-white">Send</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}






















// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { api } from '@/shared/api/instance';

// const BASE_URL = 'https://adetal-ff-production.up.railway.app'

// const getFileUrl = (url: any) => {
//   if (!url || typeof url !== 'string' || url.trim() === '') return ''
//   if (url.startsWith('http')) return url
//   return `${BASE_URL}${url}`
// }

// interface PostAuthor {
//   _id: string
//   username: string
//   fullName?: string
//   avatar?: string
// }

// interface PostMedia {
//   url: string
//   type: 'image' | 'video'
//   _id?: string
// }

// interface PostComment {
//   _id: string
//   author: { _id: string; username: string; avatar?: string }
//   text: string
//   createdAt?: string
// }

// interface Post {
//   _id: string
//   author: PostAuthor
//   caption: string
//   media: PostMedia[]
//   likes: string[]
//   likesCount: number
//   isLiked: boolean
//   comments: PostComment[]
//   commentsCount: number
//   createdAt: string
// }

// interface Story {
//   id: number
//   username: string
// }

// const STORIES: Story[] = [
//   { id: 1, username: 'behruz_kh' },
//   { id: 2, username: 'us1manov' },
//   { id: 3, username: 'shaxriyor_mma' },
//   { id: 4, username: 'sardor_3518' },
//   { id: 5, username: 'beaxy_028' },
//   { id: 6, username: 'jxsbhcew' },
//   { id: 7, username: 'azamatov_07' },
//   { id: 8, username: 'sotimboyev_09' },
//   { id: 9, username: 'krinchlar' },
// ]

// export default function FeedPage() {
//   const navigate = useNavigate();
//   const [suggestions, setSuggestions] = useState<any[]>([]);
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [likedPosts, setLikedPosts] = useState<string[]>([]);
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

//   // Comment modal
//   const [commentPost, setCommentPost] = useState<Post | null>(null);
//   const [commentText, setCommentText] = useState('');
//   const [commentLoading, setCommentLoading] = useState(false);

//   // Current user
//   const currentUserData = localStorage.getItem('user_data');
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null;
//   const currentUserId = parsedUser?._id || parsedUser?.id || null;

//   // Fetch posts
//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     setLoading(true);
//     try {
//       const data: any = await api.get('/posts/feed?page=1&limit=12');
//       const postsArray: Post[] = Array.isArray(data) ? data : data.posts || [];
//       setPosts(postsArray);

//       // Backend isLiked maydonini o'zi qaytaradi — shundan foydalanamiz
//       const likedPostIds = postsArray
//         .filter((post) => post.isLiked)
//         .map((post) => post._id);
//       setLikedPosts(likedPostIds);
//     } catch (err) {
//       console.error('Posts yuklashda xatolik:', err);
//       setPosts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch suggestions
//   useEffect(() => {
//     api.get('/users/suggestions')
//       .then((data: any) => setSuggestions(data))
//       .catch((err) => console.error("Suggestions yuklashda xatolik:", err));
//   }, []);

//   // Like/Unlike post
//   const handleLikePost = async (postId: string) => {
//     const wasLiked = likedPosts.includes(postId);

//     // Optimistik UI yangilash
//     setLikedPosts(prev => wasLiked ? prev.filter(id => id !== postId) : [...prev, postId]);
//     setPosts(prev => prev.map(post => {
//       if (post._id === postId) {
//         return {
//           ...post,
//           likesCount: wasLiked ? Math.max(0, (post.likesCount || 0) - 1) : (post.likesCount || 0) + 1,
//         };
//       }
//       return post;
//     }));

//     try {
//       await api.post(`/posts/${postId}/like`);
//     } catch (err) {
//       // Xato bo'lsa holatni qaytaramiz
//       setLikedPosts(prev => wasLiked ? [...prev, postId] : prev.filter(id => id !== postId));
//       setPosts(prev => prev.map(post => {
//         if (post._id === postId) {
//           return {
//             ...post,
//             likesCount: wasLiked ? (post.likesCount || 0) + 1 : Math.max(0, (post.likesCount || 0) - 1),
//           };
//         }
//         return post;
//       }));
//       console.error('Like xatolik:', err);
//     }
//   };

//   // Delete post
//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/posts/${postId}`);
//       setPosts(prev => prev.filter(post => post._id !== postId));
//       setDeleteConfirm(null);
//     } catch (err) {
//       console.error('Delete xatolik:', err);
//     }
//   };

//   // Open comment modal
//   const openCommentModal = (post: Post) => {
//     setCommentPost(post);
//     setCommentText('');
//   };

//   // Add comment
//   const handleAddComment = async () => {
//     if (!commentPost || !commentText.trim()) return;
//     setCommentLoading(true);
//     const text = commentText.trim();

//     // Optimistik comment — joriy foydalanuvchi ma'lumotidan foydalanamiz
//     const optimisticComment: PostComment = {
//       _id: `temp-${Date.now()}`,
//       author: { _id: currentUserId, username: parsedUser?.username || 'you', avatar: parsedUser?.avatar || '' },
//       text,
//     };

//     setPosts(prev => prev.map(post => {
//       if (post._id === commentPost._id) {
//         return { ...post, comments: [...(post.comments || []), optimisticComment], commentsCount: (post.commentsCount || 0) + 1 };
//       }
//       return post;
//     }));
//     setCommentPost(prev => prev ? {
//       ...prev,
//       comments: [...(prev.comments || []), optimisticComment],
//       commentsCount: (prev.commentsCount || 0) + 1,
//     } : prev);
//     setCommentText('');

//     try {
//       await api.post(`/posts/${commentPost._id}/comments`, { text });
//     } catch (err) {
//       console.error("Comment qo'shishda xatolik:", err);
//     } finally {
//       setCommentLoading(false);
//     }
//   };

//   // Format time
//   const formatTime = (createdAt: string) => {
//     const postDate = new Date(createdAt);
//     const now = new Date();
//     const diffMs = now.getTime() - postDate.getTime();
//     const diffMins = Math.floor(diffMs / 60000);
//     const diffHours = Math.floor(diffMs / 3600000);
//     const diffDays = Math.floor(diffMs / 86400000);

//     if (diffMins < 1) return 'now';
//     if (diffMins < 60) return `${diffMins}m`;
//     if (diffHours < 24) return `${diffHours}h`;
//     if (diffDays < 7) return `${diffDays}d`;

//     return postDate.toLocaleDateString();
//   };

//   return (
//     <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen">
//       <div className="w-full max-w-[470px]">
//         {/* Stories */}
//         <div className="-ml-[50px] pb-3">
//           <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
//             {STORIES.map((s) => (
//               <div key={s.id} className="flex flex-col gap-1 items-center flex-shrink-0 cursor-pointer hover:opacity-70 transition">
//                 <div className="w-21 h-21 rounded-full p-[3px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                   <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
//                     <div className="w-full h-full rounded-full overflow-hidden bg-[#262626]"></div>
//                   </div>
//                 </div>
//                 <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">{s.username}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Loading State */}
//         {loading && (
//           <div className="flex justify-center py-10">
//             <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {/* Posts */}
//         {!loading && posts.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-10">
//             <p className="text-[#a8a8a8] text-[14px]">No posts yet</p>
//           </div>
//         ) : (
//           posts.map((post) => {
//             const isLiked = likedPosts.includes(post._id);
//             const isOwnPost = post.author?._id === currentUserId;
//             const likesCount = post.likesCount ?? post.likes?.length ?? 0;
//             const commentsCount = post.commentsCount ?? post.comments?.length ?? 0;
//             const mediaItem = post.media?.[0];
//             const mediaUrl = mediaItem ? getFileUrl(mediaItem.url) : '';

//             return (
//               <div key={post._id} className="mb-4 w-[450px] rounded-[10px] bg-[#1a1a1a]">
//                 {/* Post Header */}
//                 <div className="relative w-full">
//                   <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
//                     <div
//                       className="flex items-center gap-2.5 cursor-pointer hover:opacity-70 transition"
//                       onClick={() => navigate(`/profile/${post.author?.username}`)}
//                     >
//                       <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                         <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12] overflow-hidden flex items-center justify-center">
//                           {post.author?.avatar ? (
//                             <img src={getFileUrl(post.author.avatar)} alt={post.author.username} className="w-full h-full object-cover" />
//                           ) : (
//                             <span className="text-white text-[11px] font-bold">{post.author?.username?.charAt(0).toUpperCase()}</span>
//                           )}
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <p className="text-[14px] font-medium text-white">{post.author?.username}</p>
//                         <span className="text-[#a8a8a8] text-[14px]">• {formatTime(post.createdAt)}</span>
//                       </div>
//                     </div>

//                     {/* Post Menu - Only for own posts */}
//                     {isOwnPost && (
//                       <div className="relative group">
//                         <button className="text-white hover:opacity-70 transition">
//                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                             <circle cx="12" cy="5" r="1" />
//                             <circle cx="12" cy="12" r="1" />
//                             <circle cx="12" cy="19" r="1" />
//                           </svg>
//                         </button>
//                         <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition z-50">
//                           <button
//                             onClick={() => setDeleteConfirm(post._id)}
//                             className="block w-full text-left px-4 py-2 text-red-500 text-[13px] hover:bg-[#2a2a2a] transition whitespace-nowrap"
//                           >
//                             Delete
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {/* Post Media — image yoki video */}
//                   <div className="w-[450px] h-[570px] bg-black rounded-[10px] overflow-hidden flex items-center justify-center">
//                     {mediaUrl && mediaItem?.type === 'video' ? (
//                       <video src={mediaUrl} className="w-full h-full object-cover" controls />
//                     ) : mediaUrl ? (
//                       <img src={mediaUrl} alt="post" className="w-full h-full object-cover" />
//                     ) : null}
//                   </div>
//                 </div>

//                 {/* Post Footer */}
//                 <div className="px-3 pt-4 pb-3">
//                   {/* Like button */}
//                   <div className="flex gap-4 mb-3">
//                     <button
//                       onClick={() => handleLikePost(post._id)}
//                       className="hover:opacity-70 transition"
//                     >
//                       {isLiked ? (
//                         <svg width="24" height="24" viewBox="0 0 24 24" fill="#e31c23" stroke="#e31c23" strokeWidth="2">
//                           <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                         </svg>
//                       ) : (
//                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                           <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                         </svg>
//                       )}
//                     </button>

//                     <button onClick={() => openCommentModal(post)} className="hover:opacity-70 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
//                       </svg>
//                     </button>

//                     <button className="hover:opacity-70 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="18" cy="5" r="3"></circle>
//                         <circle cx="6" cy="12" r="3"></circle>
//                         <circle cx="18" cy="19" r="3"></circle>
//                         <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
//                         <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
//                       </svg>
//                     </button>
//                   </div>

//                   {/* Likes Count */}
//                   {likesCount > 0 && (
//                     <p className="text-[14px] font-semibold text-white mb-2">
//                       {likesCount} {likesCount === 1 ? 'like' : 'likes'}
//                     </p>
//                   )}

//                   {/* Caption */}
//                   {post.caption && (
//                     <p className="text-[14px] text-white mb-2">
//                       <span className="font-medium">{post.author?.username}</span> {post.caption}
//                     </p>
//                   )}

//                   {/* Comments */}
//                   {commentsCount > 0 ? (
//                     <p
//                       onClick={() => openCommentModal(post)}
//                       className="text-[14px] text-[#a8a8a8] cursor-pointer hover:opacity-70"
//                     >
//                       View all {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
//                     </p>
//                   ) : (
//                     <p
//                       onClick={() => openCommentModal(post)}
//                       className="text-[14px] text-[#a8a8a8] cursor-pointer hover:opacity-70"
//                     >
//                       Add a comment...
//                     </p>
//                   )}
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* Right Panel - Suggestions */}
//       <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-full bg-[#333] overflow-hidden">
//               {parsedUser?.avatar && (
//                 <img src={getFileUrl(parsedUser.avatar)} alt="avatar" className="w-full h-full rounded-full object-cover" />
//               )}
//             </div>
//             <div>
//               <p className="text-[14px] font-[540] text-white font-sans">{parsedUser?.username || 'User'}</p>
//               <p className="text-[14px] text-[#a8a8a8] font-normal">{parsedUser?.fullName || 'Instagram User'}</p>
//             </div>
//           </div>
//           <button className="text-[13px] font-[500] text-blue-300 font-sans hover:opacity-70 transition">Switch</button>
//         </div>

//         <div className="flex items-center justify-between mb-4 mt-6">
//           <p className="text-[14px] font-[540] text-white font-sans">Suggested for you</p>
//           <button className="text-[12px] font-[500] text-white font-sans hover:opacity-70 transition">See all</button>
//         </div>

//         {/* Suggestions */}
//         {suggestions.map((s: any) => (
//           <div
//             key={s._id || s.id}
//             onClick={() => navigate(`/profile/${s.username}`)}
//             className="flex items-center justify-between mb-4 cursor-pointer hover:opacity-80 transition"
//           >
//             <div className="flex items-center gap-3">
//               <div className="w-8 h-8 rounded-full bg-[#333] overflow-hidden">
//                 {s.avatar && <img src={getFileUrl(s.avatar)} alt={s.username} className="w-full h-full object-cover" />}
//               </div>
//               <div>
//                 <p className="text-[14px] font-[550] text-white leading-[18px] font-sans">{s.username}</p>
//                 <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">Suggested for you</p>
//               </div>
//             </div>
//             <button className="text-[12px] font-[600] text-blue-300 font-sans hover:opacity-70 transition">Follow</button>
//           </div>
//         ))}

//         <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
//           {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
//             <span key={item} className="cursor-pointer hover:underline text-[#737373] transition">
//               {item}
//               {index !== 9 && <span className="mx-[2px]">·</span>}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Delete Post Confirmation Modal */}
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

//       {/* Comment Modal */}
//       {commentPost && (
//         <div className="fixed inset-0 z-[65] flex items-center justify-center bg-black/70" onClick={() => setCommentPost(null)}>
//           <div className="bg-[#1a1a1a] rounded-xl w-[420px] max-h-[80vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
//             <div className="flex items-center justify-between px-4 py-3 border-b border-[#2a2a2a]">
//               <p className="text-[15px] font-semibold text-white">Comments</p>
//               <button onClick={() => setCommentPost(null)} className="text-white hover:opacity-70 transition">
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                   <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                 </svg>
//               </button>
//             </div>

//             <div className="flex-1 overflow-y-auto px-4 py-3">
//               {commentPost.caption && (
//                 <p className="text-[14px] text-white mb-3">
//                   <span className="font-semibold">{commentPost.author?.username}</span> {commentPost.caption}
//                 </p>
//               )}
//               {(commentPost.comments || []).length === 0 ? (
//                 <p className="text-[13px] text-[#a8a8a8]">No comments yet. Be the first to comment.</p>
//               ) : (
//                 (commentPost.comments || []).map((c: any, i: number) => (
//                   <div key={c._id || i} className="flex items-start gap-2 mb-3">
//                     <div className="w-7 h-7 rounded-full bg-[#363636] overflow-hidden shrink-0 flex items-center justify-center">
//                       {c.author?.avatar ? (
//                         <img src={getFileUrl(c.author.avatar)} alt={c.author.username} className="w-full h-full object-cover" />
//                       ) : (
//                         <span className="text-white text-[10px] font-bold">{c.author?.username?.charAt(0).toUpperCase()}</span>
//                       )}
//                     </div>
//                     <p className="text-[14px] text-white">
//                       <span className="font-semibold">{c.author?.username || 'user'}</span> {c.text}
//                     </p>
//                   </div>
//                 ))
//               )}
//             </div>

//             <div className="border-t border-[#2a2a2a] px-4 py-3 flex items-center gap-2">
//               <input
//                 type="text"
//                 value={commentText}
//                 onChange={(e) => setCommentText(e.target.value)}
//                 onKeyDown={(e) => { if (e.key === 'Enter' && !commentLoading) handleAddComment() }}
//                 placeholder="Add a comment..."
//                 className="flex-1 bg-transparent text-[14px] text-white placeholder-[#a8a8a8] outline-none"
//               />
//               <button
//                 onClick={handleAddComment}
//                 disabled={!commentText.trim() || commentLoading}
//                 className="text-[14px] font-semibold text-[#0095f6] hover:text-white disabled:opacity-40 transition"
//               >
//                 Post
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }


























// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { api } from '@/shared/api/instance';
// import { storyApi } from '@/entities/story/api/storyApi';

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

// interface Post {
//   _id: string
//   userId: string
//   username: string
//   userAvatar?: string
//   caption: string
//   image: string
//   likes: string[]
//   comments: any[]
//   createdAt: string
// }

// interface StoryItem {
//   _id: string
//   media: string
//   caption?: string
//   createdAt: string
// }

// interface StoryGroup {
//   userId: string
//   username: string
//   avatar: string
//   isOwn: boolean
//   stories: StoryItem[]
// }

// export default function FeedPage() {
//   const navigate = useNavigate();
//   const [suggestions, setSuggestions] = useState<any[]>([]);
//   const [posts, setPosts] = useState<Post[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [likedPosts, setLikedPosts] = useState<string[]>([]);
//   const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
//   const [followingIds, setFollowingIds] = useState<string[]>([]);

//   // Stories
//   const [storyGroups, setStoryGroups] = useState<StoryGroup[]>([]);
//   const [storiesLoading, setStoriesLoading] = useState(false);
//   const [viewerGroup, setViewerGroup] = useState<StoryGroup | null>(null);
//   const [viewerIndex, setViewerIndex] = useState(0);
//   const [uploadingStory, setUploadingStory] = useState(false);

//   // Current user
//   const currentUserData = localStorage.getItem('user_data');
//   const parsedUser = currentUserData ? JSON.parse(currentUserData) : null;
//   const currentUserId = parsedUser?._id || parsedUser?.id || null;
//   const currentUsername = parsedUser?.username || null;

//   // Fetch posts
//   useEffect(() => {
//     fetchPosts();
//   }, []);

//   const fetchPosts = async () => {
//     setLoading(true);
//     try {
//       const data: any = await api.get('/api/posts/explore?page=1&limit=12');
//       const postsArray = Array.isArray(data) ? data : data.posts || [];
//       setPosts(postsArray);

//       // Get liked posts
//       const likedPostIds = postsArray
//         .filter((post: Post) => post.likes.includes(String(currentUserId)))
//         .map((post: Post) => post._id);
//       setLikedPosts(likedPostIds);
//     } catch (err) {
//       console.error('Posts yuklashda xatolik:', err);
//       setPosts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Fetch suggestions
//   useEffect(() => {
//     api.get('/users/suggestions')
//       .then((data: any) => setSuggestions(data))
//       .catch((err) => console.error("Suggestions yuklashda xatolik:", err));
//   }, []);

//   // Load followed user ids from localStorage
//   useEffect(() => {
//     const savedFollows = localStorage.getItem('followed_user_ids');
//     const ids = savedFollows ? JSON.parse(savedFollows) : [];
//     setFollowingIds(ids);
//   }, []);

//   // Fetch stories — own + following users
//   useEffect(() => {
//     fetchStories();
//   }, [followingIds, suggestions]);

//   const fetchStories = async () => {
//     if (!currentUserId) return;
//     setStoriesLoading(true);
//     try {
//       // Build user list: self first, then followed users
//       const targets: { userId: string; username: string; avatar: string; isOwn: boolean }[] = [
//         { userId: String(currentUserId), username: currentUsername || 'You', avatar: parsedUser?.avatar || '', isOwn: true },
//       ];

//       followingIds.forEach((id) => {
//         const match = suggestions.find((s: any) => String(s._id || s.id) === String(id));
//         targets.push({
//           userId: String(id),
//           username: match?.username || 'user',
//           avatar: match?.avatar || '',
//           isOwn: false,
//         });
//       });

//       const results = await Promise.all(
//         targets.map(async (t) => {
//           try {
//             const data: any = await storyApi.getByUser(t.userId);
//             const stories = Array.isArray(data) ? data : data.stories || [];
//             return { ...t, stories };
//           } catch {
//             return { ...t, stories: [] };
//           }
//         })
//       );

//       // Faqat o'zining (har doim ko'rinadi) va story bori bor userlarni ko'rsatamiz
//       const filtered = results.filter((g) => g.isOwn || g.stories.length > 0);
//       setStoryGroups(filtered);
//     } catch (err) {
//       console.error('Stories yuklashda xatolik:', err);
//     } finally {
//       setStoriesLoading(false);
//     }
//   };

//   // Upload new story
//   const handleStoryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setUploadingStory(true);
//     try {
//       await storyApi.create(file, '');
//       await fetchStories();
//     } catch (err) {
//       console.error('Story yuklashda xatolik:', err);
//     } finally {
//       setUploadingStory(false);
//       e.target.value = '';
//     }
//   };

//   // Delete own story
//   const handleDeleteStory = async (storyId: string) => {
//     try {
//       await storyApi.delete(storyId);
//       setViewerGroup(null);
//       setViewerIndex(0);
//       await fetchStories();
//     } catch (err) {
//       console.error("Story o'chirishda xatolik:", err);
//     }
//   };

//   const openStoryViewer = (group: StoryGroup) => {
//     if (group.stories.length === 0) return;
//     setViewerGroup(group);
//     setViewerIndex(0);
//   };

//   const goNextStory = () => {
//     if (!viewerGroup) return;
//     if (viewerIndex < viewerGroup.stories.length - 1) {
//       setViewerIndex(prev => prev + 1);
//     } else {
//       setViewerGroup(null);
//       setViewerIndex(0);
//     }
//   };

//   const goPrevStory = () => {
//     if (viewerIndex > 0) {
//       setViewerIndex(prev => prev - 1);
//     }
//   };

//   // Like/Unlike post
//   const handleLikePost = async (postId: string) => {
//     try {
//       await api.post(`/api/posts/${postId}/like`);
      
//       // Update local state
//       setLikedPosts(prev => {
//         if (prev.includes(postId)) {
//           return prev.filter(id => id !== postId);
//         } else {
//           return [...prev, postId];
//         }
//       });

//       // Update posts likes count
//       setPosts(prev => prev.map(post => {
//         if (post._id === postId) {
//           if (likedPosts.includes(postId)) {
//             // Unlike - remove current user from likes
//             return {
//               ...post,
//               likes: post.likes.filter(id => id !== String(currentUserId))
//             };
//           } else {
//             // Like - add current user to likes
//             return {
//               ...post,
//               likes: [...post.likes, String(currentUserId)]
//             };
//           }
//         }
//         return post;
//       }));
//     } catch (err) {
//       console.error('Like xatolik:', err);
//     }
//   };

//   // Follow/Unfollow suggestion user
//   const handleFollowSuggestion = async (e: React.MouseEvent, targetUser: any) => {
//     e.stopPropagation();
//     const uId = targetUser._id || targetUser.id;
//     if (!uId) return;

//     const isAlreadyFollowing = followingIds.includes(String(uId));

//     if (isAlreadyFollowing) {
//       setFollowingIds(prev => prev.filter(id => id !== String(uId)));
//     } else {
//       setFollowingIds(prev => [...prev, String(uId)]);
//     }

//     const savedFollows = localStorage.getItem('followed_user_ids');
//     let ids: string[] = savedFollows ? JSON.parse(savedFollows) : [];
//     if (isAlreadyFollowing) {
//       ids = ids.filter(id => id !== String(uId));
//     } else {
//       if (!ids.includes(String(uId))) ids.push(String(uId));
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(ids));

//     try {
//       await api.post(`/users/${uId}/follow`);
//     } catch (err) {
//       // Xato bo'lsa holatni qaytaramiz
//       if (isAlreadyFollowing) {
//         setFollowingIds(prev => [...prev, String(uId)]);
//       } else {
//         setFollowingIds(prev => prev.filter(id => id !== String(uId)));
//       }
//       console.error('Follow error:', err);
//     }
//   };

//   // Delete post
//   const handleDeletePost = async (postId: string) => {
//     try {
//       await api.delete(`/api/posts/${postId}`);
//       setPosts(prev => prev.filter(post => post._id !== postId));
//       setDeleteConfirm(null);
//     } catch (err) {
//       console.error('Delete xatolik:', err);
//     }
//   };

//   // Format time
//   const formatTime = (createdAt: string) => {
//     const postDate = new Date(createdAt);
//     const now = new Date();
//     const diffMs = now.getTime() - postDate.getTime();
//     const diffMins = Math.floor(diffMs / 60000);
//     const diffHours = Math.floor(diffMs / 3600000);
//     const diffDays = Math.floor(diffMs / 86400000);

//     if (diffMins < 1) return 'now';
//     if (diffMins < 60) return `${diffMins}m`;
//     if (diffHours < 24) return `${diffHours}h`;
//     if (diffDays < 7) return `${diffDays}d`;
    
//     return postDate.toLocaleDateString();
//   };

//   return (
//     <div className="flex justify-center gap-38 px-6 py-6 bg-[#0d0f12] min-h-screen">
//       <div className="w-full max-w-[470px]">
//         {/* Stories */}
//         <div className="-ml-[50px] pb-3">
//           <div className="flex gap-4 pb-4 mb-4 overflow-x-auto scrollbar-hide w-[590px] flex-nowrap">
//             {storiesLoading && storyGroups.length === 0 ? (
//               <div className="flex items-center justify-center w-full py-4">
//                 <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
//               </div>
//             ) : (
//               storyGroups.map((group) => {
//                 const hasStory = group.stories.length > 0;
//                 return (
//                   <div
//                     key={group.userId}
//                     className="flex flex-col gap-1 items-center flex-shrink-0 cursor-pointer hover:opacity-70 transition relative"
//                     onClick={() => {
//                       if (group.isOwn && !hasStory) {
//                         document.getElementById('story-upload-input')?.click();
//                       } else {
//                         openStoryViewer(group);
//                       }
//                     }}
//                   >
//                     <div className={`w-21 h-21 rounded-full p-[3px] ${hasStory ? 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]' : 'bg-[#363636]'}`}>
//                       <div className="w-full h-full rounded-full bg-[#1a1a1a] p-[1px]">
//                         <div className="w-full h-full rounded-full overflow-hidden bg-[#262626] flex items-center justify-center">
//                           {group.avatar ? (
//                             <img src={getAvatarUrl(group.avatar)} alt={group.username} className="w-full h-full object-cover" />
//                           ) : (
//                             <span className="text-white font-bold text-[20px]">{group.username?.charAt(0).toUpperCase()}</span>
//                           )}
//                         </div>
//                       </div>
//                     </div>
//                     {group.isOwn && !hasStory && (
//                       <div className="absolute bottom-5 right-0 w-6 h-6 bg-[#0095f6] rounded-full flex items-center justify-center border-2 border-[#0d0f12]">
//                         {uploadingStory ? (
//                           <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" />
//                         ) : (
//                           <span className="text-white text-[14px] leading-none">+</span>
//                         )}
//                       </div>
//                     )}
//                     <span className="text-[12px] text-gray-300 font-medium w-16 text-center truncate">
//                       {group.isOwn ? 'Your story' : group.username}
//                     </span>
//                   </div>
//                 );
//               })
//             )}
//             <input
//               id="story-upload-input"
//               type="file"
//               accept="image/*,video/*"
//               className="hidden"
//               onChange={handleStoryFileChange}
//             />
//           </div>
//         </div>

//         {/* Loading State */}
//         {loading && (
//           <div className="flex justify-center py-10">
//             <div className="h-8 w-8 animate-spin rounded-full border-2 border-white border-t-transparent" />
//           </div>
//         )}

//         {/* Posts */}
//         {!loading && posts.length === 0 ? (
//           <div className="flex flex-col items-center justify-center py-10">
//             <p className="text-[#a8a8a8] text-[14px]">No posts yet</p>
//           </div>
//         ) : (
//           posts.map((post) => {
//             const isLiked = likedPosts.includes(post._id);
//             const isOwnPost = post.userId === currentUserId || post.userId === currentUsername;
//             const likesCount = post.likes.length;
//             const commentsCount = post.comments ? post.comments.length : 0;

//             return (
//               <div key={post._id} className="mb-4 w-[450px] rounded-[10px] bg-[#1a1a1a]">
//                 {/* Post Header */}
//                 <div className="relative w-full">
//                   <div className="absolute top-0 left-0 w-full z-10 flex items-center rounded-[10px] justify-between px-3 py-3 bg-gradient-to-b from-black/60 to-transparent">
//                     <div 
//                       className="flex items-center gap-2.5 cursor-pointer hover:opacity-70 transition"
//                       onClick={() => navigate(`/profile/${post.username}`)}
//                     >
//                       <div className="w-8 h-8 rounded-full p-[2px] bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]">
//                         <div className="w-full h-full rounded-full bg-[#1a1a1a] border-2 border-[#0d0f12] overflow-hidden">
//                           {post.userAvatar && (
//                             <img src={getAvatarUrl(post.userAvatar)} alt={post.username} className="w-full h-full object-cover" />
//                           )}
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-1">
//                         <p className="text-[14px] font-medium text-white">{post.username}</p>
//                         <span className="text-[#a8a8a8] text-[14px]">• {formatTime(post.createdAt)}</span>
//                       </div>
//                     </div>

//                     {/* Post Menu - Only for own posts */}
//                     {isOwnPost && (
//                       <div className="relative group">
//                         <button className="text-white hover:opacity-70 transition">
//                           <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                             <circle cx="12" cy="5" r="1" />
//                             <circle cx="12" cy="12" r="1" />
//                             <circle cx="12" cy="19" r="1" />
//                           </svg>
//                         </button>
//                         <div className="absolute right-0 top-full mt-2 bg-[#1c1c1c] rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition z-50">
//                           <button 
//                             onClick={() => setDeleteConfirm(post._id)}
//                             className="block w-full text-left px-4 py-2 text-red-500 text-[13px] hover:bg-[#2a2a2a] transition whitespace-nowrap"
//                           >
//                             Delete
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                   </div>

//                   {/* Post Image */}
//                   <div className="w-[450px] h-[570px] bg-black rounded-[10px] overflow-hidden">
//                     {post.image && (
//                       <img src={post.image} alt="post" className="w-full h-full object-cover" />
//                     )}
//                   </div>
//                 </div>

//                 {/* Post Footer */}
//                 <div className="px-3 pt-4 pb-3">
//                   {/* Like button */}
//                   <div className="flex gap-4 mb-3">
//                     <button 
//                       onClick={() => handleLikePost(post._id)}
//                       className="hover:opacity-70 transition"
//                     >
//                       {isLiked ? (
//                         <svg width="24" height="24" viewBox="0 0 24 24" fill="#e31c23" stroke="#e31c23" strokeWidth="2">
//                           <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                         </svg>
//                       ) : (
//                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                           <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//                         </svg>
//                       )}
//                     </button>

//                     <button className="hover:opacity-70 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
//                       </svg>
//                     </button>

//                     <button className="hover:opacity-70 transition">
//                       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                         <circle cx="18" cy="5" r="3"></circle>
//                         <circle cx="6" cy="12" r="3"></circle>
//                         <circle cx="18" cy="19" r="3"></circle>
//                         <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
//                         <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
//                       </svg>
//                     </button>
//                   </div>

//                   {/* Likes Count */}
//                   {likesCount > 0 && (
//                     <p className="text-[14px] font-semibold text-white mb-2">
//                       {likesCount} {likesCount === 1 ? 'like' : 'likes'}
//                     </p>
//                   )}

//                   {/* Caption */}
//                   <p className="text-[14px] text-white mb-2">
//                     <span className="font-medium">{post.username}</span> {post.caption}
//                   </p>

//                   {/* Comments Count */}
//                   {commentsCount > 0 && (
//                     <p className="text-[14px] text-[#a8a8a8] cursor-pointer hover:opacity-70">
//                       View all {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             );
//           })
//         )}
//       </div>

//       {/* Right Panel - Suggestions */}
//       <div className="hidden xl:block w-[320px] shrink-0 pt-8 pl-8">
//         <div className="flex items-center justify-between mb-5">
//           <div className="flex items-center gap-3">
//             <div className="w-11 h-11 rounded-full bg-[#333]">
//               {parsedUser?.avatar && (
//                 <img src={getAvatarUrl(parsedUser.avatar)} alt="avatar" className="w-full h-full rounded-full object-cover" />
//               )}
//             </div>
//             <div>
//               <p className="text-[14px] font-[540] text-white font-sans">{currentUsername || 'User'}</p>
//               <p className="text-[14px] text-[#a8a8a8] font-normal">{parsedUser?.fullName || 'Instagram User'}</p>
//             </div>
//           </div>
//           <button className="text-[13px] font-[500] text-blue-300 font-sans hover:opacity-70 transition">Switch</button>
//         </div>

//         <div className="flex items-center justify-between mb-4 mt-6">
//           <p className="text-[14px] font-[540] text-white font-sans">Suggested for you</p>
//           <button className="text-[12px] font-[500] text-white font-sans hover:opacity-70 transition">See all</button>
//         </div>

//         {/* Suggestions */}
//         {suggestions.map((s: any) => {
//           const sId = s._id || s.id;
//           const isFollowed = followingIds.includes(String(sId));
//           return (
//             <div 
//               key={sId} 
//               onClick={() => navigate(`/profile/${s.username}`)}
//               className="flex items-center justify-between mb-4 cursor-pointer hover:opacity-80 transition"
//             >
//               <div className="flex items-center gap-3">
//                 <div className="w-8 h-8 rounded-full bg-[#333] overflow-hidden">
//                   {s.avatar && <img src={getAvatarUrl(s.avatar)} alt={s.username} className="w-full h-full object-cover" />}
//                 </div>
//                 <div>
//                   <p className="text-[14px] font-[550] text-white leading-[18px] font-sans">{s.username}</p>
//                   <p className="text-[12px] text-[#737373] font-normal leading-[16px] max-w-[160px] truncate">Suggested for you</p>
//                 </div>
//               </div>
//               <button 
//                 onClick={(e) => handleFollowSuggestion(e, s)}
//                 className={`text-[12px] font-[600] font-sans hover:opacity-70 transition ${isFollowed ? 'text-white' : 'text-blue-300'}`}
//               >
//                 {isFollowed ? 'Following' : 'Follow'}
//               </button>
//             </div>
//           );
//         })}

//         <div className="mt-8 flex flex-wrap gap-x-[6px] gap-y-1 text-[12px] text-gray-100 font-normal font-sans">
//           {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item, index) => (
//             <span key={item} className="cursor-pointer hover:underline text-[#737373] transition">
//               {item}
//               {index !== 9 && <span className="mx-[2px]">·</span>}
//             </span>
//           ))}
//         </div>
//       </div>

//       {/* Story Viewer Modal */}
//       {viewerGroup && viewerGroup.stories[viewerIndex] && (
//         <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90" onClick={() => { setViewerGroup(null); setViewerIndex(0); }}>
//           <div className="relative w-[420px] h-[740px] max-h-[90vh] bg-black rounded-xl overflow-hidden" onClick={e => e.stopPropagation()}>
//             {/* Progress bars */}
//             <div className="absolute top-2 left-2 right-2 flex gap-1 z-20">
//               {viewerGroup.stories.map((_, i) => (
//                 <div key={i} className={`h-[2px] flex-1 rounded ${i <= viewerIndex ? 'bg-white' : 'bg-white/30'}`} />
//               ))}
//             </div>

//             {/* Header */}
//             <div className="absolute top-6 left-3 right-3 flex items-center justify-between z-20">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 rounded-full overflow-hidden bg-[#262626] flex items-center justify-center">
//                   {viewerGroup.avatar ? (
//                     <img src={getAvatarUrl(viewerGroup.avatar)} alt={viewerGroup.username} className="w-full h-full object-cover" />
//                   ) : (
//                     <span className="text-white font-bold text-[14px]">{viewerGroup.username?.charAt(0).toUpperCase()}</span>
//                   )}
//                 </div>
//                 <p className="text-white text-[14px] font-medium">{viewerGroup.isOwn ? 'Your story' : viewerGroup.username}</p>
//               </div>
//               <div className="flex items-center gap-3">
//                 {viewerGroup.isOwn && (
//                   <button onClick={() => handleDeleteStory(viewerGroup.stories[viewerIndex]._id)} className="text-white hover:opacity-70 transition">
//                     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                       <polyline points="3 6 5 6 21 6"></polyline>
//                       <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
//                       <path d="M10 11v6"></path>
//                       <path d="M14 11v6"></path>
//                     </svg>
//                   </button>
//                 )}
//                 <button onClick={() => { setViewerGroup(null); setViewerIndex(0); }} className="text-white hover:opacity-70 transition">
//                   <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
//                     <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Media */}
//             <img
//               src={getMediaUrl(viewerGroup.stories[viewerIndex].media)}
//               alt="story"
//               className="w-full h-full object-cover"
//             />

//             {/* Caption */}
//             {viewerGroup.stories[viewerIndex].caption && (
//               <p className="absolute bottom-4 left-3 right-3 text-white text-[14px] z-20">
//                 {viewerGroup.stories[viewerIndex].caption}
//               </p>
//             )}

//             {/* Navigation zones */}
//             <button onClick={goPrevStory} className="absolute left-0 top-0 w-1/3 h-full z-10" />
//             <button onClick={goNextStory} className="absolute right-0 top-0 w-1/3 h-full z-10" />
//           </div>
//         </div>
//       )}

//       {/* Delete Post Confirmation Modal */}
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
