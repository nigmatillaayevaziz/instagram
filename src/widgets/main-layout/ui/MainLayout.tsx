// widgets/main-layout/ui/MainLayout.tsx
// Login bo'lgan userlar ko'radigan asosiy layout

// import { NavLink, Outlet } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'

// const NAV = [
//   { to: PATHS.FEED, label: 'Lenta', end: true },
//   { to: PATHS.EXPLORE, label: 'Kashf qilish' },
//   { to: PATHS.SETTINGS, label: 'Sozlamalar' },
// ]

// const linkClass = ({ isActive }: { isActive: boolean }) =>
//   `text-sm font-medium transition ${
//     isActive ? 'text-gray-900' : 'text-gray-400 hover:text-gray-700'
//   }`

// export const MainLayout = () => {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* TOP NAVBAR — desktop */}
//       <header className="fixed left-0 right-0 top-0 z-50 h-[60px] border-b border-gray-200 bg-white">
//         <div className="mx-auto flex h-full max-w-[975px] items-center justify-between px-4">
//           <NavLink to={PATHS.FEED} className="font-serif text-xl italic">
//             Instagram
//           </NavLink>
//           <nav className="flex items-center gap-5">
//             {NAV.map((item) => (
//               <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
//                 {item.label}
//               </NavLink>
//             ))}
//           </nav>
//         </div>
//       </header>

//       {/* MAIN CONTENT — navbar balandligi uchun padding */}
//       <main className="mx-auto max-w-[975px] px-4 pt-[60px]">
//         <Outlet /> {/* ← Sahifa content shu yerga render bo'ladi */}
//       </main>
//     </div>
//   )
// }










// import { NavLink, Outlet } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'

// export const MainLayout = () => {
//   return (
//     <div className="min-h-screen bg-[#0d0f12] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
//       <div className="flex">

//         {/* ── CHAP SIDEBAR ── */}
//         <aside className="fixed left-0 top-0 h-screen w-[72px] xl:w-[245px] flex flex-col justify-between px-1.5 py-2 border-r border-[#262626] bg-[#0d0f12] z-50">
//           <div className="flex flex-col gap-1">

//             {/* Logo */}
//             <NavLink to={PATHS.FEED} className="flex items-center gap-3 px-3 py-2 mb-4 rounded-lg hover:bg-[#1a1a1a] transition-all">
//               <img className='w-[42px] h-[42px]' src="./imgs/instagramlogo.png" alt="" />
//             </NavLink>

//             {/* Nav items */}
//             {[
//               {
//                 to: PATHS.FEED, label: 'Home', end: true, icon: (
//                   <img className='w-[29px] h-[26px]' src="./imgs/image.png" alt="" />
//                 )
//               },
//               {
//                 to: PATHS.EXPLORE, label: 'Reels', icon: (
//                  <img className='w-[23px] h-[22px] ml-[2px]' src="./imgs/video.png" alt="" />
//                 )
//               },
//               {
//                 to: PATHS.EXPLORE, label: 'Messages', icon: (
//                  <img className='w-[24.5px] h-[23.5px] ml-[2px]' src="./imgs/send.png" alt="" />
//                 )
//               },
//               {
//                 to: PATHS.EXPLORE, label: 'Search', icon: (
//                 <div className='ml-[3px]'>
//                     <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
//                     <circle cx="11" cy="11" r="8" />
//                     <path d="m21 21-4.35-4.35" strokeLinecap="round" />
//                   </svg>
//                 </div>
//                 )
//               },
//               {
//                 to: PATHS.EXPLORE, label: 'Notifications', icon: (
//                  <img className='w-[24px] h-[23px] ml-[2px]' src="./imgs/notification.png" alt="" />
//                 )
//               },
//               {
//                 to: PATHS.EXPLORE, label: 'Create', icon: (
//              <img  className='w-[29px] h-[29px]' src="imgs/plus.png" alt="" />
//                 )
//               },
//               {
//                 to: PATHS.PROFILE, label: 'Profile', icon: (
//                   <div className="w-6 h-6 rounded-full bg-[#333] overflow-hidden">
//                     <div className="w-full h-full bg-[#555]" />
//                   </div>
//                 )
//               },
//             ].map((item, i) => (
//               <NavLink
//                 key={i}
//                 to={item.to}
//                 end={'end' in item ? item.end : false}
//                 className={({ isActive }) =>
//                   `flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all text-white hover:bg-[#1a1a1a] ${isActive ? 'font-bold' : 'font-normal'}`
//                 }
//               >
//                 {item.icon}
//                 <span className="hidden xl:block text-[16px]">{item.label}</span>
//               </NavLink>
//             ))}
//           </div>

//           {/* Bottom */}
//           <div className="flex flex-col gap-1">
//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
//                 <line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" />
//                 <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
//                 <line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" />
//               </svg>
//               <span className="hidden xl:block text-[16px]">More</span>
//             </button>

//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
//                 <rect x="2" y="2" width="9" height="9" rx="2" />
//                 <rect x="13" y="2" width="9" height="9" rx="2" />
//                 <rect x="2" y="13" width="9" height="9" rx="2" />
//                 <rect x="13" y="13" width="9" height="9" rx="2" />
//               </svg>
//               <span className="hidden xl:block text-[16px]">Also from Meta</span>
//             </button>
//           </div>
//         </aside>

//         {/* ── MAIN CONTENT ── */}
//         <main className="ml-[72px] xl:ml-[245px] flex-1 min-h-screen">
//           <Outlet />
//         </main>

//       </div>
//     </div>
//   )
// }










// import { NavLink, Outlet } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'

// export const MainLayout = () => {
//   return (
// <div className="min-h-screen bg-[#0d0f12] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
//   <div className="flex">


//  {/* <div className="fixed left-0 top-0 w-[72px] h-[72px] z-[60] flex items-center justify-center bg-[#0d0f12] ">
//   <NavLink to={PATHS.FEED} className="flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] transition-all p-2">
//     <img className='w-[42px] h-[42px]' src="./imgs/instagramlogo.png" alt="Logo" />
//   </NavLink>
// </div> */}

//     {/* SIDEBAR — logosiz, top-[72px] dan */}

//     <aside className="group fixed left-0 top-[90px] h-[calc(100vh-72px)] w-[72px] hover:w-[245px] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col justify-between px-1.5 py-2 bg-[#0d0f12] z-50 overflow-hidden">
//      <div className="flex flex-col gap-2">
// <div className="px-5">
//       {/* 72px holatida kichik logo, kengayganda to'liq logo */}
//       <img src="./imgs/instagramlogo.png" className="w-[103px] hidden group-hover:block" alt="Logo" />
//       <img src="./imgs/small-logo.png" className="w-[24px] block group-hover:hidden" alt="Small Logo" />
//     </div>

//         {[
//           { to: PATHS.FEED, label: 'Home', end: true, icon: (<img className='w-[29px] h-[26px]' src="./imgs/image.png" alt="" />) },
//           { to: PATHS.EXPLORE, label: 'Reels', icon: (<img className='w-[23px] h-[22px] ml-[2px]' src="./imgs/video.png" alt="" />) },
//           { to: PATHS.EXPLORE, label: 'Messages', icon: (<img className='w-[24.5px] h-[23.5px] ml-[2px]' src="./imgs/send.png" alt="" />) },
//           { to: PATHS.EXPLORE, label: 'Search', icon: (<div className='ml-[3px]'><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg></div>) },
//           { to: PATHS.EXPLORE, label: 'Notifications', icon: (<img className='w-[24px] h-[23px] ml-[2px]' src="./imgs/notification.png" alt="" />) },
//           { to: PATHS.EXPLORE, label: 'Create', icon: (<img className='w-[29px] h-[29px]' src="imgs/plus.png" alt="" />) },
//           { to: PATHS.PROFILE, label: 'Profile', icon: (<div className="w-6 h-6 rounded-full bg-[#333] overflow-hidden"><div className="w-full h-full bg-[#555]" /></div>) },
//         ].map((item, i) => (
//           <NavLink
//             key={i}
//             to={item.to}
//             end={'end' in item ? item.end : false}
//             className={({ isActive }) =>
//               `flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all text-white hover:bg-[#1a1a1a] ${isActive ? 'font-bold' : 'font-normal'}`
//             }
//           >
//             <div className="shrink-0">{item.icon}</div>
//             <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">{item.label}</span>
//           </NavLink>
//         ))}
//       </div>

//       <div className="flex flex-col gap-1">
//         <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//           <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" /><line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" /><line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" /></svg>
//           <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">More</span>
//         </button>
//         <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//           <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="9" height="9" rx="2" /><rect x="13" y="2" width="9" height="9" rx="2" /><rect x="2" y="13" width="9" height="9" rx="2" /><rect x="13" y="13" width="9" height="9" rx="2" /></svg>
//           <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">Also from Meta</span>
//         </button>
//       </div>
//     </aside>

//     {/* MAIN CONTENT */}
//     <main className="ml-[72px] flex-1 min-h-screen">

//       <Outlet />
//     </main>

//   </div>
// </div>
//   )
// }












// import { NavLink, Outlet } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'

// export const MainLayout = () => {
//   return (
//     <div className="min-h-screen bg-[#0d0f12] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
//       <div className="flex">
//         {/* SIDEBAR */}
//         <aside className="group fixed left-0 top-0 h-screen w-[72px] hover:w-[245px] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col justify-between py-6 bg-[#0d0f12] z-[60] border-r border-[#262626] overflow-hidden">

//           <div className="flex flex-col gap-6">
//             {/* Logo qismi (Doim o'z joyida) */}
//             <div className="fixed left-0 top-0 w-[72px] h-[72px] z-[60] flex items-center justify-center bg-[#0d0f12] ">
//               <NavLink to={PATHS.FEED} className="flex items-center justify-center rounded-lg hover:bg-[#1a1a1a] transition-all ">
//                 <img className='w-[42px] h-[42px]' src="./imgs/instagramlogo.png" alt="Logo" />
//               </NavLink>
//             </div>

//             {/* Menu qismi */}
//             <div className="flex flex-col gap-2 px-1.5">
//               {[
//                 { to: PATHS.FEED, label: 'Home', end: true, icon: (<img className='w-[29px] h-[26px]' src="./imgs/image.png" alt="" />) },
//                 { to: PATHS.EXPLORE, label: 'Reels', icon: (<img className='w-[23px] h-[22px] ml-[2px]' src="./imgs/video.png" alt="" />) },
//                 { to: PATHS.EXPLORE, label: 'Messages', icon: (<img className='w-[24.5px] h-[23.5px] ml-[2px]' src="./imgs/send.png" alt="" />) },
//                 { to: PATHS.EXPLORE, label: 'Search', icon: (<div className='ml-[3px]'><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg></div>) },
//                 { to: PATHS.EXPLORE, label: 'Notifications', icon: (<img className='w-[24px] h-[23px] ml-[2px]' src="./imgs/notification.png" alt="" />) },
//                 { to: PATHS.EXPLORE, label: 'Create', icon: (<img className='w-[29px] h-[29px]' src="imgs/plus.png" alt="" />) },
//                 { to: PATHS.PROFILE, label: 'Profile', icon: (<div className="w-6 h-6 rounded-full bg-[#333] overflow-hidden"><div className="w-full h-full bg-[#555]" /></div>) },
//               ].map((item, i) => (
//                 <NavLink
//                   key={i}
//                   to={item.to}
//                   end={'end' in item ? item.end : false}
//                   className={({ isActive }) =>
//                     `flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all text-white hover:bg-[#1a1a1a] ${isActive ? 'font-bold' : 'font-normal'}`
//                   }
//                 >
//                   <div className="shrink-0">{item.icon}</div>
//                   <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">{item.label}</span>
//                 </NavLink>
//               ))}
//             </div>
//           </div>

//           {/* Footer qismi */}
//           <div className="flex flex-col gap-1 px-1.5">
//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" /><line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" /><line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" /></svg>
//               <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">More</span>
//             </button>
//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="9" height="9" rx="2" /><rect x="13" y="2" width="9" height="9" rx="2" /><rect x="2" y="13" width="9" height="9" rx="2" /><rect x="13" y="13" width="9" height="9" rx="2" /></svg>
//               <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">Also from Meta</span>
//             </button>
//           </div>
//         </aside>

//         {/* MAIN CONTENT */}
//         <main className="ml-[72px] flex-1 min-h-screen">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   )
// }

































// import { NavLink, Outlet } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'

// export const MainLayout = () => {
//   return (
//     <div className="min-h-screen bg-[#0d0f12] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
//       <div className="flex">
//         {/* SIDEBAR */}
//         <aside className="group fixed left-0 top-0 h-screen w-[72px] hover:w-[245px] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col justify-between py-6 bg-[#0d0f12] z-[60] overflow-hidden">

//           <div className="flex flex-col gap-6">
//             {/* Logo */}
//             <div className="flex items-center justify-center h-[42px] px-3.5 fixed ">
//               <NavLink to={PATHS.FEED} className="flex items-center justify-center w-[42px] h-[42px] rounded-lg hover:bg-[#1a1a1a] transition-all shrink-0">
//                 <img className='w-[42px] h-[42px]' src="./imgs/instagramlogo.png" alt="Logo" />
//               </NavLink>
//             </div>

//             {/* Menu */}
//             <div className="flex flex-col gap-2 px-1.5 mt-22">
//               {[
//                 { to: PATHS.FEED, label: 'Home', end: true, icon: (<img className='w-[29px] h-[26px] font-sans font-medium' src="./imgs/image.png" alt="" />) },
//                 { to: PATHS.REELS, label: 'Reels', icon: (<img className='w-[23px] h-[22px] ml-[2px] font-sans font-medium' src="./imgs/video.png" alt="" />) },
//                 { to: PATHS.MESSAGES, label: 'Messages', icon: (<img className='w-[24.5px] h-[23.5px] ml-[2px] font-sans' src="./imgs/send.png" alt="" />) },
//                 { to: PATHS.EXPLORE, label: 'Search', icon: (<div className='ml-[3px font-sans]'><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg></div>) },
//                 { to: PATHS.NOTIFICATIONS, label: 'Notifications', icon: (<img className='w-[24px] h-[23px] ml-[2px] font-sans' src="./imgs/notification.png" alt="" />) },
//                 { to: PATHS.CREATE, label: 'Create', icon: (<img className='w-[29px] h-[29px] font-sans' src="imgs/plus.png" alt="" />) },
//                 { to: PATHS.PROFILE, label: 'Profile', icon: (<div className="w-6 h-6 rounded-full bg-[#333] overflow-hidden "><div className="w-full h-full bg-[#555]" /></div>) },
//               ].map((item, i) => (
//                 <NavLink
//                   key={i}
//                   to={item.to}
//                   end={'end' in item ? item.end : false}
//                   className={({ isActive }) =>
//                     `flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all text-white hover:bg-[#1a1a1a] ${isActive ? 'font-bold' : 'font-normal'}`
//                   }
//                 >
//                   <div className="shrink-0">{item.icon}</div>
//                   <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">{item.label}</span>
//                 </NavLink>
//               ))}
//             </div>
//           </div>

//           {/* Footer */}
//           <div className="flex flex-col gap-1 px-1.5">
//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" /><line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" /><line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" /></svg>
//               <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">More</span>
//             </button>
//             <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
//               <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="9" height="9" rx="2" /><rect x="13" y="2" width="9" height="9" rx="2" /><rect x="2" y="13" width="9" height="9" rx="2" /><rect x="13" y="13" width="9" height="9" rx="2" /></svg>
//               <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">Also from Meta</span>
//             </button>
//           </div>
//         </aside>

//         {/* MAIN CONTENT */}
//         <main className="ml-[72px] flex-1 min-h-screen">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   )
// }




















import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { messageApi } from '@/entities/message'
import { notificationApi } from '@/entities/notification'
import { PATHS } from '@/shared/config/routes'

const getUsername = () => {
  try {
    const data = localStorage.getItem('user_data')
    return data ? JSON.parse(data)?.username : ''
  } catch {
    return ''
  }
}

const getCurrentUser = () => {
  try {
    const data = localStorage.getItem('user_data')
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

const getFileUrl = (url?: string) => {
  if (!url || url.trim() === '') return ''
  if (url.startsWith('http')) return url
  return `https://adetal-ff-production.up.railway.app${url}`
}

export const MainLayout = () => {
  const user = getCurrentUser()
  const username = user?.username || getUsername()
  const avatar = getFileUrl(user?.avatar)
  const [messageCount, setMessageCount] = useState(0)
  const [notificationCount, setNotificationCount] = useState(0)
  const [liveToast, setLiveToast] = useState('')
  const previousNotificationCount = useRef(0)

  useEffect(() => {
    let mounted = true

    const getCount = (data: any) =>
      Number(data?.count ?? data?.unreadCount ?? data?.data?.count ?? data?.data?.unreadCount ?? data ?? 0)

    const refreshLiveCounts = async () => {
      try {
        const [messageData, notificationData] = await Promise.all([
          messageApi.getUnreadCount().catch(() => 0),
          notificationApi.getUnreadCount().catch(() => 0),
        ])
        if (!mounted) return

        const nextMessageCount = getCount(messageData)
        const nextNotificationCount = getCount(notificationData)

        setMessageCount(nextMessageCount)
        setNotificationCount(nextNotificationCount)

        if (previousNotificationCount.current && nextNotificationCount > previousNotificationCount.current) {
          setLiveToast('New notification')
          window.setTimeout(() => setLiveToast(''), 2200)
          if (document.visibilityState !== 'visible' && 'Notification' in window && Notification.permission === 'granted') {
            new Notification('Instagram', { body: 'You have a new notification', icon: '/imgs/instagramlogo.png' })
          }
        }
        previousNotificationCount.current = nextNotificationCount
        document.title = nextNotificationCount > 0 ? `(${nextNotificationCount}) instagram` : 'instagram'
      } catch {
        if (!mounted) return
        setMessageCount(0)
        setNotificationCount(0)
      }
    }

    refreshLiveCounts()
    const timer = window.setInterval(refreshLiveCounts, 3500)
    const onShared = () => {
      setMessageCount(prev => prev + 1)
      setLiveToast('Message sent')
      window.setTimeout(() => setLiveToast(''), 1800)
    }
    const onFocus = () => refreshLiveCounts()

    window.addEventListener('instagram:shared-message', onShared)
    window.addEventListener('focus', onFocus)

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {})
    }

    return () => {
      mounted = false
      window.clearInterval(timer)
      window.removeEventListener('instagram:shared-message', onShared)
      window.removeEventListener('focus', onFocus)
      document.title = 'instagram'
    }
  }, [])

  const renderBadge = (count: number) => count > 0 ? (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ed4956] px-1 text-[11px] font-bold leading-none text-white">
      {count > 99 ? '99+' : count}
    </span>
  ) : null

  return (
    <div className="min-h-screen bg-[#0d0f12] font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
      {liveToast && (
        <div className="fixed left-1/2 top-4 z-[120] -translate-x-1/2 rounded-lg bg-[#262626] px-4 py-2 text-[13px] font-semibold text-white shadow-lg">
          {liveToast}
        </div>
      )}
      <div className="flex">
        {/* SIDEBAR */}
        <aside className="group fixed left-0 top-0 h-screen w-[72px] hover:w-[245px] transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col justify-between py-6 bg-[#0d0f12] z-[60] overflow-hidden max-md:top-auto max-md:bottom-0 max-md:h-[64px] max-md:w-full max-md:hover:w-full max-md:border-t max-md:border-[#262626] max-md:py-0">

          <div className="flex flex-col gap-6 max-md:h-full max-md:w-full max-md:justify-center">
            {/* Logo */}
            <div className="flex items-center justify-center h-[42px] px-3.5 fixed max-md:hidden">
              <NavLink to={PATHS.FEED} className="flex items-center justify-center w-[42px] h-[42px] rounded-lg hover:bg-[#1a1a1a] transition-all shrink-0">
                <img className='w-[42px] h-[42px]' src="/imgs/instagramlogo.png" alt="Logo" />
              </NavLink>
            </div>

            {/* Menu */}
            <div className="flex flex-col gap-2 px-1.5 mt-22 max-md:mt-0 max-md:h-full max-md:flex-row max-md:items-center max-md:justify-around max-md:gap-0 max-md:px-2">
              {[
                { to: PATHS.FEED, label: 'Home', end: true, icon: (<img className='w-[29px] h-[26px] font-sans font-medium' src="/imgs/image.png" alt="" />) },
                { to: PATHS.REELS, label: 'Reels', icon: (<img className='w-[23px] h-[22px] ml-[2px] font-sans font-medium' src="/imgs/video.png" alt="" />) },
                { to: PATHS.MESSAGES, label: 'Messages', badge: messageCount, icon: (<img className='w-[24.5px] h-[23.5px] ml-[2px] font-sans' src="/imgs/send.png" alt="" />) },
                { to: PATHS.EXPLORE, label: 'Search', icon: (<div className='ml-[3px] font-sans'><svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" strokeLinecap="round" /></svg></div>) },
                { to: PATHS.NOTIFICATIONS, label: 'Notifications', badge: notificationCount, icon: (<img className='w-[24px] h-[23px] ml-[2px] font-sans' src="/imgs/notification.png" alt="" />) },
                { to: PATHS.CREATE, label: 'Create', icon: (<img className='w-[29px] h-[29px] font-sans' src="/imgs/plus.png" alt="" />) },
                { to: `/profile/${username}`, label: 'Profile', icon: (<div className="w-6 h-6 rounded-full bg-[#333] overflow-hidden">{avatar ? <img src={avatar} alt="profile" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-[#555]" />}</div>) },
              ].map((item, i) => (
                <NavLink
                  key={i}
                  to={item.to}
                  end={'end' in item ? item.end : false}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-3 py-2.5 rounded-xl transition-all text-white hover:bg-[#1a1a1a] max-md:h-12 max-md:w-12 max-md:justify-center max-md:px-0 max-md:py-0 ${isActive ? 'font-bold' : 'font-normal'}`
                  }
                >
                  <div className="relative shrink-0">
                    {item.icon}
                    {'badge' in item ? renderBadge(item.badge || 0) : null}
                  </div>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px] max-md:hidden">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col gap-1 px-1.5 max-md:hidden">
            <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6" strokeLinecap="round" /><line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" /><line x1="3" y1="18" x2="21" y2="18" strokeLinecap="round" /></svg>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">More</span>
            </button>
            <button className="flex items-center gap-4 px-3 py-2.5 rounded-xl hover:bg-[#1a1a1a] transition-all text-white w-full">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="2" width="9" height="9" rx="2" /><rect x="13" y="2" width="9" height="9" rx="2" /><rect x="2" y="13" width="9" height="9" rx="2" /><rect x="13" y="13" width="9" height="9" rx="2" /></svg>
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 delay-150 whitespace-nowrap text-[16px]">Also from Meta</span>
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="ml-[72px] flex-1 min-h-screen max-md:ml-0 max-md:pb-[72px]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}















