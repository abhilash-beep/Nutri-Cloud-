import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  MessageSquare, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Search,
  UserPlus,
  UserCheck,
  UserX,
  ShieldCheck,
  ChefHat,
  Star,
  MoreVertical,
  Network as NetworkIcon,
  Heart,
  X,
  Rss,
  Send,
  Settings,
  Image,
  ThumbsUp,
  MessageCircle,
  Bell,
  Camera,
  Palette,
  Trash2,
  Edit2,
  Check
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Staff {
  id: string;
  name: string;
  role: string;
  status: 'online' | 'offline';
  avatar: string;
  phone: string;
  email: string;
}

interface ConnectionRequest {
  id: string;
  from: {
    id: string;
    name: string;
    avatar: string;
    role: string;
  };
  timestamp: string;
}

interface Manager {
  id: string;
  name: string;
  kitchen: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline';
  staff: Staff[];
  connections: number;
  rating: number;
  phone: string;
  email: string;
}

interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
  };
  text: string;
  timestamp: string;
}

interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  image?: string;
  timestamp: string;
  likes: number;
  comments: number;
  likedBy?: string[];
  commentsList?: Comment[];
}

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

interface Chat {
  id: string;
  participant: {
    id: string;
    name: string;
    avatar: string;
    status: 'online' | 'offline';
  };
  lastMessage: string;
  timestamp: string;
  unread: number;
  messages: Message[];
}

const feedData: Post[] = [
  {
    id: 'p1',
    author: {
      name: 'Rahul Sharma',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      role: 'Senior Kitchen Manager'
    },
    content: 'Excited to announce that Koregaon Park Kitchen has achieved a 98% efficiency rating this week! Great job team! 🚀',
    timestamp: '2 hours ago',
    likes: 24,
    comments: 2,
    likedBy: ['m2', 'm4'],
    commentsList: [
      {
        id: 'c1',
        author: { name: 'Sneha Kulkarni', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha' },
        text: 'Amazing work Rahul! Keep it up.',
        timestamp: '1 hour ago'
      },
      {
        id: 'c2',
        author: { name: 'Amit Verma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit' },
        text: 'Impressive numbers. We should discuss your workflow.',
        timestamp: '30 mins ago'
      }
    ]
  },
  {
    id: 'p2',
    author: {
      name: 'Priya Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      role: 'Operations Lead'
    },
    content: 'New inventory management system is now live across all Pune hubs. Please check your dashboards for the updated workflow.',
    image: 'https://picsum.photos/seed/kitchen/800/400',
    timestamp: '5 hours ago',
    likes: 42,
    comments: 1,
    likedBy: ['m1', 's1', 's2'],
    commentsList: [
      {
        id: 'c3',
        author: { name: 'Rahul Sharma', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul' },
        text: 'The new UI is much more intuitive. Thanks Priya!',
        timestamp: '2 hours ago'
      }
    ]
  }
];

const chatData: Chat[] = [
  {
    id: 'c1',
    participant: {
      id: 'm1',
      name: 'Rahul Sharma',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
      status: 'online'
    },
    lastMessage: 'Hey, did you check the inventory report?',
    timestamp: '10:30 AM',
    unread: 2,
    messages: [
      { id: 'm1', senderId: 'm1', text: 'Hey, did you check the inventory report?', timestamp: '10:30 AM' }
    ]
  },
  {
    id: 'c2',
    participant: {
      id: 'm2',
      name: 'Priya Patel',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      status: 'online'
    },
    lastMessage: 'The new staff onboarding is complete.',
    timestamp: 'Yesterday',
    unread: 0,
    messages: [
      { id: 'm2', senderId: 'm2', text: 'The new staff onboarding is complete.', timestamp: 'Yesterday' }
    ]
  }
];

const networkData: Manager[] = [
  {
    id: 'm1',
    name: 'Rahul Sharma',
    kitchen: 'Koregaon Park Kitchen',
    role: 'Senior Kitchen Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
    status: 'online',
    connections: 124,
    rating: 4.9,
    phone: '+91 98765 43210',
    email: 'rahul.s@nutri.com',
    staff: [
      { id: 's1', name: 'Suresh Kumar', role: 'Head Chef', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Suresh', phone: '+91 98765 43220', email: 'suresh.k@nutri.com' },
      { id: 's2', name: 'Anita Deshmukh', role: 'Sous Chef', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita', phone: '+91 98765 43221', email: 'anita.d@nutri.com' },
      { id: 's3', name: 'Rajesh Patil', role: 'Kitchen Assistant', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh', phone: '+91 98765 43222', email: 'rajesh.p@nutri.com' },
    ]
  },
  {
    id: 'm2',
    name: 'Priya Patel',
    kitchen: 'Baner Tech Hub',
    role: 'Operations Lead',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    status: 'online',
    connections: 89,
    rating: 4.8,
    phone: '+91 98765 43211',
    email: 'priya.p@nutri.com',
    staff: [
      { id: 's4', name: 'Vikram Joshi', role: 'Lead Chef', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram', phone: '+91 98765 43223', email: 'vikram.j@nutri.com' },
      { id: 's5', name: 'Meera Shah', role: 'Quality Control', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Meera', phone: '+91 98765 43224', email: 'meera.s@nutri.com' },
    ]
  },
  {
    id: 'm3',
    name: 'Amit Verma',
    kitchen: 'Viman Nagar Cloud',
    role: 'Kitchen Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit',
    status: 'offline',
    connections: 56,
    rating: 4.7,
    phone: '+91 98765 43212',
    email: 'amit.v@nutri.com',
    staff: [
      { id: 's6', name: 'Sunil G.', role: 'Chef de Partie', status: 'offline', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sunil', phone: '+91 98765 43225', email: 'sunil.g@nutri.com' },
    ]
  },
  {
    id: 'm4',
    name: 'Sneha Kulkarni',
    kitchen: 'Kothrud Central',
    role: 'Regional Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sneha',
    status: 'online',
    connections: 210,
    rating: 5.0,
    phone: '+91 98765 43213',
    email: 'sneha.k@nutri.com',
    staff: [
      { id: 's7', name: 'Omkar R.', role: 'Executive Chef', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Omkar', phone: '+91 98765 43226', email: 'omkar.r@nutri.com' },
      { id: 's8', name: 'Pooja M.', role: 'Operations Asst', status: 'online', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pooja', phone: '+91 98765 43227', email: 'pooja.m@nutri.com' },
    ]
  }
];

export function Network() {
  const [activeTab, setActiveTab] = useState<'directory' | 'feed' | 'messages' | 'profile'>('directory');
  const [data, setData] = useState<Manager[]>(networkData);
  const [posts, setPosts] = useState<Post[]>(feedData);
  const [chats, setChats] = useState<Chat[]>(chatData);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [currentUser, setCurrentUser] = useState({
    name: 'Abhilash',
    id: 'u-admin',
    role: 'Administrator',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Abhilash',
    coverPhoto: 'https://picsum.photos/seed/kitchen-cover/1200/400',
    bio: 'Managing the Nutri kitchen network across Pune. Passionate about healthy food and operational excellence.',
    email: 'abhilash@nutri.com',
    phone: '+91 99999 88888',
    linkedKitchens: ['m1', 'm4']
  });
  const [connectedUserIds, setConnectedUserIds] = useState<string[]>(['m1', 'm4', 's1']);
  const [pendingRequests, setPendingRequests] = useState<ConnectionRequest[]>([
    {
      id: 'cr1',
      from: {
        id: 'm2',
        name: 'Priya Patel',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
        role: 'Operations Lead'
      },
      timestamp: '1 hour ago'
    },
    {
      id: 'cr2',
      from: {
        id: 's4',
        name: 'Vikram Joshi',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
        role: 'Lead Chef'
      },
      timestamp: '3 hours ago'
    }
  ]);
  const [sentRequestIds, setSentRequestIds] = useState<string[]>([]);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editProfileData, setEditProfileData] = useState({ ...currentUser });
  const [searchQuery, setSearchQuery] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditingRole, setIsEditingRole] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [tempRole, setTempRole] = useState('');
  const [memberToDelete, setMemberToDelete] = useState<string | null>(null);
  const [commentingPostId, setCommentingPostId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');
  const [newMember, setNewMember] = useState({
    type: 'Manager' as 'Manager' | 'Staff',
    name: '',
    role: '',
    kitchen: '',
    phone: '',
    email: '',
    managerId: '' // For staff
  });
  const [selectedPerson, setSelectedPerson] = useState<{
    id: string;
    name: string;
    role: string;
    avatar: string;
    phone: string;
    email: string;
    kitchen: string;
    status: 'online' | 'offline';
    type: 'Manager' | 'Staff';
  } | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'managers' | 'staff'>('all');
  const [isMonochrome, setIsMonochrome] = useState(false);

  const filteredNetwork = data.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.kitchen.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.staff.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMember.type === 'Manager') {
      const manager: Manager = {
        id: `m${data.length + 1}`,
        name: newMember.name,
        kitchen: newMember.kitchen,
        role: newMember.role,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newMember.name}`,
        status: 'online',
        connections: 0,
        rating: 5.0,
        phone: newMember.phone,
        email: newMember.email,
        staff: []
      };
      setData([...data, manager]);
    } else {
      const staff: Staff = {
        id: `s${Date.now()}`,
        name: newMember.name,
        role: newMember.role,
        status: 'online',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${newMember.name}`,
        phone: newMember.phone,
        email: newMember.email
      };
      setData(data.map(m => 
        m.id === newMember.managerId 
          ? { ...m, staff: [...m.staff, staff] }
          : m
      ));
    }
    setIsAddModalOpen(false);
    setNewMember({
      type: 'Manager',
      name: '',
      role: '',
      kitchen: '',
      phone: '',
      email: '',
      managerId: ''
    });
  };

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;
    const newPost: Post = {
      id: `p${Date.now()}`,
      author: {
        name: currentUser.name,
        avatar: currentUser.avatar,
        role: currentUser.role
      },
      content: newPostContent,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      likedBy: [],
      commentsList: []
    };
    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser(editProfileData);
    setIsEditingProfile(false);
  };

  const handleSendRequest = (userId: string) => {
    setSentRequestIds([...sentRequestIds, userId]);
  };

  const handleAcceptRequest = (request: ConnectionRequest) => {
    setConnectedUserIds([...connectedUserIds, request.from.id]);
    setPendingRequests(pendingRequests.filter(r => r.id !== request.id));
    // Update connections count in data if it's a manager
    setData(data.map(m => m.id === request.from.id ? { ...m, connections: m.connections + 1 } : m));
  };

  const handleDeclineRequest = (requestId: string) => {
    setPendingRequests(pendingRequests.filter(r => r.id !== requestId));
  };

  const handleDeleteMember = (memberId: string) => {
    setMemberToDelete(memberId);
  };

  const confirmDelete = () => {
    if (!memberToDelete) return;
    
    // First try to filter out if it's a manager
    const newData = data.filter(m => m.id !== memberToDelete);
    
    // If the length is the same, it might be a staff member
    if (newData.length === data.length) {
      setData(data.map(m => ({
        ...m,
        staff: m.staff.filter(s => s.id !== memberToDelete)
      })));
    } else {
      setData(newData);
    }
    setMemberToDelete(null);
    setSelectedPerson(null);
  };

  const handleUpdateMemberRole = (memberId: string, newRole: string) => {
    setData(data.map(m => {
      if (m.id === memberId) {
        return { ...m, role: newRole };
      }
      return {
        ...m,
        staff: m.staff.map(s => s.id === memberId ? { ...s, role: newRole } : s)
      };
    }));
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const likedBy = post.likedBy || [];
        const isLiked = likedBy.includes(currentUser.id);
        if (isLiked) {
          return {
            ...post,
            likes: post.likes - 1,
            likedBy: likedBy.filter(id => id !== currentUser.id)
          };
        } else {
          return {
            ...post,
            likes: post.likes + 1,
            likedBy: [...likedBy, currentUser.id]
          };
        }
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!newCommentText.trim()) return;
    
    const newComment: Comment = {
      id: `c${Date.now()}`,
      author: {
        name: currentUser.name,
        avatar: currentUser.avatar
      },
      text: newCommentText,
      timestamp: 'Just now'
    };

    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: post.comments + 1,
          commentsList: [newComment, ...(post.commentsList || [])]
        };
      }
      return post;
    }));
    setNewCommentText('');
    setCommentingPostId(null);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className={cn(
        "flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 p-6 rounded-[2.5rem] transition-all",
        isMonochrome ? "bg-slate-50 border border-slate-200" : ""
      )}>
        <div>
          <h1 className={cn(
            "text-4xl font-black tracking-tight mb-2 uppercase transition-colors",
            isMonochrome ? "text-black" : "text-slate-900"
          )}>Social Network</h1>
          <p className="text-slate-500 font-medium">Connect, share, and collaborate with the Nutri kitchen community</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMonochrome(!isMonochrome)}
            className={cn(
              "p-3 rounded-2xl transition-all shadow-sm border flex items-center justify-center group",
              isMonochrome 
                ? "bg-slate-900 text-white border-slate-900" 
                : "bg-white text-slate-600 border-slate-200 hover:border-emerald-500 hover:text-emerald-600"
            )}
            title={isMonochrome ? "Switch to Classic Theme" : "Switch to Monochrome Theme"}
          >
            <Palette className={cn(
              "w-5 h-5 transition-transform group-hover:rotate-12",
              isMonochrome ? "text-white" : "text-slate-600 group-hover:text-emerald-600"
            )} />
          </button>

          <div className="flex p-1 bg-slate-100 rounded-2xl">
            <button
              onClick={() => setActiveTab('directory')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === 'directory' 
                  ? (isMonochrome ? "bg-slate-900 text-white shadow-sm" : "bg-white text-emerald-600 shadow-sm") 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Users className="w-4 h-4" />
              Directory
            </button>
            <button
              onClick={() => setActiveTab('feed')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2",
                activeTab === 'feed' 
                  ? (isMonochrome ? "bg-slate-900 text-white shadow-sm" : "bg-white text-emerald-600 shadow-sm") 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Rss className="w-4 h-4" />
              Feed
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 relative",
                activeTab === 'messages' 
                  ? (isMonochrome ? "bg-slate-900 text-white shadow-sm" : "bg-white text-emerald-600 shadow-sm") 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <MessageSquare className="w-4 h-4" />
              Messages
              {chats.some(c => c.unread > 0) && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 relative",
                activeTab === 'profile' 
                  ? (isMonochrome ? "bg-slate-900 text-white shadow-sm" : "bg-white text-emerald-600 shadow-sm") 
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Settings className="w-4 h-4" />
              My Profile
              {pendingRequests.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] font-black flex items-center justify-center rounded-full border-2 border-white">
                  {pendingRequests.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'directory' && (
          <motion.div
            key="directory"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-8"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search people or kitchens..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={cn(
                    "w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none transition-all shadow-sm",
                    isMonochrome ? "focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900" : "focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  )}
                />
              </div>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className={cn(
                  "px-6 py-3 text-white rounded-2xl font-bold transition-all shadow-lg flex items-center gap-2",
                  isMonochrome ? "bg-slate-900 hover:bg-black shadow-slate-900/20" : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20"
                )}
              >
                <UserPlus className="w-5 h-5" />
                Add Member
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {/* Network Feed / Manager List */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 mb-4 overflow-x-auto pb-2 custom-scrollbar">
                  <button 
                    onClick={() => setActiveFilter('all')}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                      activeFilter === 'all' 
                        ? (isMonochrome ? "bg-slate-900 text-white" : "bg-slate-900 text-white") 
                        : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50"
                    )}
                  >
                    All Connections
                  </button>
                  <button 
                    onClick={() => setActiveFilter('managers')}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                      activeFilter === 'managers' 
                        ? (isMonochrome ? "bg-slate-900 text-white" : "bg-slate-900 text-white") 
                        : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50"
                    )}
                  >
                    Managers
                  </button>
                  <button 
                    onClick={() => setActiveFilter('staff')}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                      activeFilter === 'staff' 
                        ? (isMonochrome ? "bg-slate-900 text-white" : "bg-slate-900 text-white") 
                        : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50"
                    )}
                  >
                    Staff
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-8">
                  {filteredNetwork.map((manager) => (
                    <motion.div
                      key={manager.id}
                      layoutId={manager.id}
                      className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden group hover:shadow-2xl transition-all"
                    >
                      {/* Kitchen Header */}
                      <div className="bg-slate-900 px-8 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
                            <ChefHat className="w-4 h-4 text-emerald-400" />
                          </div>
                          <h3 className="text-sm font-black text-white uppercase tracking-widest">{manager.kitchen}</h3>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                            {activeFilter === 'managers' ? '1 Manager' : 
                             activeFilter === 'staff' ? `${manager.staff.length} Staff` : 
                             `${manager.staff.length + 1} Members`}
                          </span>
                        </div>
                      </div>

                      <div className="p-8">
                        <div className={cn(
                          "grid grid-cols-1 gap-8",
                          activeFilter === 'all' ? "md:grid-cols-2" : "md:grid-cols-1"
                        )}>
                          {/* Manager Section */}
                          {(activeFilter === 'all' || activeFilter === 'managers') && (
                            <div 
                              onClick={() => setSelectedPerson({
                                id: manager.id,
                                name: manager.name,
                                role: manager.role,
                                avatar: manager.avatar,
                                phone: manager.phone,
                                email: manager.email,
                                kitchen: manager.kitchen,
                                status: manager.status,
                                type: 'Manager'
                              })}
                              className="p-6 bg-slate-50 rounded-3xl border border-slate-100 cursor-pointer hover:bg-white hover:shadow-lg hover:scale-[1.02] transition-all group/manager"
                            >
                              <div className="flex items-center gap-4 mb-4">
                                <div className="relative">
                                  <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-md">
                                    <img src={manager.avatar} alt={manager.name} className="w-full h-full object-cover bg-slate-100" />
                                  </div>
                                  {manager.status === 'online' && (
                                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
                                  )}
                                </div>
                                <div>
                                  <h4 className="text-base font-black text-slate-900 tracking-tight">{manager.name}</h4>
                                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Manager</p>
                                </div>
                                <div className="flex items-center gap-2 ml-auto">
                                  {connectedUserIds.includes(manager.id) ? (
                                    <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl" title="Connected">
                                      <UserCheck className="w-4 h-4" />
                                    </div>
                                  ) : sentRequestIds.includes(manager.id) ? (
                                    <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl" title="Request Pending">
                                      <MoreVertical className="w-4 h-4" />
                                    </div>
                                  ) : (
                                    <button 
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSendRequest(manager.id);
                                      }}
                                      className="p-2.5 bg-slate-100 text-slate-400 hover:bg-emerald-600 hover:text-white rounded-xl transition-all shadow-sm"
                                      title="Connect"
                                    >
                                      <UserPlus className="w-4 h-4" />
                                    </button>
                                  )}
                                  <a 
                                    href={`tel:${manager.phone}`}
                                    onClick={(e) => e.stopPropagation()}
                                    className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                                    title="Call Manager"
                                  >
                                    <Phone className="w-4 h-4" />
                                  </a>
                                </div>
                              </div>
                              <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                  {manager.rating} Rating
                                </div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                  {manager.connections} Connections
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Staff Section */}
                          {(activeFilter === 'all' || activeFilter === 'staff') && (
                            <div className="space-y-3">
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Kitchen Staff</p>
                              <div className={cn(
                                "grid grid-cols-1 gap-2",
                                activeFilter === 'staff' ? "md:grid-cols-2" : ""
                              )}>
                                {manager.staff.map((s) => (
                                  <div 
                                    key={s.id} 
                                    onClick={() => setSelectedPerson({
                                      id: s.id,
                                      name: s.name,
                                      role: s.role,
                                      avatar: s.avatar,
                                      phone: s.phone,
                                      email: s.email,
                                      kitchen: manager.kitchen,
                                      status: s.status,
                                      type: 'Staff'
                                    })}
                                    className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-2xl hover:shadow-md hover:border-emerald-200 hover:scale-[1.02] transition-all cursor-pointer group/staff"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-50 border border-slate-100">
                                        <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                                      </div>
                                      <div>
                                        <p className="text-xs font-bold text-slate-900 group-hover/staff:text-emerald-600 transition-colors">{s.name}</p>
                                        <div className="flex items-center gap-2">
                                          {editingStaffId === s.id ? (
                                            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                              <input 
                                                type="text"
                                                value={tempRole}
                                                onChange={(e) => setTempRole(e.target.value)}
                                                className="px-2 py-0.5 bg-slate-50 border border-slate-200 rounded text-[9px] font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500/20"
                                                autoFocus
                                              />
                                              <button 
                                                onClick={() => {
                                                  handleUpdateMemberRole(s.id, tempRole);
                                                  setEditingStaffId(null);
                                                }}
                                                className="p-1 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition-all"
                                              >
                                                <Check className="w-2 h-2" />
                                              </button>
                                              <button 
                                                onClick={() => setEditingStaffId(null)}
                                                className="p-1 bg-slate-100 text-slate-400 rounded hover:bg-slate-200 transition-all"
                                              >
                                                <X className="w-2 h-2" />
                                              </button>
                                            </div>
                                          ) : (
                                            <>
                                              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{s.role}</p>
                                              <button 
                                                onClick={(e) => {
                                                  e.stopPropagation();
                                                  setTempRole(s.role);
                                                  setEditingStaffId(s.id);
                                                }}
                                                className="p-1 text-slate-300 hover:text-slate-500 transition-all opacity-0 group-hover/staff:opacity-100"
                                              >
                                                <Edit2 className="w-2 h-2" />
                                              </button>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {connectedUserIds.includes(s.id) ? (
                                        <div className="p-1.5 text-emerald-600" title="Connected">
                                          <UserCheck className="w-3.5 h-3.5" />
                                        </div>
                                      ) : sentRequestIds.includes(s.id) ? (
                                        <div className="p-1.5 text-amber-600" title="Request Pending">
                                          <MoreVertical className="w-3.5 h-3.5" />
                                        </div>
                                      ) : (
                                        <button 
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleSendRequest(s.id);
                                          }}
                                          className="p-1.5 text-slate-300 hover:text-emerald-600 transition-all opacity-0 group-hover/staff:opacity-100"
                                          title="Connect"
                                        >
                                          <UserPlus className="w-3.5 h-3.5" />
                                        </button>
                                      )}
                                      <a 
                                        href={`tel:${s.phone}`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="p-2 text-blue-100 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-600 hover:text-white transition-all opacity-0 group-hover/staff:opacity-100"
                                        title="Call Staff"
                                      >
                                        <Phone className="w-3 h-3" />
                                      </a>
                                      <div className={cn(
                                        "w-1.5 h-1.5 rounded-full",
                                        s.status === 'online' ? "bg-emerald-500" : "bg-slate-300"
                                      )} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'feed' && (
          <motion.div
            key="feed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-2 space-y-6">
              {/* Create Post */}
              <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-xl shadow-slate-200/40">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <textarea 
                      placeholder="Share an update with your kitchen network..."
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all resize-none h-24"
                    />
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                          <Image className="w-4 h-4" />
                          Photo
                        </button>
                        <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                          <MapPin className="w-4 h-4" />
                          Location
                        </button>
                      </div>
                      <button 
                        onClick={handleCreatePost}
                        className="px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                      >
                        Post Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feed Posts */}
              {posts.map(post => (
                <div key={post.id} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl overflow-hidden">
                          <img src={post.author.avatar} alt={post.author.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-slate-900 tracking-tight">{post.author.name}</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.author.role} • {post.timestamp}</p>
                        </div>
                      </div>
                      <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.content}</p>
                    {post.image && (
                      <div className="rounded-2xl overflow-hidden mb-4 border border-slate-100">
                        <img src={post.image} alt="Post" className="w-full h-auto" />
                      </div>
                    )}
                    <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
                      <button 
                        onClick={() => handleLikePost(post.id)}
                        className={cn(
                          "flex items-center gap-2 transition-colors",
                          post.likedBy?.includes(currentUser.id) ? "text-emerald-600" : "text-slate-400 hover:text-emerald-600"
                        )}
                      >
                        <ThumbsUp className={cn("w-4 h-4", post.likedBy?.includes(currentUser.id) && "fill-current")} />
                        <span className="text-xs font-bold">{post.likes}</span>
                      </button>
                      <button 
                        onClick={() => setCommentingPostId(commentingPostId === post.id ? null : post.id)}
                        className={cn(
                          "flex items-center gap-2 transition-colors",
                          commentingPostId === post.id ? "text-blue-600" : "text-slate-400 hover:text-blue-600"
                        )}
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-xs font-bold">{post.comments}</span>
                      </button>
                      <button className="ml-auto flex items-center gap-2 text-slate-400 hover:text-red-600 transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Comments Section */}
                    <AnimatePresence>
                      {commentingPostId === post.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-slate-50 space-y-4"
                        >
                          <div className="flex gap-3">
                            <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 flex gap-2">
                              <input 
                                type="text"
                                placeholder="Write a comment..."
                                value={newCommentText}
                                onChange={(e) => setNewCommentText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(post.id)}
                                className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                              />
                              <button 
                                onClick={() => handleAddComment(post.id)}
                                className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
                              >
                                <Send className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {post.commentsList && post.commentsList.length > 0 && (
                            <div className="space-y-4 pt-2">
                              {post.commentsList.map(comment => (
                                <div key={comment.id} className="flex gap-3">
                                  <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                    <img src={comment.author.avatar} alt={comment.author.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div className="flex-1 bg-slate-50 rounded-2xl p-3">
                                    <div className="flex items-center justify-between mb-1">
                                      <h5 className="text-[10px] font-black text-slate-900">{comment.author.name}</h5>
                                      <span className="text-[9px] font-bold text-slate-400 uppercase">{comment.timestamp}</span>
                                    </div>
                                    <p className="text-xs text-slate-600">{comment.text}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-8">
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-xl shadow-slate-200/40">
                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-6">Network Highlights</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                      <Star className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Top Manager</p>
                      <p className="text-[10px] text-slate-500">Rahul Sharma (Koregaon Park)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                      <ChefHat className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">New Kitchen Joined</p>
                      <p className="text-[10px] text-slate-500">Aundh Cloud Kitchen</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'messages' && (
          <motion.div
            key="messages"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden flex h-[600px]"
          >
            {/* Chat List */}
            <div className="w-80 border-r border-slate-100 flex flex-col">
              <div className="p-6 border-b border-slate-50">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">Messages</h3>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {chats.map(chat => (
                  <div 
                    key={chat.id}
                    onClick={() => setActiveChat(chat)}
                    className={cn(
                      "p-4 flex items-center gap-3 cursor-pointer transition-all border-b border-slate-50 last:border-0",
                      activeChat?.id === chat.id ? "bg-emerald-50" : "hover:bg-slate-50"
                    )}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl overflow-hidden">
                        <img src={chat.participant.avatar} alt={chat.participant.name} className="w-full h-full object-cover" />
                      </div>
                      {chat.participant.status === 'online' && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-xs font-black text-slate-900 truncate">{chat.participant.name}</h4>
                        <span className="text-[8px] font-bold text-slate-400">{chat.timestamp}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 truncate">{chat.lastMessage}</p>
                    </div>
                    {chat.unread > 0 && (
                      <div className="w-4 h-4 bg-emerald-500 text-white text-[8px] font-black flex items-center justify-center rounded-full">
                        {chat.unread}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col bg-slate-50/30">
              {activeChat ? (
                <>
                  <div className="p-6 bg-white border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden">
                        <img src={activeChat.participant.avatar} alt={activeChat.participant.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900">{activeChat.participant.name}</h4>
                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{activeChat.participant.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                        <Phone className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto custom-scrollbar space-y-4">
                    {activeChat.messages.map(msg => (
                      <div 
                        key={msg.id}
                        className={cn(
                          "flex flex-col max-w-[70%]",
                          msg.senderId === 'me' ? "ml-auto items-end" : "items-start"
                        )}
                      >
                        <div className={cn(
                          "p-4 rounded-2xl text-xs font-medium shadow-sm",
                          msg.senderId === 'me' ? "bg-emerald-600 text-white rounded-tr-none" : "bg-white text-slate-700 rounded-tl-none border border-slate-100"
                        )}>
                          {msg.text}
                        </div>
                        <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{msg.timestamp}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 bg-white border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <input 
                        type="text" 
                        placeholder="Type your message..."
                        className="flex-1 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                      />
                      <button className="p-3 bg-emerald-600 text-white rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12">
                  <div className="w-20 h-20 bg-emerald-50 rounded-[2rem] flex items-center justify-center mb-6">
                    <MessageSquare className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Your Messages</h3>
                  <p className="text-slate-500 text-sm max-w-xs">Select a connection from the list to start a conversation.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={currentUser.coverPhoto} 
                  alt="Cover" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <button 
                  onClick={() => setIsEditingProfile(true)}
                  className="absolute bottom-4 right-8 px-6 py-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-xl text-white transition-all font-bold text-xs flex items-center gap-2 border border-white/20"
                >
                  <Settings className="w-4 h-4" />
                  Edit Profile
                </button>
              </div>
              <div className="px-12 pb-12 -mt-16">
                <div className="relative inline-block mb-8">
                  <div className="w-32 h-32 rounded-[2.5rem] border-4 border-white shadow-2xl overflow-hidden bg-white">
                    <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                  </div>
                  <button className="absolute bottom-0 right-0 p-2.5 bg-emerald-500 text-white rounded-xl border-4 border-white shadow-lg hover:bg-emerald-600 transition-all">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-3xl font-black text-slate-900 tracking-tight">{currentUser.name}</h2>
                      <p className="text-emerald-600 font-black uppercase tracking-widest text-xs mt-1">{currentUser.role}</p>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">About Me</p>
                        <p className="text-sm text-slate-600 leading-relaxed">{currentUser.bio}</p>
                      </div>
                      
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Linked Kitchens</p>
                        <div className="flex flex-wrap gap-2">
                          {currentUser.linkedKitchens.map(kitchenId => {
                            const kitchen = data.find(k => k.id === kitchenId);
                            return kitchen ? (
                              <div key={kitchenId} className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-100 rounded-xl shadow-sm">
                                <ChefHat className="w-3 h-3 text-emerald-500" />
                                <span className="text-[10px] font-bold text-slate-700">{kitchen.kitchen}</span>
                              </div>
                            ) : null;
                          })}
                          {currentUser.linkedKitchens.length === 0 && (
                            <p className="text-[10px] text-slate-400 font-medium italic">No kitchens linked yet</p>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex-1 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Connections</p>
                          <p className="text-lg font-black text-slate-900">{connectedUserIds.length + 452}</p>
                        </div>
                        <div className="flex-1 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Posts</p>
                          <p className="text-lg font-black text-slate-900">24</p>
                        </div>
                      </div>

                      {pendingRequests.length > 0 && (
                        <div className="space-y-4 pt-4">
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center gap-2">
                            Connection Requests
                            <span className="px-2 py-0.5 bg-rose-100 text-rose-600 text-[10px] rounded-full">
                              {pendingRequests.length}
                            </span>
                          </h3>
                          <div className="space-y-3">
                            {pendingRequests.map(request => (
                              <div key={request.id} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-xl overflow-hidden">
                                    <img src={request.from.avatar} alt={request.from.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-black text-slate-900">{request.from.name}</h4>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{request.from.role}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button 
                                    onClick={() => handleAcceptRequest(request)}
                                    className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-600 hover:text-white transition-all"
                                    title="Accept"
                                  >
                                    <UserCheck className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={() => handleDeclineRequest(request.id)}
                                    className="p-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"
                                    title="Decline"
                                  >
                                    <UserX className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email</p>
                          <p className="text-sm font-bold text-slate-900">{currentUser.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</p>
                          <p className="text-sm font-bold text-slate-900">{currentUser.phone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-4">Account Settings</h3>
                      <div className="space-y-2">
                        <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group">
                          <div className="flex items-center gap-3">
                            <Bell className="w-5 h-5 text-slate-400 group-hover:text-emerald-600" />
                            <span className="text-sm font-bold text-slate-700">Notifications</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-300" />
                        </button>
                        <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group">
                          <div className="flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-slate-400 group-hover:text-emerald-600" />
                            <span className="text-sm font-bold text-slate-700">Privacy & Security</span>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-300" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Member Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Add New Member</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Social Network Directory</p>
                </div>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-xl transition-all shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddMember} className="p-8 space-y-6">
                <div className="flex p-1 bg-slate-100 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setNewMember({ ...newMember, type: 'Manager' })}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                      newMember.type === 'Manager' ? "bg-white text-emerald-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    Manager
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewMember({ ...newMember, type: 'Staff' })}
                    className={cn(
                      "flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                      newMember.type === 'Staff' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    )}
                  >
                    Staff
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. John Doe"
                      value={newMember.name}
                      onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Role</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Head Chef"
                      value={newMember.role}
                      onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                {newMember.type === 'Manager' ? (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Kitchen Name</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Koregaon Park Kitchen"
                      value={newMember.kitchen}
                      onChange={(e) => setNewMember({ ...newMember, kitchen: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assign to Manager</label>
                    <select
                      required
                      value={newMember.managerId}
                      onChange={(e) => setNewMember({ ...newMember, managerId: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    >
                      <option value="">Select a Manager</option>
                      {data.map(m => (
                        <option key={m.id} value={m.id}>{m.name} ({m.kitchen})</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                    <input
                      required
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={newMember.phone}
                      onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                    <input
                      required
                      type="email"
                      placeholder="name@nutri.com"
                      value={newMember.email}
                      onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={cn(
                      "flex-[2] py-4 text-white rounded-2xl font-bold transition-all shadow-lg",
                      newMember.type === 'Manager' ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20" : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/20"
                    )}
                  >
                    Add to Network
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditingProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditingProfile(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Edit Profile</h3>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Customize your public presence</p>
                </div>
                <button 
                  onClick={() => setIsEditingProfile(false)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white rounded-xl transition-all shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleUpdateProfile} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    required
                    type="text"
                    value={editProfileData.name}
                    onChange={(e) => setEditProfileData({ ...editProfileData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Cover Photo URL</label>
                  <input
                    required
                    type="url"
                    value={editProfileData.coverPhoto}
                    onChange={(e) => setEditProfileData({ ...editProfileData, coverPhoto: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bio</label>
                  <textarea
                    required
                    value={editProfileData.bio}
                    onChange={(e) => setEditProfileData({ ...editProfileData, bio: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none h-24"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Link Kitchens</label>
                  <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto p-2 bg-slate-50 rounded-2xl border border-slate-200 custom-scrollbar">
                    {data.map(kitchen => (
                      <label key={kitchen.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-xl transition-all cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editProfileData.linkedKitchens.includes(kitchen.id)}
                          onChange={(e) => {
                            const newLinked = e.target.checked
                              ? [...editProfileData.linkedKitchens, kitchen.id]
                              : editProfileData.linkedKitchens.filter(id => id !== kitchen.id);
                            setEditProfileData({ ...editProfileData, linkedKitchens: newLinked });
                          }}
                          className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <span className="text-xs font-bold text-slate-700">{kitchen.kitchen}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                    <input
                      required
                      type="tel"
                      value={editProfileData.phone}
                      onChange={(e) => setEditProfileData({ ...editProfileData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email</label>
                    <input
                      required
                      type="email"
                      value={editProfileData.email}
                      onChange={(e) => setEditProfileData({ ...editProfileData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedPerson && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPerson(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className={cn(
                "h-32 relative",
                selectedPerson.type === 'Manager' ? "bg-emerald-600" : "bg-blue-600"
              )}>
                <button 
                  onClick={() => setSelectedPerson(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-xl text-white transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-8 pb-8 -mt-12">
                <div className="flex items-end justify-between mb-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-[2rem] border-4 border-white shadow-xl overflow-hidden bg-white">
                      <img src={selectedPerson.avatar} alt={selectedPerson.name} className="w-full h-full object-cover" />
                    </div>
                    {selectedPerson.status === 'online' && (
                      <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-4 border-white rounded-full" />
                    )}
                  </div>
                  <div className="flex gap-2 mb-2">
                    <a 
                      href={`tel:${selectedPerson.phone}`}
                      className={cn(
                        "p-3 text-white rounded-2xl transition-all shadow-lg",
                        selectedPerson.type === 'Manager' ? "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20" : "bg-blue-600 hover:bg-blue-700 shadow-blue-600/20"
                      )}
                    >
                      <Phone className="w-5 h-5" />
                    </a>
                    <button 
                      onClick={() => {
                        const existingChat = chats.find(c => c.participant.name === selectedPerson.name);
                        if (existingChat) {
                          setActiveChat(existingChat);
                        } else {
                          const newChat: Chat = {
                            id: `c${Date.now()}`,
                            participant: {
                              id: `p${Date.now()}`,
                              name: selectedPerson.name,
                              avatar: selectedPerson.avatar,
                              status: selectedPerson.status
                            },
                            lastMessage: '',
                            timestamp: 'Just now',
                            unread: 0,
                            messages: []
                          };
                          setChats([newChat, ...chats]);
                          setActiveChat(newChat);
                        }
                        setActiveTab('messages');
                        setSelectedPerson(null);
                      }}
                      className="p-3 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-all"
                    >
                      <MessageSquare className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 tracking-tight">{selectedPerson.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        {isEditingRole ? (
                          <div className="flex items-center gap-2">
                            <input 
                              type="text"
                              value={tempRole}
                              onChange={(e) => setTempRole(e.target.value)}
                              className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                              autoFocus
                            />
                            <button 
                              onClick={() => {
                                handleUpdateMemberRole(selectedPerson.id, tempRole);
                                setSelectedPerson({ ...selectedPerson, role: tempRole });
                                setIsEditingRole(false);
                              }}
                              className="p-1.5 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-all"
                            >
                              <Check className="w-3 h-3" />
                            </button>
                            <button 
                              onClick={() => setIsEditingRole(false)}
                              className="p-1.5 bg-slate-100 text-slate-400 rounded-lg hover:bg-slate-200 transition-all"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <p className={cn(
                              "text-sm font-bold uppercase tracking-widest",
                              selectedPerson.type === 'Manager' ? "text-emerald-600" : "text-blue-600"
                            )}>{selectedPerson.role} • {selectedPerson.kitchen}</p>
                            <button 
                              onClick={() => {
                                setTempRole(selectedPerson.role);
                                setIsEditingRole(true);
                              }}
                              className="p-1 text-slate-400 hover:text-slate-600 transition-all"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDeleteMember(selectedPerson.id)}
                      className="p-3 text-rose-500 hover:bg-rose-50 rounded-2xl transition-all"
                      title="Delete Member"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                      <div className="flex items-center gap-2">
                        <div className={cn(
                          "w-2 h-2 rounded-full",
                          selectedPerson.status === 'online' ? "bg-emerald-500" : "bg-slate-300"
                        )} />
                        <span className="text-xs font-bold text-slate-700 capitalize">{selectedPerson.status}</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Connection</p>
                      <div className="flex items-center gap-2">
                        {connectedUserIds.includes(selectedPerson.id) ? (
                          <>
                            <UserCheck className="w-3 h-3 text-emerald-600" />
                            <span className="text-xs font-bold text-emerald-600">Connected</span>
                          </>
                        ) : sentRequestIds.includes(selectedPerson.id) ? (
                          <>
                            <MoreVertical className="w-3 h-3 text-amber-600" />
                            <span className="text-xs font-bold text-amber-600">Pending</span>
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-3 h-3 text-slate-400" />
                            <span className="text-xs font-bold text-slate-400">Not Connected</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {!connectedUserIds.includes(selectedPerson.id) && !sentRequestIds.includes(selectedPerson.id) && (
                    <button 
                      onClick={() => handleSendRequest(selectedPerson.id)}
                      className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2"
                    >
                      <UserPlus className="w-5 h-5" />
                      Send Connection Request
                    </button>
                  )}

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Contact Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-600">{selectedPerson.email}</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-2xl">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium text-slate-600">{selectedPerson.phone}</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedPerson(null)}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all mt-4"
                  >
                    Close Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {memberToDelete && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMemberToDelete(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-[2rem] shadow-2xl p-8 text-center"
            >
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">Remove Member?</h3>
              <p className="text-sm text-slate-500 font-medium mb-8">
                Are you sure you want to remove this member? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setMemberToDelete(null)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-3 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
