import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { 
  Users, 
  Building, 
  Leaf, 
  ShoppingBag, 
  Briefcase, 
  TrendingUp,
  MessageCircle,
  Heart,
  Share2,
  MoreHorizontal,
  Plus,
  Search,
  Filter,
  Globe,
  Target,
  Zap,
  Star,
  Crown,
  Award,
  Badge,
  Shield,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Link,
  Mail,
  Phone,
  Calendar,
  Clock,
  MapPin,
  BarChart3,
  PieChart,
  LineChart,
  Activity,
  Eye,
  EyeOff,
  Settings,
  Bell,
  Home,
  User,
  BookOpen,
  Video,
  Settings as SettingsIcon,
  Phone as PhoneIcon,
  Video as VideoIcon,
  Plus as PlusIcon,
  Send as SendIcon,
  Image as ImageIcon,
  Smile as SmileIcon,
  Building as BuildingIcon,
  Pizza as PizzaIcon,
  Trees as TreesIcon,
  Heart as HeartIcon,
  Play as PlayIcon,
  Zap as ZapIcon,
  MapPin as MapPinIcon,
  ThumbsUp as ThumbsUpIcon,
  MessageCircle as MessageCircleIcon,
  Share2 as Share2Icon,
  Bookmark as BookmarkIcon,
  MoreHorizontal as MoreHorizontalIcon,
  Popcorn as PopcornIcon,
  Sparkles as SparklesIcon,
  BarChart3 as BarChart3Icon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Globe as GlobeIcon,
  Home as HomeIcon,
  BookOpen as BookOpenIcon,
  Video as VideoIcon2,
  User as UserIcon,
  Settings as SettingsIcon2,
  Phone as PhoneIcon2,
  Video as VideoIcon3,
  Plus as PlusIcon2,
  Send as SendIcon2,
  Image as ImageIcon2,
  Smile as SmileIcon2,
  Building as BuildingIcon2,
  Pizza as PizzaIcon2,
  Trees as TreesIcon2,
  Heart as HeartIcon2,
  Play as PlayIcon2,
  Zap as ZapIcon2,
  MapPin as MapPinIcon2,
  ThumbsUp as ThumbsUpIcon2,
  MessageCircle as MessageCircleIcon2,
  Share2 as Share2Icon2,
  Bookmark as BookmarkIcon2,
  MoreHorizontal as MoreHorizontalIcon2,
  Popcorn as PopcornIcon2,
  Sparkles as SparklesIcon2,
  BarChart3 as BarChart3Icon2,
  TrendingUp as TrendingUpIcon2,
  Users as UsersIcon2,
  Cloud as CloudIcon,
  Train as TrainIcon,
  Pizza as PizzaIcon3,
  Zap as ZapIcon3,
  Heart as HeartIcon3,
  Star as StarIcon,
  Crown as CrownIcon,
  Search as SearchIcon,
  Bell as BellIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  ThumbsUp,
  Bookmark
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactFlow, { 
  Node, 
  Edge, 
  Controls, 
  Background, 
  MiniMap,
  Connection,
  addEdge,
  useNodesState,
  useEdgesState
} from 'reactflow';
import 'reactflow/dist/style.css';

const CommunityDetails = () => {
  const navigate = useNavigate();
  const { communityId } = useParams();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'members' | 'flowchart'>('posts');
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<number>>(new Set());

  // Community data based on ID
  const getCommunityData = (id: string) => {
    const communities = {
      "tech-startup": {
        id: "tech-startup",
        name: "Indian Tech Startup",
        description: "Connecting innovators, entrepreneurs, and tech enthusiasts across India",
        members: "12.5K",
        posts: "2.3K",
        image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Technology",
        color: "bg-blue-600",
        icon: <Zap className="w-6 h-6" />,
        tags: ["#StartupIndia", "#Tech", "#Innovation", "#Bengaluru"],
        memberCount: 12500,
        postCount: 2300
      },
      "farmers": {
        id: "farmers",
        name: "Indian Farmers Network",
        description: "Supporting farmers with modern agricultural practices and market access",
        members: "45.2K",
        posts: "8.7K",
        image: "https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Agriculture",
        color: "bg-green-600",
        icon: <Leaf className="w-6 h-6" />,
        tags: ["#Farmers", "#Agriculture", "#Organic", "#RuralIndia"],
        memberCount: 45200,
        postCount: 8700
      },
      "retailers": {
        id: "retailers",
        name: "Retail Business Community",
        description: "Empowering retailers with digital transformation and business growth",
        members: "28.9K",
        posts: "5.1K",
        image: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Retail",
        color: "bg-orange-600",
        icon: <ShoppingBag className="w-6 h-6" />,
        tags: ["#Retail", "#Business", "#Digital", "#Ecommerce"],
        memberCount: 28900,
        postCount: 5100
      },
      "businessmen": {
        id: "businessmen",
        name: "Business Leaders Network",
        description: "Connecting business leaders, CEOs, and entrepreneurs for collaboration",
        members: "15.7K",
        posts: "3.2K",
        image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800",
        category: "Business",
        color: "bg-purple-600",
        icon: <Briefcase className="w-6 h-6" />,
        tags: ["#Business", "#Leadership", "#Networking", "#Growth"],
        memberCount: 15700,
        postCount: 3200
      }
    };
    return communities[id as keyof typeof communities] || communities["tech-startup"];
  };

  const community = getCommunityData(communityId || "tech-startup");

  // Sample posts for the community
  const communityPosts = [
    {
      id: 1,
      author: "Rahul Sharma",
      avatar: "R",
      time: "2 hours ago",
      content: "Just launched our new AI-powered solution for Indian SMEs! Excited to see how this will transform business operations across the country. #AI #StartupIndia #Innovation",
      likes: 45,
      comments: 12,
      shares: 8,
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 2,
      author: "Priya Patel",
      avatar: "P",
      time: "5 hours ago",
      content: "Great discussion on digital transformation at today's meetup! The insights shared by industry leaders were invaluable. Looking forward to the next session.",
      likes: 32,
      comments: 8,
      shares: 5,
      image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 3,
      author: "Arjun Singh",
      avatar: "A",
      time: "1 day ago",
      content: "Building sustainable tech solutions for India's future. The potential for innovation in our country is limitless! #TechForGood #SustainableTech",
      likes: 67,
      comments: 15,
      shares: 12,
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  // Sample members
  const communityMembers = [
    { id: 1, name: "Rahul Sharma", role: "Founder", avatar: "R", online: true, joined: "2 years ago" },
    { id: 2, name: "Priya Patel", role: "Tech Lead", avatar: "P", online: true, joined: "1 year ago" },
    { id: 3, name: "Arjun Singh", role: "Developer", avatar: "A", online: false, joined: "8 months ago" },
    { id: 4, name: "Meera Kumar", role: "Designer", avatar: "M", online: true, joined: "6 months ago" },
    { id: 5, name: "Vikram Malhotra", role: "Product Manager", avatar: "V", online: false, joined: "1 year ago" },
    { id: 6, name: "Aisha Khan", role: "Marketing", avatar: "A", online: true, joined: "3 months ago" }
  ];

  // React Flow nodes and edges for community workflow
  const getCommunityFlowNodes = (communityType: string): Node[] => {
    const baseNodes = [
      {
        id: '1',
        type: 'input',
        data: { label: 'Join Community' },
        position: { x: 250, y: 0 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #3b82f6',
          borderRadius: '8px',
          padding: '10px'
        }
      },
      {
        id: '2',
        data: { label: 'Complete Profile' },
        position: { x: 100, y: 100 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #10b981',
          borderRadius: '8px',
          padding: '10px'
        }
      },
      {
        id: '3',
        data: { label: 'Connect with Members' },
        position: { x: 400, y: 100 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #f59e0b',
          borderRadius: '8px',
          padding: '10px'
        }
      },
      {
        id: '4',
        data: { label: 'Share Knowledge' },
        position: { x: 100, y: 200 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #8b5cf6',
          borderRadius: '8px',
          padding: '10px'
        }
      },
      {
        id: '5',
        data: { label: 'Collaborate on Projects' },
        position: { x: 400, y: 200 },
        style: { 
          background: '#1f2937', 
          color: '#ef4444',
          border: '2px solid #ef4444',
          borderRadius: '8px',
          padding: '10px'
        }
      },
      {
        id: '6',
        type: 'output',
        data: { label: 'Grow Together' },
        position: { x: 250, y: 300 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #06b6d4',
          borderRadius: '8px',
          padding: '10px'
        }
      }
    ];

    // Add community-specific nodes
    if (communityType === "tech-startup") {
      baseNodes.push({
        id: '7',
        data: { label: 'Build MVP' },
        position: { x: 250, y: 150 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #3b82f6',
          borderRadius: '8px',
          padding: '10px'
        }
      });
    } else if (communityType === "farmers") {
      baseNodes.push({
        id: '7',
        data: { label: 'Learn Modern Farming' },
        position: { x: 250, y: 150 },
        style: { 
          background: '#1f2937', 
          color: '#f9fafb', 
          border: '2px solid #10b981',
          borderRadius: '8px',
          padding: '10px'
        }
      });
    }

    return baseNodes;
  };

  const getCommunityFlowEdges = (communityType: string): Edge[] => {
    const baseEdges = [
      { id: 'e1-2', source: '1', target: '2', style: { stroke: '#10b981' } },
      { id: 'e1-3', source: '1', target: '3', style: { stroke: '#f59e0b' } },
      { id: 'e2-4', source: '2', target: '4', style: { stroke: '#8b5cf6' } },
      { id: 'e3-5', source: '3', target: '5', style: { stroke: '#ef4444' } },
      { id: 'e4-6', source: '4', target: '6', style: { stroke: '#06b6d4' } },
      { id: 'e5-6', source: '5', target: '6', style: { stroke: '#06b6d4' } }
    ];

    if (communityType === "tech-startup" || communityType === "farmers") {
      baseEdges.push(
        { id: 'e2-7', source: '2', target: '7', style: { stroke: '#3b82f6' } },
        { id: 'e7-4', source: '7', target: '4', style: { stroke: '#8b5cf6' } }
      );
    }

    return baseEdges;
  };

  const initialNodes = getCommunityFlowNodes(community.id);
  const initialEdges = getCommunityFlowEdges(community.id);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (params: Connection) => setEdges((eds) => addEdge(params, eds));

  const toggleLike = (postId: number) => {
    const newLiked = new Set(likedPosts);
    if (newLiked.has(postId)) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    setLikedPosts(newLiked);
  };

  const toggleBookmark = (postId: number) => {
    const newBookmarked = new Set(bookmarkedPosts);
    if (newBookmarked.has(postId)) {
      newBookmarked.delete(postId);
    } else {
      newBookmarked.add(postId);
    }
    setBookmarkedPosts(newBookmarked);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800 sticky top-0 z-50">
        <div className="w-full px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              {/* Fun ApnaFeed Logo */}
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    🍛
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    🇮🇳
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-purple-400">ApnaFeed</h1>
                  <p className="text-xs text-zinc-400 -mt-1">India's Social Hub</p>
                </div>
              </div>
              
              <nav className="hidden md:flex items-center space-x-6">
                <button 
                  className="text-zinc-400 hover:text-zinc-200 px-2"
                  onClick={() => navigate('/')}
                >
                  Home
                </button>
                <button 
                  className="text-purple-400 border-b-2 border-purple-400 pb-1 px-2"
                  onClick={() => navigate('/communities')}
                >
                  Communities
                </button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2">Watch</button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2">Marketplace</button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2">Groups</button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2 relative">
                  Messenger
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                </button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2 relative">
                  Live
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></div>
                </button>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
                <Search className="w-5 h-5 text-zinc-400" />
              </button>
              <button className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
                <Bell className="w-5 h-5 text-zinc-400" />
              </button>
              <Avatar className="w-8 h-8">
                <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-medium text-sm">
                  Y
                </div>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="flex w-full">
        {/* Left Sidebar */}
        <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-zinc-900 min-h-screen transition-all duration-300 ease-in-out sticky top-16 border-r border-zinc-800`}>
          <div className="p-4">
            {/* Toggle Button */}
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="w-full flex items-center justify-center p-2 hover:bg-zinc-800 rounded-lg transition-colors mb-6"
            >
              {sidebarCollapsed ? <ChevronRightIcon className="w-4 h-4 text-zinc-400" /> : <ChevronLeftIcon className="w-4 h-4 text-zinc-400" />}
            </button>

            {/* Navigation Icons */}
            <nav className="space-y-2 mb-8">
              <button 
                className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300"
                onClick={() => navigate('/')}
              >
                <Home className="w-5 h-5" />
                {!sidebarCollapsed && <span>Home</span>}
              </button>
              <button 
                className="w-full flex items-center space-x-3 p-3 bg-purple-600 rounded-lg text-white"
                onClick={() => navigate('/communities')}
              >
                <BookOpen className="w-5 h-5" />
                {!sidebarCollapsed && <span className="font-medium">Communities</span>}
              </button>
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300">
                <Video className="w-5 h-5" />
                {!sidebarCollapsed && <span>Live</span>}
              </button>
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300">
                <Globe className="w-5 h-5" />
                {!sidebarCollapsed && <span>Regional</span>}
              </button>
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300">
                <User className="w-5 h-5" />
                {!sidebarCollapsed && <span>Profile</span>}
              </button>
              <button className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300">
                <Settings className="w-5 h-5" />
                {!sidebarCollapsed && <span>Settings</span>}
              </button>
            </nav>

            {/* Community Info */}
            {!sidebarCollapsed && (
              <div className="space-y-3 mb-6">
                <h3 className="font-medium text-zinc-100 flex items-center space-x-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span>Community Info</span>
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-300">Members</span>
                    <span className="text-sm text-zinc-100 font-semibold">{community.members}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-300">Posts</span>
                    <span className="text-sm text-zinc-100 font-semibold">{community.posts}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-zinc-800 rounded-lg">
                    <span className="text-sm text-zinc-300">Category</span>
                    <span className="text-sm text-zinc-100 font-semibold">{community.category}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Back Button */}
            <button 
              className="w-full mt-6 p-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors flex items-center justify-center"
              onClick={() => navigate('/communities')}
            >
              <ArrowLeft className="w-5 h-5 text-white" />
              {!sidebarCollapsed && <span className="ml-2 text-white font-medium">Back to Communities</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-zinc-950 p-8">
          {/* Community Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className={`w-16 h-16 rounded-lg ${community.color} flex items-center justify-center text-white shadow-lg`}>
                {community.icon}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-zinc-100 mb-2">{community.name}</h1>
                <p className="text-zinc-400 mb-2">{community.description}</p>
                <div className="flex items-center space-x-4 text-sm text-zinc-400">
                  <span className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{community.members} members</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{community.posts} posts</span>
                  </span>
                  <span className="bg-zinc-800 px-2 py-1 rounded-full text-zinc-400 border border-zinc-700">
                    {community.category}
                  </span>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {community.tags.map((tag, index) => (
                <span key={index} className="text-sm bg-zinc-800 px-3 py-1 rounded-full text-zinc-400 border border-zinc-700">
                  {tag}
                </span>
              ))}
            </div>

            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-zinc-900 border border-zinc-800 rounded-lg p-1">
              <button 
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'posts' 
                    ? 'bg-purple-600 text-white' 
                    : 'text-zinc-400 hover:text-zinc-300'
                }`}
                onClick={() => setActiveTab('posts')}
              >
                Posts
              </button>
              <button 
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'members' 
                    ? 'bg-purple-600 text-white' 
                    : 'text-zinc-400 hover:text-zinc-300'
                }`}
                onClick={() => setActiveTab('members')}
              >
                Members
              </button>
              <button 
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  activeTab === 'flowchart' 
                    ? 'bg-purple-600 text-white' 
                    : 'text-zinc-400 hover:text-zinc-300'
                }`}
                onClick={() => setActiveTab('flowchart')}
              >
                Workflow
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'posts' && (
            <div className="space-y-6">
              {communityPosts.map((post) => (
                <Card key={post.id} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <Avatar className="w-10 h-10">
                          <div className="w-10 h-10 rounded-full bg-zinc-600 flex items-center justify-center text-zinc-100 font-medium">
                            {post.avatar}
                          </div>
                        </Avatar>
                        <div>
                          <h3 className="font-medium text-zinc-100">{post.author}</h3>
                          <p className="text-sm text-zinc-400">{post.time}</p>
                        </div>
                      </div>
                      <button className="text-zinc-400 hover:text-zinc-300 p-2 hover:bg-zinc-800 rounded-lg transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Post Content */}
                    <p className="text-zinc-200 mb-4 leading-relaxed">
                      {post.content}
                    </p>
                    
                    {/* Post Image */}
                    {post.image && (
                      <div className="bg-zinc-800 rounded-lg overflow-hidden mb-4">
                        <img 
                          src={post.image} 
                          alt="Post content"
                          className="w-full h-64 object-cover"
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Post Actions */}
                  <div className="px-4 pb-4">
                    <div className="flex items-center justify-between text-sm text-zinc-400 mb-3">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <ThumbsUp className="w-4 h-4 text-blue-400" />
                          <span>{post.likes}</span>
                        </div>
                        <span>{post.comments} comments</span>
                        <span>{post.shares} shares</span>
                      </div>
                    </div>
                    
                    <div className="flex border-t border-zinc-800 pt-3">
                      <button 
                        onClick={() => toggleLike(post.id)}
                        className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-lg transition-colors ${
                          likedPosts.has(post.id) 
                            ? 'text-red-400 hover:bg-red-500/10' 
                            : 'text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                        <span className="text-sm">Like</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center space-x-2 py-2 text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">Comment</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center space-x-2 py-2 text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors">
                        <Share2 className="w-4 h-4" />
                        <span className="text-sm">Share</span>
                      </button>
                      <button 
                        onClick={() => toggleBookmark(post.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          bookmarkedPosts.has(post.id) 
                            ? 'text-yellow-400 hover:bg-yellow-500/10' 
                            : 'text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarkedPosts.has(post.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'members' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {communityMembers.map((member) => (
                <Card key={member.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <div className="w-12 h-12 rounded-full bg-zinc-600 flex items-center justify-center text-zinc-100 font-medium">
                          {member.avatar}
                        </div>
                      </Avatar>
                      {member.online && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-zinc-900"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-zinc-100">{member.name}</h3>
                      <p className="text-sm text-zinc-400">{member.role}</p>
                      <p className="text-xs text-zinc-500">Joined {member.joined}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1 border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                      <MessageCircle className="w-3 h-3 mr-1" />
                      Message
                    </Button>
                    <Button size="sm" className="flex-1 bg-purple-600 hover:bg-purple-700">
                      <User className="w-3 h-3 mr-1" />
                      View Profile
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'flowchart' && (
            <Card className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-zinc-100 mb-2">Community Workflow</h2>
                <p className="text-zinc-400">How members progress through the {community.name} community</p>
              </div>
              
              <div className="h-96 border border-zinc-800 rounded-lg overflow-hidden">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={onConnect}
                  fitView
                  className="bg-zinc-950"
                >
                  <Background color="#374151" gap={16} />
                  <Controls className="bg-zinc-900 border border-zinc-700 rounded-lg" />
                  <MiniMap 
                    className="bg-zinc-900 border border-zinc-700 rounded-lg"
                    nodeColor="#3b82f6"
                    maskColor="rgba(0, 0, 0, 0.8)"
                  />
                </ReactFlow>
              </div>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
};

export default CommunityDetails;
