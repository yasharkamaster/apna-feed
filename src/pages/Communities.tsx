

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
  ThumbsUp
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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

const Communities = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [showFlowChart, setShowFlowChart] = useState(false);

  // Pexels images for communities
  const communityImages = {
    techStartup: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    farmers: "https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=800",
    retailers: "https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800",
    businessmen: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800"
  };

  // Communities data
  const communities = [
    {
      id: "tech-startup",
      name: "Indian Tech Startup",
      description: "Connecting innovators, entrepreneurs, and tech enthusiasts across India",
      members: "12.5K",
      posts: "2.3K",
      image: communityImages.techStartup,
      category: "Technology",
      color: "bg-blue-600",
      icon: <Zap className="w-6 h-6" />,
      tags: ["#StartupIndia", "#Tech", "#Innovation", "#Bengaluru"]
    },
    {
      id: "farmers",
      name: "Indian Farmers Network",
      description: "Supporting farmers with modern agricultural practices and market access",
      members: "45.2K",
      posts: "8.7K",
      image: communityImages.farmers,
      category: "Agriculture",
      color: "bg-green-600",
      icon: <Leaf className="w-6 h-6" />,
      tags: ["#Farmers", "#Agriculture", "#Organic", "#RuralIndia"]
    },
    {
      id: "retailers",
      name: "Retail Business Community",
      description: "Empowering retailers with digital transformation and business growth",
      members: "28.9K",
      posts: "5.1K",
      image: communityImages.retailers,
      category: "Retail",
      color: "bg-orange-600",
      icon: <ShoppingBag className="w-6 h-6" />,
      tags: ["#Retail", "#Business", "#Digital", "#Ecommerce"]
    },
    {
      id: "businessmen",
      name: "Business Leaders Network",
      description: "Connecting business leaders, CEOs, and entrepreneurs for collaboration",
      members: "15.7K",
      posts: "3.2K",
      image: communityImages.businessmen,
      category: "Business",
      color: "bg-purple-600",
      icon: <Briefcase className="w-6 h-6" />,
      tags: ["#Business", "#Leadership", "#Networking", "#Growth"]
    }
  ];

  // React Flow nodes and edges for cooperative society flow
  const initialNodes: Node[] = [
    {
      id: '1',
      type: 'input',
      data: { label: 'Community Formation' },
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
      data: { label: 'Member Registration' },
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
      data: { label: 'Resource Pooling' },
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
      data: { label: 'Skill Development' },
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
      data: { label: 'Market Access' },
      position: { x: 400, y: 200 },
      style: { 
        background: '#1f2937', 
        color: '#f9fafb', 
        border: '2px solid #ef4444',
        borderRadius: '8px',
        padding: '10px'
      }
    },
    {
      id: '6',
      type: 'output',
      data: { label: 'Collective Growth' },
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

  const initialEdges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', style: { stroke: '#10b981' } },
    { id: 'e1-3', source: '1', target: '3', style: { stroke: '#f59e0b' } },
    { id: 'e2-4', source: '2', target: '4', style: { stroke: '#8b5cf6' } },
    { id: 'e3-5', source: '3', target: '5', style: { stroke: '#ef4444' } },
    { id: 'e4-6', source: '4', target: '6', style: { stroke: '#06b6d4' } },
    { id: 'e5-6', source: '5', target: '6', style: { stroke: '#06b6d4' } }
  ];

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (params: Connection) => setEdges((eds) => addEdge(params, eds));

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
                <button className="text-purple-400 border-b-2 border-purple-400 pb-1 px-2">Communities</button>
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
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-600 rounded-lg text-white">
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

            {/* Community Categories */}
            {!sidebarCollapsed && (
              <div className="space-y-3 mb-6">
                <h3 className="font-medium text-zinc-100 flex items-center space-x-2">
                  <Target className="w-4 h-4 text-purple-400" />
                  <span>Categories</span>
                </h3>
                <div className="space-y-2">
                  {[
                    { name: "Technology", count: "15", color: "bg-blue-600" },
                    { name: "Agriculture", count: "23", color: "bg-green-600" },
                    { name: "Retail", count: "18", color: "bg-orange-600" },
                    { name: "Business", count: "12", color: "bg-purple-600" },
                  ].map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                        <span className="text-sm text-zinc-300">{category.name}</span>
                      </div>
                      <span className="text-xs text-zinc-400">{category.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Button */}
            <button className="w-full mt-6 p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
              {!sidebarCollapsed && <span className="ml-2 text-white font-medium">Create Community</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-zinc-950 p-8">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-zinc-100 mb-2">Communities</h1>
                <p className="text-zinc-400">Connect with like-minded people across India</p>
              </div>
              <div className="flex items-center space-x-4">
                <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Community
                </Button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search communities..." 
                className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-100 placeholder-zinc-400"
              />
            </div>
          </div>

          {/* Communities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {communities.map((community) => (
              <Card key={community.id} className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-zinc-700 transition-colors">
                {/* Community Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={community.image} 
                    alt={community.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <div className={`w-12 h-12 rounded-lg ${community.color} flex items-center justify-center text-white shadow-lg`}>
                      {community.icon}
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-xs">
                      Join
                    </Button>
                  </div>
                </div>

                {/* Community Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-semibold text-zinc-100">{community.name}</h3>
                    <span className="text-xs bg-zinc-800 px-2 py-1 rounded-full text-zinc-400 border border-zinc-700">
                      {community.category}
                    </span>
                  </div>
                  
                  <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                    {community.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-zinc-400">
                      <span className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{community.members}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{community.posts}</span>
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {community.tags.map((tag, index) => (
                      <span key={index} className="text-xs bg-zinc-800 px-2 py-1 rounded-full text-zinc-400 border border-zinc-700">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                      onClick={() => navigate(`/communities/${community.id}`)}
                    >
                      View Details
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-purple-600 hover:bg-purple-700"
                    >
                      Join Community
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Cooperative Society Flow Chart */}
          <Card className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-zinc-100 mb-2">Cooperative Society Flow</h2>
                <p className="text-zinc-400">How communities work together for collective growth</p>
              </div>
              <Button 
                variant="outline" 
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                onClick={() => setShowFlowChart(!showFlowChart)}
              >
                {showFlowChart ? <ChevronUp className="w-4 h-4 mr-2" /> : <ChevronDown className="w-4 h-4 mr-2" />}
                {showFlowChart ? 'Hide' : 'Show'} Flow Chart
              </Button>
            </div>

            {showFlowChart && (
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
            )}
          </Card>

          {/* Community Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Total Communities", value: "68", icon: <Users className="w-6 h-6 text-blue-400" />, color: "bg-blue-600/20" },
              { title: "Active Members", value: "125K", icon: <Activity className="w-6 h-6 text-green-400" />, color: "bg-green-600/20" },
              { title: "Monthly Posts", value: "15.2K", icon: <MessageCircle className="w-6 h-6 text-orange-400" />, color: "bg-orange-600/20" },
              { title: "Growth Rate", value: "+23%", icon: <TrendingUp className="w-6 h-6 text-purple-400" />, color: "bg-purple-600/20" },
            ].map((stat, index) => (
              <Card key={index} className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-zinc-400 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-zinc-100">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                    {stat.icon}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Communities;
