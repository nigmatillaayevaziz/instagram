// import { useState, useEffect } from 'react';
// import { api } from '@/shared/api/instance';

// export function useFollow(userId: string, initialIsFollowing: boolean) {
//   const [isFollowing, setIsFollowing] = useState(() => {
//     // 1. Dastlab localStorage ichini tekshiramiz
//     const localData = localStorage.getItem('followed_user_ids');
//     if (localData) {
//       const followedIds = JSON.parse(localData) as string[];
//       if (followedIds.includes(userId)) return true;
//     }
//     return initialIsFollowing;
//   });

//   // Agar serverdan kelayotgan data o'zgarsa, state-ni sinxronlash
//   useEffect(() => {
//     const localData = localStorage.getItem('followed_user_ids');
//     if (localData) {
//       const followedIds = JSON.parse(localData) as string[];
//       if (followedIds.includes(userId)) {
//         setIsFollowing(true);
//         return;
//       }
//     }
//     setIsFollowing(initialIsFollowing);
//   }, [userId, initialIsFollowing]);

//   const toggleFollow = async (e?: React.MouseEvent) => {
//     if (e) {
//       e.stopPropagation(); // Button bosilganda Profile-ga o'tib ketmasligi uchun!
//     }
//     if (!userId) return;

//     // Local va real-time holatni yangilash (Optimistic UI)
//     const nextState = !isFollowing;
//     setIsFollowing(nextState);

//     const localData = localStorage.getItem('followed_user_ids');
//     let followedIds: string[] = localData ? JSON.parse(localData) : [];

//     if (nextState) {
//       if (!followedIds.includes(userId)) followedIds.push(userId);
//     } else {
//       followedIds = followedIds.filter(id => id !== userId);
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(followedIds));

//     // Serverga so'rov yuborish
//     try {
//       await api.post(`/users/${userId}/follow`);
//     } catch (err) {
//       // Xatolik bo'lsa eski holatga qaytarish
//       setIsFollowing(!nextState);
//       const rollbackData = localStorage.getItem('followed_user_ids');
//       let rollbackIds: string[] = rollbackData ? JSON.parse(rollbackData) : [];
//       if (!nextState) {
//         if (!rollbackIds.includes(userId)) rollbackIds.push(userId);
//       } else {
//         rollbackIds = rollbackIds.filter(id => id !== userId);
//       }
//       localStorage.setItem('followed_user_ids', JSON.stringify(rollbackIds));
//       console.error("Follow error:", err);
//     }
//   };

//   return { isFollowing, toggleFollow };
// }








// import { useState, useEffect } from 'react';
// import { api } from '@/shared/api/instance';

// export function useFollow(user: any, initialIsFollowing: boolean) {
//   const userId = user?._id;

//   const [isFollowing, setIsFollowing] = useState(() => {
//     if (!userId) return initialIsFollowing;
//     const localData = localStorage.getItem('followed_user_ids');
//     if (localData) {
//       const followedIds = JSON.parse(localData) as string[];
//       if (followedIds.includes(String(userId))) return true;
//     }
//     return initialIsFollowing;
//   });

//   useEffect(() => {
//     if (!userId) return;
//     const localData = localStorage.getItem('followed_user_ids');
//     if (localData) {
//       const followedIds = JSON.parse(localData) as string[];
//       if (followedIds.includes(String(userId))) {
//         setIsFollowing(true);
//         return;
//       }
//     }
//     setIsFollowing(initialIsFollowing);
//   }, [userId, initialIsFollowing]);

//   const toggleFollow = async (e?: React.MouseEvent) => {
//     if (e) e.stopPropagation(); // Profil sahifasiga o'tib ketmasligi uchun
//     if (!userId) return;

//     const nextState = !isFollowing;
//     setIsFollowing(nextState);

//     const localData = localStorage.getItem('followed_user_ids');
//     let followedIds: string[] = localData ? JSON.parse(localData) : [];

//     if (nextState) {
//       if (!followedIds.includes(String(userId))) followedIds.push(String(userId));
//     } else {
//       followedIds = followedIds.filter(id => id !== String(userId));
//     }
//     localStorage.setItem('followed_user_ids', JSON.stringify(followedIds));

//     try {
//       await api.post(`/users/${userId}/follow`);
//     } catch (err) {
//       // Xatolik bo'lsa orqaga qaytarish (Rollback)
//       setIsFollowing(!nextState);
//       const rollbackData = localStorage.getItem('followed_user_ids');
//       let rollbackIds: string[] = rollbackData ? JSON.parse(rollbackData) : [];
//       if (!nextState) {
//         if (!rollbackIds.includes(String(userId))) rollbackIds.push(String(userId));
//       } else {
//         rollbackIds = rollbackIds.filter(id => id !== String(userId));
//       }
//       localStorage.setItem('followed_user_ids', JSON.stringify(rollbackIds));
//       console.error("Follow error:", err);
//     }
//   };

//   return { isFollowing, toggleFollow };
// }










import { useState, useEffect } from 'react';
import { api } from '@/shared/api/instance';

export function useFollow(user: any, initialIsFollowing: boolean) {
  const userId = user?._id;

  const [isFollowing, setIsFollowing] = useState(() => {
    if (!userId) return initialIsFollowing;
    const localData = localStorage.getItem('followed_user_ids');
    if (localData) {
      const followedIds = JSON.parse(localData) as string[];
      if (followedIds.includes(String(userId))) return true;
    }
    return initialIsFollowing;
  });

  useEffect(() => {
    if (!userId) return;
    const localData = localStorage.getItem('followed_user_ids');
    if (localData) {
      const followedIds = JSON.parse(localData) as string[];
      if (followedIds.includes(String(userId))) {
        setIsFollowing(true);
        return;
      }
    }
    setIsFollowing(initialIsFollowing);
  }, [userId, initialIsFollowing]);

  const toggleFollow = async (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!userId) return;

    const nextState = !isFollowing;
    setIsFollowing(nextState);

    const localData = localStorage.getItem('followed_user_ids');
    let followedIds: string[] = localData ? JSON.parse(localData) : [];

    if (nextState) {
      if (!followedIds.includes(String(userId))) followedIds.push(String(userId));
    } else {
      followedIds = followedIds.filter(id => id !== String(userId));
    }
    localStorage.setItem('followed_user_ids', JSON.stringify(followedIds));

    try {
      await api.post(`/users/${userId}/follow`);
    } catch (err) {
      setIsFollowing(!nextState);
      console.error(err);
    }
  };

  return { isFollowing, toggleFollow };
}