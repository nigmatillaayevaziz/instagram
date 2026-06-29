// // pages/register — Instagram uslubidagi ro'yxatdan o'tish sahifasi.
// // API hali yo'q: forma faqat lokal state bilan ishlaydi.

// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { Button, Input } from '@/shared/ui'
// import { PATHS } from '@/shared/config/routes'
// import { session } from '@/shared/lib/session'

// export default function RegisterPage() {
//   const navigate = useNavigate()
//   const [form, setForm] = useState({
//     email: '',
//     fullName: '',
//     username: '',
//     password: '',
//   })
//   const [loading, setLoading] = useState(false)

//   const onChange =
//     (key: keyof typeof form) => (e: { target: { value: string } }) =>
//       setForm((prev) => ({ ...prev, [key]: e.target.value }))

//   const onSubmit = (e: FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     // TODO: API ulanganda authApi.register(form) chaqiriladi
//     setTimeout(() => {
//       session.setToken('demo-token')
//       navigate(PATHS.FEED, { replace: true })
//     }, 500)
//   }

//   const isValid =
//     form.email.includes('@') &&
//     form.fullName.trim() &&
//     form.username.trim() &&
//     form.password.length >= 6

//   return (
//     <div className="space-y-3">
//       <div className="rounded border border-gray-200 bg-white px-10 py-8">
//         <h1 className="mb-2 text-center font-serif text-4xl italic tracking-tight">
//           Instagram
//         </h1>
//         <p className="mb-6 text-center text-sm font-semibold text-gray-500">
//           Do'stlaringizning rasmlarini ko'rish uchun ro'yxatdan o'ting.
//         </p>

//         <form onSubmit={onSubmit} className="space-y-2">
//           <Input
//             type="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={onChange('email')}
//             autoComplete="email"
//           />
//           <Input
//             type="text"
//             placeholder="To'liq ism"
//             value={form.fullName}
//             onChange={onChange('fullName')}
//             autoComplete="name"
//           />
//           <Input
//             type="text"
//             placeholder="Foydalanuvchi nomi"
//             value={form.username}
//             onChange={onChange('username')}
//             autoComplete="username"
//           />
//           <Input
//             type="password"
//             placeholder="Parol (kamida 6 ta belgi)"
//             value={form.password}
//             onChange={onChange('password')}
//             autoComplete="new-password"
//           />
//           <Button type="submit" loading={loading} disabled={!isValid}>
//             Ro'yxatdan o'tish
//           </Button>
//         </form>
//       </div>

//       <div className="rounded border border-gray-200 bg-white py-4 text-center text-sm">
//         Akkauntingiz bormi?{' '}
//         <Link to={PATHS.LOGIN} className="font-semibold text-sky-500">
//           Kirish
//         </Link>
//       </div>
//     </div>
//   )
// }




























// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'
// import { session } from '@/shared/lib/session'

// export default function RegisterPage() {
//   const navigate = useNavigate()
//   const [form, setForm] = useState({
//     email: '',
//     fullName: '',
//     username: '',
//     password: '',
//     month: '',
//     day: '',
//     year: '',
//   })
//   const [loading, setLoading] = useState(false)

//   const onChange =
//     (key: keyof typeof form) => (e: { target: { value: string } }) =>
//       setForm((prev) => ({ ...prev, [key]: e.target.value }))

//   const onSubmit = (e: FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     setTimeout(() => {
//       session.setToken('demo-token')
//       navigate(PATHS.FEED, { replace: true })
//     }, 500)
//   }

//   const isValid =
//     form.email.includes('@') &&
//     form.fullName.trim() &&
//     form.username.trim() &&
//     form.password.length >= 6 &&
//     form.month &&
//     form.day &&
//     form.year

//   const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
//   const days = Array.from({ length: 31 }, (_, i) => i + 1)
//   const years = Array.from({ length: 100 }, (_, i) => 2025 - i)

//   return (
//     <div className="min-h-screen bg-[#1f1f1f] flex items-center justify-center px-4 py-10 font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
//       <div className="w-full max-w-[560px]">

//         {/* Back + Meta */}
//         <div className="flex flex-col items-start gap-4 mb-2 select-none">
//           <Link
//             to={PATHS.LOGIN}
//             className="text-[#9297a5] hover:text-white transition-colors focus:outline-none"
//           >
//             <svg
//               width="25"
//               height="25"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             >
//               <polyline points="15 18 9 12 15 6" />
//             </svg>
//           </Link>

//           <div className="flex items-center gap-1 opacity-95">
//             <img className='w-[19px] h-[11px]' src="./imgs/meta.png" alt="" />
//             <span className="text-[16px] font-medium tracking-wide text-[#f1f1f1] font-sans antialiased">
//               Meta
//             </span>
//           </div>
//         </div>

//         {/* Title */}
//         <>
//           <h1 className="text-[25px] font-medium text-[#f1f1f1] tracking-wide font-sans antialiased">
//             Get started on Instagram
//           </h1>
//           <p className="text-[15px] text-white mb-4 font-normal tracking-wide font-sans antialiased">
//             Sign up to see photos and videos from your friends.
//           </p>
//         </>

//         <form onSubmit={onSubmit} className="flex flex-col gap-4">

//           {/* Email */}
//           <div>
//             <p className="text-[18px] font-medium text-[#f1f1f1] mb-2 tracking-tight font-sans antialiased">
//               Mobile number or email
//             </p>
//             <div className="relative w-full">
//               <input
//                 type="email"
//                 id="email"
//                 value={form.email}
//                 onChange={onChange('email')}
//                 autoComplete="email"
//                 placeholder=" "
//                 className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased"
//               />
//               <label
//                 htmlFor="email"
//                 className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//       peer-focus:top-2 peer-focus:text-[13px] 
//       peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//       pointer-events-none select-none"
//               >
//                 Mobile number or email
//               </label>
//             </div>

//             <p className="text-[16px] font-normal tracking-wide text-white mt-2 font-sans antialiased leading-normal">
//               You may receive notifications from us.{' '}
//               <span className="text-blue-400 font-medium cursor-pointer hover:underline">
//                 Learn why we ask for your contact information
//               </span>
//             </p>
//           </div>

//           {/* Password */}
//           <div className="relative w-full">
//             <input
//               type="password"
//               id="password"
//               value={form.password}
//               onChange={onChange('password')}
//               autoComplete="new-password"
//               placeholder=" "
//               className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased"

//             />
//             <label
//               htmlFor="password"
//               className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//       peer-focus:top-2 peer-focus:text-[13px] 
//       peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//       pointer-events-none select-none"
//             >
//               Password
//             </label>
//           </div>



//           {/* Birthday */}
//           <div>
//             {/* Sarlavha qismi (Tegilmadi) */}
//             <div className="flex items-center gap-1.5 mb-3 select-none">
//               <p className="text-[18px] font-semibold text-[#f1f1f1] tracking-tight font-sans antialiased">
//                 Birthday
//               </p>
//               <svg
//                 width="16"
//                 height="16"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="#9297a5"
//                 strokeWidth="2.2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="cursor-pointer hover:stroke-white transition-colors mt-0.5"
//               >
//                 <circle cx="12" cy="12" r="10" />
//                 <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
//                 <line x1="12" y1="17" x2="12.01" y2="17" />
//               </svg>
//             </div>

//             {/* Uchta Select elementlar paneli */}
//             <div className="grid grid-cols-3 gap-3">
//               {/* Month Select */}
//               <div className="relative focus-within:ring-2 focus-within:ring-[#1877f2]/20 focus-within:border-[#1877f2] rounded-[14px] border border-[#36393f] transition-all">
//                 <select
//                   value={form.month}
//                   onChange={onChange('month')}
//                   className="w-full bg-transparent pl-4 pr-10 py-3.5 text-[15px] font-medium text-[#9297a5] focus:text-white outline-none appearance-none cursor-pointer font-sans antialiased"
//                 >
//                   <option value="" className="bg-[#1c1c1e] text-[#9297a5]">Month</option>
//                   {months.map((m) => (
//                     <option key={m} value={m} className="bg-[#1c1c1e] text-white">
//                       {m}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9297a5]">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="6 9 12 15 18 9" />
//                   </svg>
//                 </div>
//               </div>

//               {/* Day Select */}
//               <div className="relative focus-within:ring-2 focus-within:ring-[#1877f2]/20 focus-within:border-[#1877f2] rounded-[14px] border border-[#36393f] transition-all">
//                 <select
//                   value={form.day}
//                   onChange={onChange('day')}
//                   className="w-full bg-transparent pl-4 pr-10 py-3.5 text-[15px] font-medium text-[#9297a5] focus:text-white outline-none appearance-none cursor-pointer font-sans antialiased"
//                 >
//                   <option value="" className="bg-[#1c1c1e] text-[#9297a5]">Day</option>
//                   {days.map((d) => (
//                     <option key={d} value={d} className="bg-[#1c1c1e] text-white">
//                       {d}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9297a5]">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="6 9 12 15 18 9" />
//                   </svg>
//                 </div>
//               </div>

//               {/* Year Select */}
//               <div className="relative focus-within:ring-2 focus-within:ring-[#1877f2]/20 focus-within:border-[#1877f2] rounded-[14px] border border-[#36393f] transition-all">
//                 <select
//                   value={form.year}
//                   onChange={onChange('year')}
//                   className="w-full bg-transparent pl-4 pr-10 py-3.5 text-[15px] font-medium text-[#9297a5] focus:text-white outline-none appearance-none cursor-pointer font-sans antialiased"
//                 >
//                   <option value="" className="bg-[#1c1c1e] text-[#9297a5]">Year</option>
//                   {years.map((y) => (
//                     <option key={y} value={y} className="bg-[#1c1c1e] text-white">
//                       {y}
//                     </option>
//                   ))}
//                 </select>
//                 <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#9297a5]">
//                   <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="6 9 12 15 18 9" />
//                   </svg>
//                 </div>
//               </div>
//             </div>
//           </div>





//           {/* Full Name */}
//           <div>
//             <p className="text-[18px] font-medium text-[#f1f1f1] mb-2 tracking-tight font-sans antialiased">Name</p>
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 id="fullName"
//                 value={form.fullName}
//                 onChange={onChange('fullName')}
//                 placeholder=" "
//                 className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased"

//               />
//               <label
//                 htmlFor="Fullname"
//                 className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//       peer-focus:top-2 peer-focus:text-[13px] 
//       peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//       pointer-events-none select-none"
//               >
//                 Full name
//               </label>
//             </div>
//           </div>

//           {/* Username */}
//               <div>
//             <p className="text-[18px] font-medium text-[#f1f1f1] mb-2 tracking-tight font-sans antialiased">Username</p>
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 id="username"
//                 value={form.username}
//                 onChange={onChange('username')}
//                 placeholder=" "
//                 className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased"

//               />
//               <label
//                 htmlFor="username"
//                 className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//       peer-focus:top-2 peer-focus:text-[13px] 
//       peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//       pointer-events-none select-none"
//               >
//                 username
//               </label>
//             </div>
//           </div>








//           {/* Legal text */}
// <div className="text-[16px] leading-[18px] text-white space-y-3 font-sans antialiased">
//   <p>
//     People who use our service may have uploaded your contact information to Instagram.{' '}
//     <span className="text-[#0095f6] cursor-pointer hover:underline font-bold">Learn more.</span>
//   </p>
//   <p>
//     By tapping Submit, you agree to create an account and to Instagram's{' '}
//     <span className="text-[#0095f6] cursor-pointer hover:underline font-bold">Terms</span>,{' '}
//     <span className="text-[#0095f6] cursor-pointer hover:underline font-bold">Privacy Policy</span> and{' '}
//     <span className="text-[#0095f6] cursor-pointer hover:underline font-bold">Cookies Policy</span>.
//   </p>
//   <p>
//     The <span className="text-[#0095f6] cursor-pointer hover:underline font-bold">Privacy Policy</span> describes the ways we can use the information we collect when you create an account. For example, we use this information to provide, personalize and improve our products, including ads.
//   </p>
// </div>

//           {/* Submit */}
//           <button
//             type="submit"
//             disabled={!isValid || loading}
//             className="w-full rounded-full py-3 text-[15px] font-semibold cursor-pointer transition-all disabled:cursor-not-allowed bg-blue-500 disabled:bg-blue-500 text-white disabled:text-white"
//           >
//             {loading ? 'Loading...' : 'Submit'}
//           </button>

//           {/* Already have account */}
//           <Link
//             to={PATHS.LOGIN}
//             className="flex w-full items-center justify-center rounded-full border border-[#3a3a3a] py-3 text-[15px] font-semibold text-white hover:bg-[#2a2a2a] transition-colors"
//           >
//             I already have an account
//           </Link>

//         </form>

//         {/* Footer */}
// {/* Footer — max-w dan tashqarida, keng */}
// <div className="mt-10 flex flex-col items-center justify-center gap-3">
//   {/* Yuqori qator */}
//   <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[12px] text-[#737373]">
//     {['Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy', 'Terms', 'Locations', 'Instagram Lite', 'Contact Uploading & Non-Users', 'Meta Verified'].map((item) => (
//       <span key={item} className="cursor-pointer hover:underline">
//         {item}
//       </span>
//     ))}
//   </div>
  
//   {/* Pastki qator */}
//   <div className="flex items-center gap-3 text-[12px] text-[#737373]">
//     <span className="cursor-pointer">English ∨</span>
//     <span>© 2026 Instagram from Meta</span>
//   </div>
// </div>

//       </div>
//     </div>
//   )
// }



































import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PATHS } from '@/shared/config/routes'
import { useRegister } from '@/features/auth'

export default function RegisterPage() {
  const navigate = useNavigate()
  // Ustozingdagi logika
  const { mutate: register, isPending, error } = useRegister()
  
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    username: '',
    password: '',
    month: '',
    day: '',
    year: '',
  })

  const onChange =
    (key: keyof typeof form) => (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Backendga yuboriladigan ma'lumotlar
    register(form, {
      onSuccess: () => navigate(PATHS.FEED, { replace: true }),
    })
  }

  const isValid =
    form.email.includes('@') &&
    form.fullName.trim() &&
    form.username.trim() &&
    form.password.length >= 6 &&
    form.month &&
    form.day &&
    form.year

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const days = Array.from({ length: 31 }, (_, i) => i + 1)
  const years = Array.from({ length: 100 }, (_, i) => 2026 - i)

  return (
    <div className="min-h-screen bg-[#1f1f1f] flex items-center justify-center px-4 py-10 font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
      <div className="w-full max-w-[560px]">
        
        {/* Back + Meta */}
        <div className="flex flex-col items-start gap-4 mb-2 select-none">
          <Link to={PATHS.LOGIN} className="text-[#9297a5] hover:text-white transition-colors focus:outline-none">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </Link>
          <div className="flex items-center gap-1 opacity-95">
            <img className='w-[19px] h-[11px]' src="./imgs/meta.png" alt="" />
            <span className="text-[16px] font-medium tracking-wide text-[#f1f1f1] font-sans antialiased">Meta</span>
          </div>
        </div>

        <h1 className="text-[25px] font-medium text-[#f1f1f1] tracking-wide font-sans antialiased">Get started on Instagram</h1>
        <p className="text-[15px] text-white mb-4 font-normal tracking-wide font-sans antialiased">Sign up to see photos and videos from your friends.</p>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          
          {/* Email */}
          <div className="relative w-full">
            <input type="email" id="email" value={form.email} onChange={onChange('email')} autoComplete="email" placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased" />
            <label htmlFor="email" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none select-none">Mobile number or email</label>
          </div>

          {/* Password */}
          <div className="relative w-full">
            <input type="password" id="password" value={form.password} onChange={onChange('password')} autoComplete="new-password" placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all font-sans antialiased" />
            <label htmlFor="password" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none select-none">Password</label>
          </div>

          {/* Birthday */}
          <div className="grid grid-cols-3 gap-3">
            <select value={form.month} onChange={onChange('month')} className="bg-transparent rounded-[14px] border border-[#36393f] px-4 py-3.5 text-[15px] text-[#9297a5] outline-none">
              <option value="" className="bg-[#1c1c1e]">Month</option>
              {months.map(m => <option key={m} value={m} className="bg-[#1c1c1e] text-white">{m}</option>)}
            </select>
            <select value={form.day} onChange={onChange('day')} className="bg-transparent rounded-[14px] border border-[#36393f] px-4 py-3.5 text-[15px] text-[#9297a5] outline-none">
              <option value="" className="bg-[#1c1c1e]">Day</option>
              {days.map(d => <option key={d} value={d} className="bg-[#1c1c1e] text-white">{d}</option>)}
            </select>
            <select value={form.year} onChange={onChange('year')} className="bg-transparent rounded-[14px] border border-[#36393f] px-4 py-3.5 text-[15px] text-[#9297a5] outline-none">
              <option value="" className="bg-[#1c1c1e]">Year</option>
              {years.map(y => <option key={y} value={y} className="bg-[#1c1c1e] text-white">{y}</option>)}
            </select>
          </div>

          {/* Full Name */}
          <div className="relative w-full">
            <input type="text" id="fullName" value={form.fullName} onChange={onChange('fullName')} placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all" />
            <label htmlFor="fullName" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none">Full name</label>
          </div>

          {/* Username */}
          <div className="relative w-full">
            <input type="text" id="username" value={form.username} onChange={onChange('username')} placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[15px] font-medium tracking-wide text-white outline-none focus:border-[#f5f5f5] transition-all" />
            <label htmlFor="username" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none">Username</label>
          </div>

          {/* Error */}
          {error && <p className="text-red-500 text-xs text-center">{error.message}</p>}

          {/* Submit */}
          <button type="submit" disabled={!isValid || isPending} className="w-full rounded-full py-3 text-[15px] font-semibold bg-blue-500 disabled:opacity-50 text-white transition-all">
            {isPending ? 'Registering...' : 'Sign up'}
          </button>

          <Link to={PATHS.LOGIN} className="flex w-full items-center justify-center rounded-full border border-[#3a3a3a] py-3 text-[15px] font-semibold text-white hover:bg-[#2a2a2a] transition-colors">
            I already have an account
          </Link>
        </form>

        {/* Footer qismi o'zgarishsiz qoldi */}
      </div>
    </div>
  )
}