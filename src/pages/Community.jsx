import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import { motion, AnimatePresence } from 'framer-motion';

// --- 1. POSTS DE PRUEBA (Para que no esté vacío) ---
const INITIAL_POSTS = [
  {
    id: 'seed-1',
    username: 'admin_center',
    userImage: 'https://i.pravatar.cc/150?u=admin',
    title: '¡Bienvenidos al nuevo portal NEXUS Pro! 🚀',
    isLocal: false,
    replies: [
      { id: 'r1', username: 'michaelw', text: '¡Se ve increíble en mi MacBook!', userImage: 'https://i.pravatar.cc/150?u=michael' }
    ]
  },
  {
    id: 'seed-2',
    username: 'it_support',
    userImage: 'https://i.pravatar.cc/150?u=it',
    title: 'Recuerden que mañana hay mantenimiento de servidores a las 22:00h. ⚠️',
    isLocal: false,
    replies: []
  }
];

const Community = () => {
  const { user } = useAuth();
  const { register, handleSubmit, reset } = useForm();
  
  // Estado para controlar qué post estamos respondiendo
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");

  // 2. CARGAR POSTS (Locales + Iniciales)
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('community_v3');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  // Guardar en el Mac
  useEffect(() => {
    localStorage.setItem('community_v3', JSON.stringify(posts));
  }, [posts]);

  // 3. FUNCIÓN: Crear Post Principal
  const onNewPost = (data) => {
    if (!data.content.trim()) return;
    const newPost = {
      id: `post-${Date.now()}`,
      username: user?.username || 'Invitado',
      userImage: user?.image || 'https://ui-avatars.com/api/?name=U',
      title: data.content,
      isLocal: true,
      replies: []
    };
    setPosts([newPost, ...posts]);
    reset();
  };

  // 4. FUNCIÓN: Responder a un Post
  const onReply = (postId) => {
    if (!replyText.trim()) return;
    
    const newReply = {
      id: `reply-${Date.now()}`,
      username: user?.username || 'Invitado',
      userImage: user?.image || 'https://ui-avatars.com/api/?name=U',
      text: replyText
    };

    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, replies: [...post.replies, newReply] } 
        : post
    ));
    
    setReplyText("");
    setReplyingTo(null);
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto pt-10 px-4 pb-32">
        <header className="mb-12">
          <h1 className="text-5xl font-black tracking-tighter text-gray-900 mb-2 italic">Comunidad.</h1>
          <p className="text-gray-400 font-medium uppercase text-[10px] tracking-[0.3em]">Interactúa con el equipo de NEXUS</p>
        </header>

        {/* --- FORMULARIO NUEVO POST --- */}
        <form onSubmit={handleSubmit(onNewPost)} className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 mb-16 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
          <textarea 
            {...register("content", { required: true })}
            placeholder={`¿Qué nos quieres contar hoy, ${user?.firstName || 'Jessica'}?`}
            className="w-full h-32 p-4 bg-gray-50 rounded-3xl outline-none focus:ring-4 focus:ring-blue-50 transition-all resize-none text-gray-700 font-medium border-none"
          />
          <div className="flex justify-end mt-4">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-black transition-all">
              Publicar Estado
            </button>
          </div>
        </form>

        {/* --- LISTADO DE POSTS --- */}
        <div className="space-y-10">
          <AnimatePresence>
            {posts.map((post) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={post.id} 
                className={`p-8 rounded-[2.5rem] border transition-all ${post.isLocal ? 'bg-white border-blue-100 shadow-xl shadow-blue-500/5' : 'bg-white border-gray-100 shadow-sm'}`}
              >
                {/* Cabecera del Post */}
                <div className="flex items-center gap-4 mb-6">
                  <img src={post.userImage} className="w-12 h-12 rounded-2xl object-cover bg-gray-100 shadow-sm" alt="avatar" />
                  <div className="flex-1">
                    <p className="text-xs font-black uppercase tracking-tighter text-gray-900">@{post.username}</p>
                    <p className="text-[9px] text-blue-500 font-bold uppercase tracking-widest mt-1">Autor de la publicación</p>
                  </div>
                </div>

                {/* Contenido del Post */}
                <p className="text-gray-700 font-medium leading-relaxed text-xl mb-8 italic">"{post.title}"</p>

                {/* --- SECCIÓN DE RESPUESTAS --- */}
                <div className="space-y-4 mb-6">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-3 bg-gray-50 p-4 rounded-2xl ml-6 border border-white">
                      <img src={reply.userImage} className="w-8 h-8 rounded-xl object-cover" alt="avatar" />
                      <div>
                        <p className="text-[9px] font-black uppercase text-gray-400">@{reply.username}</p>
                        <p className="text-xs text-gray-700 font-semibold">{reply.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Botón Responder */}
                <div className="flex justify-between items-center border-t border-gray-50 pt-6 mt-4">
                  <button 
                    onClick={() => setReplyingTo(replyingTo === post.id ? null : post.id)}
                    className="text-[10px] font-black text-gray-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
                  >
                    {replyingTo === post.id ? 'Cerrar' : `Responder (${post.replies.length})`}
                  </button>
                </div>

                {/* Input de respuesta (Solo si está activo) */}
                <AnimatePresence>
                  {replyingTo === post.id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-4"
                    >
                      <div className="flex gap-2">
                        <input 
                          autoFocus
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Escribe tu respuesta..."
                          className="flex-1 bg-gray-50 p-4 rounded-2xl text-xs font-medium outline-none focus:ring-2 focus:ring-blue-100"
                        />
                        <button 
                          onClick={() => onReply(post.id)}
                          className="bg-blue-600 text-white px-6 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-black transition-all"
                        >
                          Enviar
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </MainLayout>
  );
};

export default Community;