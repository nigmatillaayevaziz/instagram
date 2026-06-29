// // pages/settings — akkaunt sozlamalari (placeholder)

// import { useNavigate } from 'react-router-dom'
// import { Button } from '@/shared/ui'
// import { session } from '@/shared/lib/session'
// import { PATHS } from '@/shared/config/routes'

// export default function SettingsPage() {
//   const navigate = useNavigate()

//   const logout = () => {
//     session.removeToken()
//     navigate(PATHS.LOGIN, { replace: true })
//   }

//   return (
//     <div className="mx-auto max-w-[470px] py-6">
//       <h2 className="mb-4 text-lg font-semibold">Sozlamalar</h2>
//       <div className="rounded-lg border border-gray-200 bg-white p-6">
//         <p className="mb-4 text-sm text-gray-500">
//           Profil sozlamalari API ulangach shu yerda ko'rinadi.
//         </p>
//         <Button onClick={logout} className="bg-red-500 hover:bg-red-600">
//           Chiqish
//         </Button>
//       </div>
//     </div>
//   )
// }









// import { useNavigate } from 'react-router-dom'
// import { session } from '@/shared/lib/session'
// import { PATHS } from '@/shared/config/routes'

// export default function SettingsPage() {
//   const navigate = useNavigate()

//   const logout = () => {
//     session.clear()
//     navigate(PATHS.LOGIN, { replace: true })
//   }

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white">
//       <div className="mx-auto max-w-[600px] px-4 py-10">
//         <h2 className="text-[20px] font-semibold mb-8">Settings</h2>

//         <div className="flex flex-col gap-1">
//           {/* Log out */}
//           <button
//             onClick={logout}
//             className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl hover:bg-[#1a1a1a] transition text-left text-[15px] text-red-400 font-medium"
//           >
//             Log out
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }








import { useNavigate } from 'react-router-dom'
import { session } from '@/shared/lib/session' // ✅ Sening session kutubxonang
import { PATHS } from '@/shared/config/routes' // ✅ Sening router config'ing

export default function SettingsPage() {
  const navigate = useNavigate() //

  const logout = () => {
    // 1. LocalStorage va barcha token/user ma'lumotlarini tozalaymiz
    session.clear() 
    
    // 2. Foydalanuvchini Login sahifasiga yo'naltiramiz
    // 'replace: true' qilamizki, brauzerda "orqaga" qaytsa yana settingsga kirib ketmasin
    navigate(PATHS.LOGIN, { replace: true }) //
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white"> {/* */}
      <div className="mx-auto max-w-[600px] px-4 py-10"> {/* */}
        <h2 className="text-[20px] font-semibold mb-8">Settings</h2> {/* */}

        <div className="flex flex-col gap-1"> {/* */}
          {/* Log out */}
          <button
            onClick={logout} //
            className="flex items-center gap-4 w-full px-4 py-3.5 rounded-xl hover:bg-[#1a1a1a] transition text-left text-[15px] text-red-400 font-medium" //
          >
            Log out
          </button>
        </div>
      </div>
    </div>
  )
}
