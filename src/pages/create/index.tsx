// import { useState, useRef } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { api } from '@/shared/api/instance'

// export default function CreatePage() {
//   const navigate = useNavigate()
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [step, setStep] = useState<'select' | 'edit'>('select')
//   const [file, setFile] = useState<File | null>(null)
//   const [preview, setPreview] = useState('')
//   const [caption, setCaption] = useState('')
//   const [location, setLocation] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const f = e.target.files?.[0]
//     if (!f) return
//     setFile(f)
//     setPreview(URL.createObjectURL(f))
//     setStep('edit')
//   }

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault()
//     const f = e.dataTransfer.files?.[0]
//     if (!f) return
//     setFile(f)
//     setPreview(URL.createObjectURL(f))
//     setStep('edit')
//   }

//   const handleSubmit = async () => {
//     if (!file) return
//     setLoading(true)
//     setError('')
//     try {
//       const formData = new FormData()
//       formData.append('media', file)
//       formData.append('caption', caption)
//       formData.append('location', location)
//       await api.post('/posts', formData)
//       const user = JSON.parse(localStorage.getItem('user_data') || '{}')
//       navigate(`/profile/${user?.username}`)
//     } catch (err) {
//       setError('Post yuklashda xatolik yuz berdi.')
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const currentUsername = JSON.parse(localStorage.getItem('user_data') || '{}')?.username || ''

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white flex flex-col">

//       {/* Header */}
//       <div className="flex items-center justify-between px-6 py-4 border-b border-[#262626]">
//         <button
//           onClick={() => step === 'edit' ? setStep('select') : navigate(-1)}
//           className="text-white hover:opacity-70 text-[14px]"
//         >
//           {step === 'edit' ? '← Back' : '✕'}
//         </button>
//         <p className="text-[16px] font-semibold">Create new post</p>
//         {step === 'edit' ? (
//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50"
//           >
//             {loading ? 'Sharing...' : 'Share'}
//           </button>
//         ) : (
//           <div className="w-12" />
//         )}
//       </div>

//       {/* Body */}
//       {step === 'select' ? (
//         <div
//           className="flex flex-1 flex-col items-center justify-center gap-5 cursor-pointer"
//           onDrop={handleDrop}
//           onDragOver={e => e.preventDefault()}
//           onClick={() => fileInputRef.current?.click()}
//         >
//           <div className="flex flex-col items-center gap-4">
//             <div className="w-24 h-24 rounded-full bg-[#1a1a1a] flex items-center justify-center">
//               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="1.5">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <circle cx="8.5" cy="8.5" r="1.5" fill="#a8a8a8" stroke="none" />
//                 <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </div>
//             <p className="text-[20px] font-light text-white">Drag photos and videos here</p>
//             <button className="bg-[#0095f6] hover:bg-[#1877f2] text-white text-[14px] font-semibold px-5 py-2 rounded-xl transition">
//               Select from computer
//             </button>
//           </div>
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept="image/*,video/*"
//             className="hidden"
//             onChange={handleFileSelect}
//           />
//         </div>
//       ) : (
//         <div className="flex flex-1 flex-col lg:flex-row">
//           {/* Preview */}
//           <div className="flex-1 flex items-center justify-center bg-black max-h-[600px]">
//             {preview && (
//               file?.type.startsWith('video') ? (
//                 <video src={preview} controls className="max-h-[600px] max-w-full object-contain" />
//               ) : (
//                 <img src={preview} alt="preview" className="max-h-[600px] max-w-full object-contain" />
//               )
//             )}
//           </div>

//           {/* Caption & Location */}
//           <div className="w-full lg:w-[340px] flex flex-col border-l border-[#262626]">
//             <div className="flex items-center gap-3 px-4 py-3 border-b border-[#262626]">
//               <div className="w-8 h-8 rounded-full bg-[#363636]" />
//               <p className="text-[14px] font-semibold text-white">{currentUsername}</p>
//             </div>

//             <textarea
//               placeholder="Write a caption..."
//               value={caption}
//               onChange={e => setCaption(e.target.value)}
//               maxLength={2200}
//               rows={6}
//               className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none resize-none border-b border-[#262626]"
//             />
//             <p className="text-right text-[11px] text-[#a8a8a8] px-4 pb-2">{caption.length}/2,200</p>

//             <div className="border-b border-[#262626]">
//               <input
//                 type="text"
//                 placeholder="Add location"
//                 value={location}
//                 onChange={e => setLocation(e.target.value)}
//                 className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none"
//               />
//             </div>

//             {error && (
//               <p className="text-red-400 text-[13px] px-4 py-2">{error}</p>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }



















// import { useState, useRef } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { api } from '@/shared/api/instance'

// export default function CreatePage() {
//   const navigate = useNavigate()
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const [step, setStep] = useState<'select' | 'edit'>('select')
//   const [file, setFile] = useState<File | null>(null)
//   const [preview, setPreview] = useState('')
//   const [caption, setCaption] = useState('')
//   const [location, setLocation] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')

//   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const f = e.target.files?.[0]
//     if (!f) return
//     setFile(f)
//     setPreview(URL.createObjectURL(f))
//     setStep('edit')
//   }

//   const handleDrop = (e: React.DragEvent) => {
//     e.preventDefault()
//     const f = e.dataTransfer.files?.[0]
//     if (!f) return
//     setFile(f)
//     setPreview(URL.createObjectURL(f))
//     setStep('edit')
//   }

//   const handleSubmit = async () => {
//     if (!file) return
//     setLoading(true)
//     setError('')
//     try {
//       const formData = new FormData()
//       formData.append('media', file)
//       formData.append('caption', caption)
//       if (location) formData.append('location', location)
      
//       await api.post('/api/posts', formData)
//       const user = JSON.parse(localStorage.getItem('user_data') || '{}')
//       navigate(`/profile/${user?.username}`)
//     } catch (err) {
//       setError('Post yuklashda xatolik yuz berdi.')
//       console.error(err)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const currentUsername = JSON.parse(localStorage.getItem('user_data') || '{}')?.username || ''

//   return (
//     <div className="min-h-screen bg-[#0d0f12] text-white flex flex-col">

//       {/* Header */}
//       <div className="flex items-center justify-between px-6 py-4 border-b border-[#262626]">
//         <button
//           onClick={() => step === 'edit' ? setStep('select') : navigate(-1)}
//           className="text-white hover:opacity-70 text-[14px] transition"
//         >
//           {step === 'edit' ? '← Back' : '✕'}
//         </button>
//         <p className="text-[16px] font-semibold">Create new post</p>
//         {step === 'edit' ? (
//           <button
//             onClick={handleSubmit}
//             disabled={loading}
//             className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition"
//           >
//             {loading ? 'Sharing...' : 'Share'}
//           </button>
//         ) : (
//           <div className="w-12" />
//         )}
//       </div>

//       {/* Body */}
//       {step === 'select' ? (
//         <div
//           className="flex flex-1 flex-col items-center justify-center gap-5 cursor-pointer hover:opacity-80 transition"
//           onDrop={handleDrop}
//           onDragOver={e => e.preventDefault()}
//           onClick={() => fileInputRef.current?.click()}
//         >
//           <div className="flex flex-col items-center gap-4">
//             <div className="w-24 h-24 rounded-full bg-[#1a1a1a] flex items-center justify-center">
//               <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="1.5">
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <circle cx="8.5" cy="8.5" r="1.5" fill="#a8a8a8" stroke="none" />
//                 <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </div>
//             <p className="text-[20px] font-light text-white">Drag photos and videos here</p>
//             <button className="bg-[#0095f6] hover:bg-[#1877f2] text-white text-[14px] font-semibold px-5 py-2 rounded-xl transition">
//               Select from computer
//             </button>
//           </div>
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept="image/*,video/*"
//             className="hidden"
//             onChange={handleFileSelect}
//           />
//         </div>
//       ) : (
//         <div className="flex flex-1 flex-col lg:flex-row">
//           {/* Preview */}
//           <div className="flex-1 flex items-center justify-center bg-black max-h-[600px]">
//             {preview && (
//               file?.type.startsWith('video') ? (
//                 <video src={preview} controls className="max-h-[600px] max-w-full object-contain" />
//               ) : (
//                 <img src={preview} alt="preview" className="max-h-[600px] max-w-full object-contain" />
//               )
//             )}
//           </div>

//           {/* Caption & Location */}
//           <div className="w-full lg:w-[340px] flex flex-col border-l border-[#262626]">
//             <div className="flex items-center gap-3 px-4 py-3 border-b border-[#262626]">
//               <div className="w-8 h-8 rounded-full bg-[#363636]" />
//               <p className="text-[14px] font-semibold text-white">{currentUsername}</p>
//             </div>

//             <textarea
//               placeholder="Write a caption..."
//               value={caption}
//               onChange={e => setCaption(e.target.value)}
//               maxLength={2200}
//               rows={6}
//               className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none resize-none border-b border-[#262626] focus:bg-[#0a0a0a] transition"
//             />
//             <p className="text-right text-[11px] text-[#a8a8a8] px-4 pb-2">{caption.length}/2,200</p>

//             <div className="border-b border-[#262626]">
//               <input
//                 type="text"
//                 placeholder="Add location"
//                 value={location}
//                 onChange={e => setLocation(e.target.value)}
//                 className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none focus:bg-[#0a0a0a] transition"
//               />
//             </div>

//             {error && (
//               <p className="text-red-400 text-[13px] px-4 py-2">{error}</p>
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }











import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { postApi } from '@/entities/post'

export default function CreatePage() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState<'select' | 'edit'>('select')
  const [file, setFile] = useState<File | null>(null)
  const [files, setFiles] = useState<File[]>([])
  const [preview, setPreview] = useState('')
  const [previews, setPreviews] = useState<string[]>([])
  const [previewIndex, setPreviewIndex] = useState(0)
  const [fitMode, setFitMode] = useState<'contain' | 'cover'>('contain')
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || [])
    if (selected.length === 0) return
    setFiles(selected)
    setFile(selected[0])
    setPreviews(selected.map(item => URL.createObjectURL(item)))
    setPreview(URL.createObjectURL(selected[0]))
    setPreviewIndex(0)
    setStep('edit')
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const dropped = Array.from(e.dataTransfer.files || [])
    if (dropped.length === 0) return
    setFiles(dropped)
    setFile(dropped[0])
    setPreviews(dropped.map(item => URL.createObjectURL(item)))
    setPreview(URL.createObjectURL(dropped[0]))
    setPreviewIndex(0)
    setStep('edit')
  }

  const handleSubmit = async () => {
    if (!file) return
    setLoading(true)
    setError('')
    try {
      await postApi.create({
        media: files[0] || file,
        caption: caption,
        location: location || undefined,
      })
      const user = JSON.parse(localStorage.getItem('user_data') || '{}')
      navigate(`/profile/${user?.username}`)
    } catch (err) {
      setError('Post yuklashda xatolik yuz berdi.')
      console.error('Post create error:', err)
    } finally {
      setLoading(false)
    }
  }

  const currentUsername = JSON.parse(localStorage.getItem('user_data') || '{}')?.username || ''
  const activePreview = previews[previewIndex] || preview
  const activeFile = files[previewIndex] || file
  const insertHashtag = (tag: string) => {
    setCaption(prev => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}${tag} `)
  }

  return (
    <div className="min-h-screen bg-[#0d0f12] text-white flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#262626]">
        <button
          onClick={() => step === 'edit' ? setStep('select') : navigate(-1)}
          className="text-white hover:opacity-70 text-[14px] transition"
        >
          {step === 'edit' ? '← Back' : '✕'}
        </button>
        <p className="text-[16px] font-semibold">Create new post</p>
        {step === 'edit' ? (
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="text-[#0095f6] font-semibold text-[14px] hover:text-white disabled:opacity-50 transition"
          >
            {loading ? 'Sharing...' : 'Share'}
          </button>
        ) : (
          <div className="w-12" />
        )}
      </div>

      {/* Body */}
      {step === 'select' ? (
        <div
          className="flex flex-1 flex-col items-center justify-center gap-5 cursor-pointer hover:opacity-80 transition"
          onDrop={handleDrop}
          onDragOver={e => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-24 h-24 rounded-full bg-[#1a1a1a] flex items-center justify-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a8a8a8" strokeWidth="1.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" fill="#a8a8a8" stroke="none" />
                <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-[20px] font-light text-white">Drag photos and videos here</p>
            <button className="bg-[#0095f6] hover:bg-[#1877f2] text-white text-[14px] font-semibold px-5 py-2 rounded-xl transition">
              Select from computer
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={handleFileSelect}
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col lg:flex-row">
          {/* Preview */}
          <div className="flex-1 flex items-center justify-center bg-black max-h-[600px]">
            {activePreview && (
              <div className="relative flex h-full w-full items-center justify-center">
              {activeFile?.type.startsWith('video') ? (
                <video src={activePreview} controls className={`max-h-[600px] max-w-full ${fitMode === 'cover' ? 'object-cover' : 'object-contain'}`} />
              ) : (
                <img src={activePreview} alt="preview" className={`max-h-[600px] max-w-full ${fitMode === 'cover' ? 'object-cover' : 'object-contain'}`} />
              )
              }
              {previews.length > 1 && (
                <>
                  <button onClick={() => setPreviewIndex(prev => Math.max(0, prev - 1))} disabled={previewIndex === 0} className="absolute left-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-[22px] disabled:opacity-30">‹</button>
                  <button onClick={() => setPreviewIndex(prev => Math.min(previews.length - 1, prev + 1))} disabled={previewIndex >= previews.length - 1} className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-[22px] disabled:opacity-30">›</button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {previews.map((_, index) => <span key={index} className={`h-1.5 w-1.5 rounded-full ${index === previewIndex ? 'bg-white' : 'bg-white/40'}`} />)}
                  </div>
                </>
              )}
              </div>
            )}
          </div>

          {/* Caption & Location */}
          <div className="w-full lg:w-[340px] flex flex-col border-l border-[#262626]">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[#262626]">
              <div className="w-8 h-8 rounded-full bg-[#363636]" />
              <p className="text-[14px] font-semibold text-white">{currentUsername}</p>
            </div>

            <textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={e => setCaption(e.target.value)}
              maxLength={2200}
              rows={6}
              className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none resize-none border-b border-[#262626] focus:bg-[#0a0a0a] transition"
            />
            <div className="flex flex-wrap gap-2 border-b border-[#262626] px-4 py-3">
              <button onClick={() => setFitMode(prev => prev === 'contain' ? 'cover' : 'contain')} className="rounded-lg bg-[#262626] px-3 py-1.5 text-[12px] font-semibold hover:bg-[#363636]">
                {fitMode === 'contain' ? 'Fit' : 'Fill'}
              </button>
              {['#instagram', '#reels', '#photo', '#uzbekistan'].map(tag => (
                <button key={tag} onClick={() => insertHashtag(tag)} className="rounded-lg bg-[#262626] px-3 py-1.5 text-[12px] text-[#0095f6] hover:bg-[#363636]">
                  {tag}
                </button>
              ))}
            </div>
            <p className="text-right text-[11px] text-[#a8a8a8] px-4 pb-2">{caption.length}/2,200</p>

            <div className="border-b border-[#262626]">
              <input
                type="text"
                placeholder="Add location"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full bg-transparent px-4 py-3 text-[14px] text-white placeholder-[#a8a8a8] outline-none focus:bg-[#0a0a0a] transition"
              />
            </div>

            {error && (
              <p className="text-red-400 text-[13px] px-4 py-2">{error}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
