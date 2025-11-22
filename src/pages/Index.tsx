import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { 
  TrendingUp, 
  MapPin, 
  Users, 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreHorizontal,
  Camera,
  Video,
  Smile,
  BarChart3,
  Globe,
  Star,
  Bell,
  Search,
  Home,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Target,
  Clock,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Zap,
  Eye,
  EyeOff,
  PieChart,
  LineChart,
  BarChart,
  Calendar,
  Filter,
  Download,
  Bookmark,
  Send,
  Flag,
  Volume2,
  VolumeX,
  Plus,
  Play,
  ThumbsUp,
  BookOpen,
  Grid,
  HelpCircle,
  Image,
  Music,
  Mic,
  Gift,
  Sparkles,
  Coffee,
  Palette,
  Gamepad2,
  Car,
  Plane,
  Ship,
  Train,
  Bus,
  Bike,
  Carrot,
  Apple,
  Pizza,
  IceCream,
  Cake,
  Wine,
  Beer,
  Milk,
  Egg,
  Fish,
  Beef,
  Leaf,
  Flower,
  Trees,
  Mountain,
  Sun,
  Moon,
  Cloud,
  Wind,
  Heart as HeartIcon,
  Star as StarIcon,
  Crown,
  Trophy,
  Medal,
  Award,
  Badge,
  Shield,
  Lock,
  Key,
  Unlock,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon,
  Check,
  X,
  AlertCircle,
  Info,
  HelpCircle as HelpIcon,
  ExternalLink,
  Link,
  Mail,
  Phone,
  MessageSquare,
  Voicemail,
  Video as VideoIcon,
  PhoneCall,
  PhoneOff,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  PhoneForwarded,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  Timer,
  Hourglass,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  CalendarPlus,
  CalendarMinus,
  CalendarRange,
  CalendarSearch,
  CalendarHeart,
  CalendarClock,
  CalendarOff,
  Popcorn,
  Building,
  Flame,
  IndianRupee,
  RotateCcw,
  Sparkles as SparklesIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  BarChart3 as BarChart3Icon,
  Globe as GlobeIcon,
  Home as HomeIcon,
  BookOpen as BookOpenIcon,
  Video as VideoIcon2,
  User as UserIcon,
  Settings as SettingsIcon,
  Phone as PhoneIcon,
  Video as VideoIcon3,
  Plus as PlusIcon,
  Send as SendIcon,
  Image as ImageIcon,
  Smile as SmileIcon,
  Building as BuildingIcon,
  Pizza as PizzaIcon,
  Trees as TreesIcon,
  Heart as HeartIcon2,
  Play as PlayIcon,
  Zap as ZapIcon,
  MapPin as MapPinIcon,
  ThumbsUp as ThumbsUpIcon,
  MessageCircle as MessageCircleIcon,
  Share2 as Share2Icon,
  Bookmark as BookmarkIcon,
  MoreHorizontal as MoreHorizontalIcon,
  Popcorn as PopcornIcon,
  Sparkles as SparklesIcon2,
  BarChart3 as BarChart3Icon2,
  TrendingUp as TrendingUpIcon2,
  Users as UsersIcon2,
  Cloud as CloudIcon,
  Train as TrainIcon,
  Pizza as PizzaIcon2,
  Zap as ZapIcon2,
  Heart as HeartIcon3,
  Star as StarIcon2,
  Crown as CrownIcon,
  Search as SearchIcon,
  Bell as BellIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [bookmarkedPosts, setBookmarkedPosts] = useState<Set<number>>(new Set());

  // Pexels images for feed posts - India specific
  const pexelsImages = {
    family: "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg?auto=compress&cs=tinysrgb&w=800",
    indianCooking: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800",
    bangaloreTech: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    indianFood: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800",
    tech: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    nature: "https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=800"
  };

  // Pexels images for stories - India specific
  const storyImages = {
    tajMahal: "https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=400",
    indianFood: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=400",
    mumbai: "https://images.pexels.com/photos/1483059/pexels-photo-1483059.jpeg?auto=compress&cs=tinysrgb&w=400"
  };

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
                <button className="text-purple-400 border-b-2 border-purple-400 pb-1 px-2">Home</button>
                <button 
                  className="text-zinc-400 hover:text-zinc-200 px-2"
                  onClick={() => navigate('/communities')}
                >
                  Communities
                </button>
                <button className="text-zinc-400 hover:text-zinc-200 px-2">Notification</button>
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
              {sidebarCollapsed ? <ChevronRight className="w-4 h-4 text-zinc-400" /> : <ChevronLeft className="w-4 h-4 text-zinc-400" />}
            </button>

            {/* Navigation Icons */}
            <nav className="space-y-2 mb-8">
              <button className="w-full flex items-center space-x-3 p-3 bg-purple-600 rounded-lg text-white">
                <Home className="w-5 h-5" />
                {!sidebarCollapsed && <span className="font-medium">Home</span>}
              </button>
              <button 
                className="w-full flex items-center space-x-3 p-3 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300"
                onClick={() => navigate('/communities')}
              >
                <BookOpen className="w-5 h-5" />
                {!sidebarCollapsed && <span>Communities</span>}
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

            {/* Wedding Plan Card */}
            {!sidebarCollapsed && (
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg mb-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-white text-xs font-medium">
                      J
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
                      A
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-zinc-100">Jessica's Wedding Plan</h3>
                    <div className="text-xs text-green-400 flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></div>
                      Active Now
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs border-zinc-600 text-zinc-300 hover:bg-zinc-700">
                    <Phone className="w-3 h-3 mr-1" />
                    Call Group
                  </Button>
                  <Button size="sm" className="flex-1 text-xs bg-purple-600 hover:bg-purple-700">
                    <Video className="w-3 h-3 mr-1" />
                    Video Call
                  </Button>
                </div>
              </Card>
            )}

            {/* Online Contacts */}
            {!sidebarCollapsed && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-zinc-100 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span>Online Contacts</span>
                  </h3>
                  <button className="text-zinc-400 hover:text-zinc-300">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-2">
                  {[
                    { name: "Priya Sharma", online: true, icon: <Coffee className="w-3 h-3" /> },
                    { name: "Arjun Singh", online: true, icon: <Music className="w-3 h-3" /> },
                    { name: "Meera Patel", online: false, icon: <Palette className="w-3 h-3" /> },
                    { name: "Rahul Sharma", online: true, icon: <Gamepad2 className="w-3 h-3" /> },
                    { name: "Aisha Khan", online: false, icon: <Car className="w-3 h-3" /> },
                    { name: "Vikram Malhotra", online: true, icon: <Plane className="w-3 h-3" /> },
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2 hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer">
                      <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-zinc-600 flex items-center justify-center text-zinc-100 text-xs font-medium">
                          {contact.name.charAt(0)}
                        </div>
                        {contact.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-zinc-900 flex items-center justify-center">
                            {contact.icon}
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-zinc-300">{contact.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add Button */}
            <button className="w-full mt-6 p-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
              {!sidebarCollapsed && <span className="ml-2 text-white font-medium">Add New</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 bg-zinc-950 flex">
          {/* Feed Content */}
          <div className="flex-1 p-8">
            {/* Create Post */}
            <Card className="p-4 mb-6 bg-zinc-900 border border-zinc-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <Avatar className="w-10 h-10">
                  <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-medium">
                    Y
                  </div>
                </Avatar>
                <div className="flex-1">
                  <input 
                    type="text" 
                    placeholder="What's on your mind, Yash?" 
                    className="w-full px-4 py-3 bg-zinc-800 rounded-lg border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-zinc-100 placeholder-zinc-400"
                  />
                </div>
                <Button className="bg-purple-600 hover:bg-purple-700 rounded-lg px-6">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-zinc-800">
                <div className="flex space-x-4">
                  <button className="flex items-center space-x-2 text-zinc-400 hover:text-purple-300 px-3 py-2 rounded-lg transition-colors">
                    <Video className="w-4 h-4" />
                    <span className="text-sm">Live</span>
                  </button>
                  <button className="flex items-center space-x-2 text-zinc-400 hover:text-purple-300 px-3 py-2 rounded-lg transition-colors">
                    <Image className="w-4 h-4" />
                    <span className="text-sm">Photo</span>
                  </button>
                  <button className="flex items-center space-x-2 text-zinc-400 hover:text-purple-300 px-3 py-2 rounded-lg transition-colors">
                    <Smile className="w-4 h-4" />
                    <span className="text-sm">Feeling</span>
                  </button>
                </div>
              </div>
            </Card>

            {/* Stories Section */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-zinc-100 mb-4">Stories</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "Priya Sharma", image: storyImages.tajMahal, color: "bg-blue-600" },
                  { name: "Raj Malhotra", image: storyImages.indianFood, color: "bg-orange-600" },
                  { name: "Aisha Patel", image: storyImages.mumbai, color: "bg-green-600" },
                ].map((story, index) => (
                  <div key={index} className="relative bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                    {/* Image Container */}
                    <div className="w-full h-48 relative">
                      <img 
                        src={story.image} 
                        alt={story.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          target.nextElementSibling!.classList.remove('hidden');
                        }}
                      />
                      {/* Fallback background if image fails to load */}
                      <div className={`hidden w-full h-full ${story.color} flex items-center justify-center`}>
                        <Building className="w-8 h-8 text-white" />
                      </div>
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    </div>
                    
                    {/* Avatar */}
                    <div className="absolute -bottom-4 left-4">
                      <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white text-sm font-medium border-4 border-zinc-950 shadow-lg">
                        {story.name.charAt(0)}
                      </div>
                    </div>
                    
                    {/* Name */}
                    <div className="p-4 pt-8">
                      <p className="text-sm font-medium text-zinc-100">{story.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Feed */}
            <div className="space-y-6">
              {[
                {
                  id: 1,
                  name: "Arjun Singh",
                  avatar: "A",
                  time: "45 mins ago",
                  content: "Being a father is sometimes my hardest but always my most rewarding job. Happy Father's Day to all dads out there! 👨‍👧‍👦 #FathersDay #India",
                  media: { type: "image", image: pexelsImages.family },
                  likes: 4,
                  comments: 2,
                  shares: 1,
                  engagement: 68,
                  regionalData: { users: "450K", growth: "+18%" },
                  language: "Hindi"
                },
                {
                  id: 2,
                  name: "Meera Patel",
                  avatar: "M",
                  time: "June 21, 12:45 pm",
                  content: "Making homemade biryani with @Priya today! 🍽️ Nothing beats the aroma of Indian spices in the kitchen #IndianCooking #Biryani #HomeCooking",
                  media: { type: "video", image: pexelsImages.indianCooking },
                  likes: 12,
                  comments: 5,
                  shares: 2,
                  engagement: 72,
                  regionalData: { users: "380K", growth: "+12%" },
                  language: "English"
                },
                {
                  id: 3,
                  name: "Rahul Sharma",
                  avatar: "R",
                  time: "2 hours ago",
                  content: "Just launched our new AI startup in Bengaluru! 🚀 Excited to build solutions for India's digital transformation. #StartupIndia #AI #BengaluruTech",
                  media: { type: "image", image: pexelsImages.bangaloreTech },
                  likes: 23,
                  comments: 8,
                  shares: 4,
                  engagement: 85,
                  regionalData: { users: "320K", growth: "+25%" },
                  language: "English"
                }
              ].map((post, index) => (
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
                          <h3 className="font-medium text-zinc-100">{post.name}</h3>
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
                    
                    {/* Media Content */}
                    <div className="bg-zinc-800 rounded-lg overflow-hidden mb-4">
                      <div className="relative">
                        <img 
                          src={post.media.image} 
                          alt="Post content"
                          className="w-full h-64 object-cover"
                        />
                        {post.media.type === 'video' && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                              <Play className="w-8 h-8 text-white ml-1" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Regional Data */}
                    <div className="bg-zinc-800 rounded-lg p-3 mb-4 border border-zinc-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-purple-400" />
                          <span className="text-sm text-zinc-300">Regional Users: {post.regionalData.users}</span>
                        </div>
                        <span className="text-sm text-green-400 font-medium">{post.regionalData.growth}</span>
                      </div>
                    </div>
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
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-zinc-800 px-2 py-1 rounded-full border border-zinc-700">{post.language}</span>
                        <span className="text-xs text-green-400">{post.engagement}% engagement</span>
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
          </div>

          {/* Right Sidebar */}
          <aside className="w-80 bg-zinc-900 border-l border-zinc-800 p-6 sticky top-16 h-fit">
            <div className="space-y-6">
              {/* Pop Corn Card */}
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg">
                <h3 className="font-semibold text-zinc-100 mb-2">Pop Corn</h3>
                <p className="text-sm text-zinc-300 mb-3">Start watching with friends & family.</p>
                <div className="bg-zinc-700 rounded-lg p-3 mb-3 flex items-center justify-center">
                  <Popcorn className="w-16 h-16 text-orange-400" />
                </div>
                <Button className="w-full bg-orange-600 hover:bg-orange-700 rounded-lg mb-3">
                  Watch Now
                </Button>
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-zinc-600 border border-zinc-500"></div>
                    ))}
                  </div>
                  <span className="text-xs text-zinc-400">35 friends watching now</span>
                </div>
              </Card>

              {/* Events Card */}
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg">
                <h3 className="font-semibold text-zinc-100 mb-2">Events</h3>
                <p className="text-sm text-zinc-300 mb-3">Join events near you for free</p>
                <div className="bg-zinc-700 rounded-lg p-3 mb-3 flex items-center justify-center">
                  <Sparkles className="w-16 h-16 text-blue-400" />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg mb-3">
                  Explore All
                </Button>
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-1">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-6 h-6 rounded-full bg-zinc-600 border border-zinc-500"></div>
                    ))}
                  </div>
                  <span className="text-xs text-zinc-400">14 friends going</span>
                </div>
              </Card>

              {/* Platform Stats */}
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg">
                <h3 className="font-semibold text-zinc-100 mb-4 flex items-center">
                  <BarChart3 className="w-5 h-5 text-purple-400 mr-2" />
                  Platform Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-zinc-700 rounded-lg">
                    <span className="text-sm text-zinc-300">Active Users</span>
                    <span className="text-sm text-zinc-100 font-semibold">2.4M</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-700 rounded-lg">
                    <span className="text-sm text-zinc-300">Live Streams</span>
                    <span className="text-sm text-zinc-100 font-semibold">1.2K</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-700 rounded-lg">
                    <span className="text-sm text-zinc-300">Avg Engagement</span>
                    <span className="text-sm text-green-400 font-semibold">68%</span>
                  </div>
                </div>
              </Card>

              {/* Trending Topics */}
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg">
                <h3 className="font-semibold text-zinc-100 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 text-orange-400 mr-2" />
                  Trending
                </h3>
                <div className="space-y-3">
                  {[
                    { tag: "#MumbaiRains", posts: "2.4K", trend: "rising", icon: <Cloud className="w-3 h-3" /> },
                    { tag: "#DelhiMetro", posts: "1.8K", trend: "stable", icon: <Train className="w-3 h-3" /> },
                    { tag: "#KeralaFood", posts: "1.2K", trend: "rising", icon: <Pizza className="w-3 h-3" /> },
                    { tag: "#BengaluruTech", posts: "3.1K", trend: "rising", icon: <Zap className="w-3 h-3" /> },
                    { tag: "#TajMahal", posts: "1.5K", trend: "rising", icon: <Building className="w-3 h-3" /> },
                    { tag: "#IndianCricket", posts: "4.2K", trend: "rising", icon: <Activity className="w-3 h-3" /> },
                  ].map((trend, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-zinc-700 rounded-lg transition-colors cursor-pointer">
                      <div className="flex items-center space-x-2">
                        <span className="text-orange-400">{trend.icon}</span>
                        <span className="text-sm text-zinc-300">{trend.tag}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-zinc-400">{trend.posts}</span>
                        <TrendingUp className={`w-3 h-3 ${
                          trend.trend === 'rising' ? 'text-red-400' : 'text-blue-400'
                        }`} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Who to Follow */}
              <Card className="p-4 bg-zinc-800 border border-zinc-700 rounded-lg">
                <h3 className="font-semibold text-zinc-100 mb-4 flex items-center">
                  <Users className="w-5 h-5 text-green-400 mr-2" />
                  Who to Follow
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Arjun Singh", avatar: "A", icon: <HeartIcon className="w-3 h-3 text-red-400" /> },
                    { name: "Priya Sharma", avatar: "P", icon: <StarIcon className="w-3 h-3 text-yellow-400" /> },
                    { name: "Rahul Sharma", avatar: "R", icon: <Crown className="w-3 h-3 text-purple-400" /> },
                  ].map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 hover:bg-zinc-700 rounded-lg transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-600 flex items-center justify-center text-zinc-100 text-xs font-medium">
                          {user.avatar}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-zinc-300">{user.name}</span>
                          {user.icon}
                        </div>
                      </div>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 rounded-lg text-xs">
                        Follow
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Footer Links */}
              <div className="text-xs text-zinc-400 space-y-1">
                <div className="flex flex-wrap gap-2">
                  <span className="hover:text-zinc-300 cursor-pointer">Privacy</span>
                  <span>•</span>
                  <span className="hover:text-zinc-300 cursor-pointer">Terms</span>
                  <span>•</span>
                  <span className="hover:text-zinc-300 cursor-pointer">Advertising</span>
                  <span>•</span>
                  <span className="hover:text-zinc-300 cursor-pointer">Ad Choices</span>
                  <span>•</span>
                  <span className="hover:text-zinc-300 cursor-pointer">Cookies</span>
                  <span>•</span>
                  <span className="hover:text-zinc-300 cursor-pointer">More</span>
                </div>
                <p>ApnaFeed © 2024</p>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
};

export default Index;



