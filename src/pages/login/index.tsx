// // pages/login — Instagram uslubidagi kirish sahifasi.
// // API hali yo'q: forma faqat lokal state bilan ishlaydi.














// import { useState } from 'react'
// import type { FormEvent } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { PATHS } from '@/shared/config/routes'
// import { session } from '@/shared/lib/session'

// export default function LoginPage() {
//   const navigate = useNavigate()
//   const [form, setForm] = useState({ username: '', password: '' })
//   const [loading, setLoading] = useState(false)

//   const onChange = (key: 'username' | 'password') => (e: { target: { value: string } }) =>
//     setForm((prev) => ({ ...prev, [key]: e.target.value }))

//   const onSubmit = (e: FormEvent) => {

//     e.preventDefault()

//     setLoading(true)

//     setTimeout(() => {

//       session.setToken('demo-token')

//       navigate(PATHS.FEED, { replace: true })

//     }, 500)

//   } 

//   const isValid = form.username.trim().length >= 1 && form.password.length >= 6

//   return (
//     <div className="flex min-h-screen w-full font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">

//       {/* ── CHAP PANEL — 50% (Haqiqiy to'q Instagram foni) ── */}
//       <div className="hidden lg:flex w-1/2 flex-col items-center justify-center gap-6 px-16 bg-[#0b0f14]">

//         <div className="w-full text-left">
//           {/* Instagram Mukammal SVG Logotipi — image_5a906a.jpg bilan 1ga 1 */}
//           <svg
//             width="72"
//             height="72"
//             viewBox="0 0 48 48"
//             fill="none"
//             className="mb-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
//           >
//             <defs>
//               <linearGradient id="ig-perfect" x1="4" y1="44" x2="44" y2="4" gradientUnits="userSpaceOnUse">
//                 <stop offset="0%" stopColor="#F58529" />
//                 <stop offset="25%" stopColor="#F7513B" />
//                 <stop offset="55%" stopColor="#DD2A7B" />
//                 <stop offset="80%" stopColor="#8134AF" />
//                 <stop offset="100%" stopColor="#515BD4" />
//               </linearGradient>
//             </defs>

//             {/* Tashqi kvadrat: rx="14" qilinib burchaklari silliqlandi */}
//             <rect
//               x="3.5"
//               y="3.5"
//               width="41"
//               height="41"
//               rx="14"
//               stroke="url(#ig-perfect)"
//               strokeWidth="4"
//               fill="none"
//             />

//             {/* O'rtadagi aylana */}
//             <circle
//               cx="24"
//               cy="24"
//               r="9"
//               stroke="url(#ig-perfect)"
//               strokeWidth="4"
//               fill="none"
//             />

//             {/* Tepchadagi nuqta */}
//             <circle
//               cx="35.5"
//               cy="12.5"
//               r="2.8"
//               fill="url(#ig-perfect)"
//             />
//           </svg>
//         </div>

//         <div className="text-center">
//           <p className="text-[33px] font-light text-white leading-tight">
//             See everyday moments from
//           </p>
//           <p className="text-[33px] mt-3 font-light text-white leading-tight">
//             your{' '}
//             <span className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent font-medium">
//               close friends.
//             </span>
//           </p>
//         </div>

//         {/* Phone cards */}
//         <div>
//           <img className='w-[410px] h-[330px]' src="./imgs/logo.png" alt="" />
//         </div>
//       </div>

//       {/* Vertikal chiziq */}
//       <div className="hidden lg:block w-0.5 bg-[#4f525c] self-stretch" />

//       {/* ── O'NG PANEL — 50% (Qoq markazda, mukammal simmetriya) ── */}
//       <div className="flex w-full lg:w-1/2 flex-col items-center justify-center px-6 lg:px-12 bg-[#1f1f1f]">

//         {/* Mobile: icon + tagline */}
//         <div className="flex lg:hidden flex-col items-center gap-5 mb-10">
//           <svg width="52" height="52" viewBox="0 0 48 48" fill="none">
//             <defs>
//               <linearGradient id="ig2" x1="0" y1="48" x2="48" y2="0" gradientUnits="userSpaceOnUse">
//                 <stop stopColor="#F58529" />
//                 <stop offset="0.35" stopColor="#DD2A7B" />
//                 <stop offset="0.7" stopColor="#8134AF" />
//                 <stop offset="1" stopColor="#515BD4" />
//               </linearGradient>
//             </defs>
//             <rect x="2" y="2" width="44" height="44" rx="13" stroke="url(#ig2)" strokeWidth="3.5" fill="none" />
//             <circle cx="24" cy="24" r="9.5" stroke="url(#ig2)" strokeWidth="3.5" fill="none" />
//             <circle cx="36.2" cy="11.8" r="2.5" fill="url(#ig2)" />
//           </svg>
//           <p className="text-xl font-light text-white text-center leading-snug">
//             your{' '}
//             <span className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent font-semibold">
//               close friends.
//             </span>
//           </p>
//         </div>

//         {/* Form container */}
//         <div className="w-full max-w-full flex flex-col">
//           <p className="mb-5 mt-[50px] text-[17.5px] font-semibold text-[#f1f1f1] text-left">
//             Log into Instagram
//           </p>

//           <form onSubmit={onSubmit} className="relative flex flex-col gap-3 mb-4 w-full">

//             {/* Username */}
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 id="username"
//                 value={form.username}
//                 onChange={onChange('username')}
//                 autoComplete="username"
//                 placeholder=" "
//                 className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[14px] font-normal tracking-wide text-white outline-none focus:border-white transition-all font-sans antialiased"
//               />
//               <label
//                 htmlFor="username"
//                 className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//         peer-focus:top-2 peer-focus:text-[13px] 
//         peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//         pointer-events-none select-none"
//               >
//                 Mobile number, username or email
//               </label>
//             </div>

//             {/* Password */}
//             <div className="relative w-full">
//               <input
//                 type="password"
//                 id="password"
//                 value={form.password}
//                 onChange={onChange('password')}
//                 autoComplete="current-password"
//                 placeholder=" "
//                 className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[14px] font-normal tracking-wide text-white outline-none focus:border-white transition-all font-sans antialiased"
//               />
//               <label
//                 htmlFor="password"
//                 className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased 
//         peer-focus:top-2 peer-focus:text-[13px] 
//         peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] 
//         pointer-events-none select-none"
//               >
//                 Password
//               </label>
//             </div>


//             <button
//               type="submit"
//               disabled={!isValid || loading}
//               className="w-full rounded-full py-2.5 mt-3 text-[15px] font-semibold cursor-pointer transition-all disabled:cursor-not-allowed bg-blue-600 disabled:bg-[#0095f6]/30 text-white disabled:text-white/40"            >
//               {loading ? 'Logging in...' : 'Log in'}
//             </button>

//           </form>

//           <p className="mb-8 text-center cursor-pointer text-[16px] mt-1.5 font-medium tracking-wide text-[#f1f1f1] hover:text-[#aaa] transition-colors font-sans antialiased">
//             Forgot password?
//           </p>

//           <button
//             type="button"
//             className="mb-3 mt-6 flex w-full items-center justify-center gap-2.5 rounded-full border border-gray-600 bg-transparent py-2.5 text-[15px] font-semibold text-[#f1f1f1] hover:bg-[#ffffff0d] hover:border-transparent transition-all cursor-pointer font-sans antialiased focus:outline-none"
//           >
//             <svg width="15" height="15" viewBox="0 0 24 24" fill="#1877f2">
//               <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
//             </svg>
//             <p className="tracking-wide">Log in with Facebook</p>
//           </button>

//           <Link
//             to={PATHS.REGISTER}
//             className="flex w-full items-center justify-center rounded-full border border-blue-500 py-2.5 text-[15px] font-medium tracking-wide text-[#0095f6] hover:bg-[#0095f608] transition-colors font-sans antialiased"
//           >
//             Create new account
//           </Link>

//           <div className="mt-10 flex items-center justify-center gap-1.5 opacity-90 select-none">
//             {/* Meta Cheksizlik (Infinity) Icon — 1ga 1 original SVG */}
//            <img className='w-[20px] h-[12px]' src="./imgs/meta.png" alt="" />

//             <span className="text-[15px] font-medium tracking-wide text-[#f1f1f1] antialiased">
//               Meta
//             </span>
//           </div>
//         </div>
//       </div>

//     </div>
//   )
// }













import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PATHS } from '@/shared/config/routes'
import { useLogin } from '@/features/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const { mutate: login, isPending, error } = useLogin()
  
  const [form, setForm] = useState({ username: '', password: '' })

  const onChange = (key: 'username' | 'password') => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    login({ identifier: form.username, password: form.password }, {
      onSuccess: () => navigate(PATHS.FEED, { replace: true }),
    })
  }

  const isValid = form.username.trim().length >= 1 && form.password.length >= 6

  return (
    <div className="flex min-h-screen w-full font-['Helvetica_Neue',Helvetica,Arial,sans-serif]">
      {/* ── CHAP PANEL ── */}
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center gap-6 px-16 bg-[#0b0f14]">
        <div className="w-full text-left">
          <svg width="72" height="72" viewBox="0 0 48 48" fill="none" className="mb-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
            <defs>
              <linearGradient id="ig-perfect" x1="4" y1="44" x2="44" y2="4" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F58529" /><stop offset="25%" stopColor="#F7513B" />
                <stop offset="55%" stopColor="#DD2A7B" /><stop offset="80%" stopColor="#8134AF" /><stop offset="100%" stopColor="#515BD4" />
              </linearGradient>
            </defs>
            <rect x="3.5" y="3.5" width="41" height="41" rx="14" stroke="url(#ig-perfect)" strokeWidth="4" fill="none" />
            <circle cx="24" cy="24" r="9" stroke="url(#ig-perfect)" strokeWidth="4" fill="none" />
            <circle cx="35.5" cy="12.5" r="2.8" fill="url(#ig-perfect)" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-[33px] font-light text-white leading-tight">See everyday moments from</p>
          <p className="text-[33px] mt-3 font-light text-white leading-tight">
            your <span className="bg-gradient-to-r from-[#f09433] via-[#dc2743] to-[#bc1888] bg-clip-text text-transparent font-medium">close friends.</span>
          </p>
        </div>
        <div>
          <img className='w-[410px] h-[330px]' src="./imgs/logo.png" alt="" />
        </div>
      </div>

      <div className="hidden lg:block w-0.5 bg-[#4f525c] self-stretch" />

      {/* ── O'NG PANEL ── */}
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center px-6 lg:px-12 bg-[#1f1f1f]">
        <div className="flex lg:hidden flex-col items-center gap-5 mb-10">
          <svg width="52" height="52" viewBox="0 0 48 48" fill="none">
             <rect x="2" y="2" width="44" height="44" rx="13" stroke="url(#ig2)" strokeWidth="3.5" fill="none" />
          </svg>
        </div>

        <div className="w-full max-w-full flex flex-col">
          <p className="mb-5 mt-[50px] text-[17.5px] font-semibold text-[#f1f1f1] text-left">Log into Instagram</p>

          <form onSubmit={onSubmit} className="relative flex flex-col gap-3 mb-4 w-full">
            <div className="relative w-full">
              <input type="text" id="username" value={form.username} onChange={onChange('username')} autoComplete="username" placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[14px] font-normal tracking-wide text-white outline-none focus:border-white transition-all font-sans antialiased" />
              <label htmlFor="username" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none select-none">
                Mobile number, username or email
              </label>
            </div>

            <div className="relative w-full">
              <input type="password" id="password" value={form.password} onChange={onChange('password')} autoComplete="current-password" placeholder=" " className="peer w-full rounded-[16px] border border-gray-500 px-4 pt-6 pb-2.5 text-[14px] font-normal tracking-wide text-white outline-none focus:border-white transition-all font-sans antialiased" />
              <label htmlFor="password" className="absolute left-4 top-4 text-[15px] font-medium tracking-wide text-[#9297a5] transition-all duration-150 ease-out font-sans antialiased peer-focus:top-2 peer-focus:text-[13px] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] pointer-events-none select-none">
                Password
              </label>
            </div>

            {error && <p className="text-red-500 text-xs text-center">{error.message}</p>}

            <button type="submit" disabled={!isValid || isPending} className="w-full rounded-full py-2.5 mt-3 text-[15px] font-semibold cursor-pointer transition-all disabled:cursor-not-allowed bg-blue-600 disabled:bg-[#0095f6]/30 text-white disabled:text-white/40">
              {isPending ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <p className="mb-8 text-center cursor-pointer text-[16px] mt-1.5 font-medium tracking-wide text-[#f1f1f1] hover:text-[#aaa] transition-colors font-sans antialiased">
            Forgot password?
          </p>

          <button type="button" className="mb-3 mt-6 flex w-full items-center justify-center gap-2.5 rounded-full border border-gray-600 bg-transparent py-2.5 text-[15px] font-semibold text-[#f1f1f1] hover:bg-[#ffffff0d] hover:border-transparent transition-all cursor-pointer font-sans antialiased focus:outline-none">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#1877f2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <p className="tracking-wide">Log in with Facebook</p>
          </button>

          <Link to={PATHS.REGISTER} className="flex w-full items-center justify-center rounded-full border border-blue-500 py-2.5 text-[15px] font-medium tracking-wide text-[#0095f6] hover:bg-[#0095f608] transition-colors font-sans antialiased">
            Create new account
          </Link>

          <div className="mt-10 flex items-center justify-center gap-1.5 opacity-90 select-none">
            <img className='w-[20px] h-[12px]' src="./imgs/meta.png" alt="" />
            <span className="text-[15px] font-medium tracking-wide text-[#f1f1f1] antialiased">Meta</span>
          </div>
        </div>
      </div>
    </div>
  )
}
























