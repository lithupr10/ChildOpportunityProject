import React, { useState, useMemo } from "react";
import {
  Sparkles,
  Calendar,
  MapPin,
  User,
  Users,
  Bell,
  Plus,
  Search,
  Trash2,
  Check,
  CalendarDays,
  BookOpen,
  Settings,
  Compass,
  AlertCircle,
  Info,
  Clock,
  LogOut,
  Heart,
  HelpCircle,
  TrendingUp,
  CheckCircle2,
  UserPlus,
  Filter,
  X,
} from "lucide-react";
import {
  Child,
  LibraryActivity,
  Booking,
  ParentNotification,
  DashboardTab,
} from "../types";
import { MOCK_LIBRARY_ACTIVITIES, AVAILABLE_INTERESTS } from "../data";

interface DashboardProps {
  parentEmail: string;
  initialChildrenList: Child[];
  onLogOut: () => void;
}

export default function Dashboard({
  parentEmail,
  initialChildrenList,
  onLogOut,
}: DashboardProps) {
  // Persistent client-side mock backend states
  const [children, setChildren] = useState<Child[]>(initialChildrenList);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "b-1",
      activityId: "act-1",
      childId: "child-1",
      dateTimeAdded: "2026-06-21T10:00:00",
    },
    {
      id: "b-2",
      activityId: "act-2",
      childId: "child-1",
      dateTimeAdded: "2026-06-21T10:15:00",
    },
  ]);
  const [notifications, setNotifications] = useState<ParentNotification[]>([
    {
      id: "n-1",
      type: "upcoming_event",
      title: "Reminder: Story Time tomorrow!",
      message:
        "Story Time Adventure starts tomorrow at 10:00 AM at the Central Library.",
      timestamp: "1 hour ago",
      read: false,
    },
    {
      id: "n-2",
      type: "booking_success",
      title: "Successful Reservation",
      message: "Alex has been registered for the Little Scientists Workshop.",
      timestamp: "3 hours ago",
      read: true,
    },
  ]);

  const [activeTab, setActiveTab] = useState<DashboardTab>("dashboard");

  // Filtering states for the Discover tab
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAgeFilters, setSelectedAgeFilters] = useState<string[]>([]);
  const [selectedCategoryFilters, setSelectedCategoryFilters] = useState<
    string[]
  >([]);
  const [maxDistance, setMaxDistance] = useState<number>(3.0);

  // Add Child Modal States
  const [isAddChildOpen, setIsAddChildOpen] = useState(false);
  const [newChildName, setNewChildName] = useState("");
  const [newChildAge, setNewChildAge] = useState<number>(6);
  const [newChildInterests, setNewChildInterests] = useState<string[]>([]);
  const [newChildPhoto, setNewChildPhoto] = useState("");

  // Celebrating booking animation states
  const [bookedActivityName, setBookedActivityName] = useState("");
  const [showCelebration, setShowCelebration] = useState(false);

  // Quick activity dropdown signups selections per card
  const [signupSelections, setSignupSelections] = useState<
    Record<string, string[]>
  >({});

  // Helper colors mapping
  const AVATAR_COLORS = [
    "bg-indigo-50 border-indigo-100 text-indigo-750",
    "bg-rose-50 border-rose-100 text-rose-750",
    "bg-emerald-50 border-emerald-100 text-emerald-750",
    "bg-amber-50 border-amber-100 text-amber-750",
    "bg-violet-50 border-violet-100 text-violet-750",
  ];

  // Derive Parent Name for Greeting Card
  const parentGreetingName = useMemo(() => {
    if (parentEmail.includes("sarah")) return "Sarah";
    const cleanMail = parentEmail.split("@")[0];
    return cleanMail.charAt(0).toUpperCase() + cleanMail.slice(1);
  }, [parentEmail]);

  // Compute upcoming calendar schedule agenda
  const scheduledBookings = useMemo(() => {
    return bookings
      .map((b) => {
        const act = MOCK_LIBRARY_ACTIVITIES.find((a) => a.id === b.activityId);
        const child = children.find((c) => c.id === b.childId);
        return { booking: b, activity: act, child };
      })
      .filter((x) => x.activity !== undefined && x.child !== undefined);
  }, [bookings, children]);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.read).length;
  }, [notifications]);

  // Filters listing logic
  const filteredActivities = useMemo(() => {
    return MOCK_LIBRARY_ACTIVITIES.filter((act) => {
      const matchQuery =
        act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.libraryName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchAge =
        selectedAgeFilters.length === 0 ||
        selectedAgeFilters.includes(act.ageGroup);

      const matchCategory =
        selectedCategoryFilters.length === 0 ||
        selectedCategoryFilters.includes(act.category);

      const matchDistance = act.distance <= maxDistance;

      return matchQuery && matchAge && matchCategory && matchDistance;
    });
  }, [searchQuery, selectedAgeFilters, selectedCategoryFilters, maxDistance]);

  // Booking handlers
  const handleToggleSelection = (activityId: string, childId: string) => {
    const list = signupSelections[activityId] || [];
    if (list.includes(childId)) {
      setSignupSelections({
        ...signupSelections,
        [activityId]: list.filter((id) => id !== childId),
      });
    } else {
      setSignupSelections({
        ...signupSelections,
        [activityId]: [...list, childId],
      });
    }
  };

  const handleBookEvent = (activity: LibraryActivity) => {
    const kidIds = signupSelections[activity.id] || [];
    if (kidIds.length === 0) {
      alert("Please select at least one child to book on their calendar!");
      return;
    }

    const newBookings: Booking[] = [];
    const successfulKidNames: string[] = [];

    kidIds.forEach((id) => {
      const alreadyBooked = bookings.some(
        (b) => b.activityId === activity.id && b.childId === id,
      );
      if (!alreadyBooked) {
        newBookings.push({
          id: `b-${Date.now()}-${id}`,
          activityId: activity.id,
          childId: id,
          dateTimeAdded: new Date().toISOString(),
        });
        const ch = children.find((c) => c.id === id);
        if (ch) successfulKidNames.push(ch.name);
      }
    });

    if (newBookings.length > 0) {
      setBookings([...bookings, ...newBookings]);
      setSignupSelections({ ...signupSelections, [activity.id]: [] });

      // Fire celebration modal
      setBookedActivityName(activity.title);
      setShowCelebration(true);

      // Add parent system notification
      const kidsString = successfulKidNames.join(" & ");
      const newNotif: ParentNotification = {
        id: `n-${Date.now()}`,
        type: "booking_success",
        title: "New Event Scheduled!",
        message: `${kidsString} successfully scheduled for "${activity.title}". Event saved in My Calendar.`,
        timestamp: "Just now",
        read: false,
      };
      setNotifications([newNotif, ...notifications]);
    } else {
      alert("These children are already scheduled for this activity!");
    }
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(bookings.filter((b) => b.id !== bookingId));
  };

  const handleAddChildProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChildName.trim()) return;

    const randomIndex = Math.floor(Math.random() * AVATAR_COLORS.length);
    const selectedColor = AVATAR_COLORS[randomIndex];

    // Child photos preset list if empty
    const defaultPhoto =
      newChildAge <= 6
        ? "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&q=80&w=150&h=150"
        : "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150";

    const childObj: Child = {
      id: `child-${Date.now()}`,
      name: newChildName,
      age: newChildAge,
      interests: newChildInterests.length > 0 ? newChildInterests : ["Reading"],
      avatarColor: selectedColor,
      photoUrl: newChildPhoto || defaultPhoto,
    };

    setChildren([...children, childObj]);

    // System notification
    setNotifications([
      {
        id: `n-${Date.now()}`,
        type: "booking_success",
        title: "New Profile Configured",
        message: `Welcome ${newChildName}! Recommended workshops for matching tags have been compiled.`,
        timestamp: "Just now",
        read: false,
      },
      ...notifications,
    ]);

    // Reset fields
    setNewChildName("");
    setNewChildAge(6);
    setNewChildInterests([]);
    setNewChildPhoto("");
    setIsAddChildOpen(false);
  };

  const handleToggleNewInterest = (interest: string) => {
    if (newChildInterests.includes(interest)) {
      setNewChildInterests(newChildInterests.filter((i) => i !== interest));
    } else {
      setNewChildInterests([...newChildInterests, interest]);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans"
      id="dashboard-wrapper"
    >
      {/* HEADER BAR */}
      <header
        className="bg-white border-b border-slate-100 px-4 sm:px-8 py-3.5 sticky top-0 z-30 shadow-xs"
        id="nav-header"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo brand */}
          <div className="flex items-center gap-2" id="brand-logo">
            <div className="flex items-center gap-1 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
              <span className="w-2 h-4 bg-blue-500 rounded-full"></span>
              <span className="w-2 h-5 bg-rose-500 rounded-full"></span>
              <span className="w-2 h-4 bg-yellow-400 rounded-full"></span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-black text-slate-850 tracking-tight">
                Children Opportunity
              </span>
              <span className="text-[10px] text-rose-500 font-extrabold uppercase tracking-wide">
                Project Portal
              </span>
            </div>
          </div>

          {/* User profile controls header */}
          <div className="flex items-center gap-4" id="header-user">
            <button
              id="header-notif-bell"
              onClick={() => setActiveTab("notifications")}
              className="relative p-2 text-slate-450 hover:text-blue-600 hover:bg-slate-50 rounded-xl transition"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
              )}
            </button>

            <div
              className="hidden md:flex items-center gap-3 pl-2 border-l border-slate-150"
              id="header-parent-badge"
            >
              <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-105 flex items-center justify-center font-bold text-blue-700 text-xs">
                {parentGreetingName.charAt(0)}
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xs font-bold text-slate-800">
                  {parentGreetingName} Johnson
                </span>
                <span className="text-[9px] text-slate-400 font-bold">
                  {parentEmail}
                </span>
              </div>
            </div>

            <button
              id="header-logout-btn"
              onClick={onLogOut}
              className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition"
              title="Log Out"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* DASHBOARD WORKSPACE GRID */}
      <div
        className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-6 flex-1 grid md:grid-cols-12 gap-6"
        id="dashboard-container"
      >
        {/* LEFT SIDEBAR NAVIGATION (3 of 12 cols) */}
        <aside
          className="col-span-12 md:col-span-3 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-3 md:pb-0"
          id="dashboard-sidebar"
        >
          <div
            className="hidden md:flex flex-col p-4 bg-white border border-slate-100 rounded-2xl mb-4 text-center items-center"
            id="parent-card-sidebar"
          >
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
              alt="Parent Sarah"
              className="w-16 h-16 rounded-full border border-slate-100 object-cover mb-2"
            />
            <h3 className="font-extrabold text-slate-800 text-sm">
              {parentGreetingName} Johnson
            </h3>
            <span className="text-[10px] text-slate-400 font-bold">
              Primary Account Coordinator
            </span>
            <div
              className="mt-3.5 pt-3.5 border-t border-slate-50 w-full grid grid-cols-2 gap-1"
              id="quick-family-stats"
            >
              <div className="text-center">
                <span className="block text-xs font-black text-blue-600">
                  {children.length}
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase">
                  Children
                </span>
              </div>
              <div className="text-center border-l border-slate-100">
                <span className="block text-xs font-black text-rose-500">
                  {bookings.length}
                </span>
                <span className="text-[9px] text-slate-400 font-bold uppercase">
                  Lessons
                </span>
              </div>
            </div>
          </div>

          <button
            id="tab-dashboard"
            onClick={() => setActiveTab("dashboard")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "dashboard"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            <span>My Dashboard</span>
          </button>

          <button
            id="tab-explore"
            onClick={() => setActiveTab("explore")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "explore"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>Discover Activities</span>
          </button>

          <button
            id="tab-calendar"
            onClick={() => setActiveTab("calendar")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "calendar"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <CalendarDays className="w-4 h-4 shrink-0" />
            <span>My Calendar</span>
          </button>

          <button
            id="tab-children"
            onClick={() => setActiveTab("children")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "children"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>My Children ({children.length})</span>
          </button>

          <button
            id="tab-bookings"
            onClick={() => setActiveTab("bookings")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "bookings"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>My Bookings</span>
          </button>

          <button
            id="tab-notifications"
            onClick={() => setActiveTab("notifications")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "notifications"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span>Notifications ({unreadCount})</span>
          </button>

          <button
            id="tab-settings"
            onClick={() => setActiveTab("settings")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "settings"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" />
            <span>Settings</span>
          </button>

          <button
            id="tab-help"
            onClick={() => setActiveTab("help")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer shrink-0 whitespace-nowrap w-full ${
              activeTab === "help"
                ? "bg-blue-600 text-white shadow-sm shadow-blue-150"
                : "text-slate-650 hover:text-blue-600 hover:bg-white"
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Help & Support</span>
          </button>

          {/* Promotional cute alerts banner bottom */}
          <div
            className="hidden md:block mt-6 p-4 bg-gradient-to-tr from-amber-500/10 to-yellow-500/5 rounded-2xl border border-amber-100 text-slate-700"
            id="tip-block"
          >
            <h4 className="text-[10px] font-extrabold uppercase text-amber-800 tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Coordinating Libraries</span>
            </h4>
            <p className="text-[10px] text-slate-600 font-bold mt-1.5 leading-relaxed">
              New lessons and puppet plays are added every Monday morning. Check
              your alerts tab regularly!
            </p>
          </div>
        </aside>

        {/* MAIN PANEL AREA (9 of 12 cols) */}
        <main
          className="col-span-12 md:col-span-9 flex flex-col space-y-6"
          id="dashboard-main-hub"
        >
          {/* TAB 1: MAIN SUMMARY VIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-fade-in" id="view-main-dashboard">
              {/* Parent greeting banner card */}
              <div
                className="bg-gradient-to-r from-blue-600 via-indigo-600 to-rose-500 text-white rounded-3xl p-2 sm:p-4 relative overflow-hidden shadow-xs"
                id="greeting-banner"
              >
                <div className="absolute top-0 right-0 w-44 h-44 bg-white/5 rounded-full blur-2xl -mr-12 -mt-12"></div>
                <div className="relative z-6 max-w-xl">
                  {/* <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2.5 py-1 rounded-full">
                    Parent Workspace
                  </span> */}
                  <h1 className="text-xl font-black tracking-tight mt-3">
                    Hello, {parentGreetingName}!
                  </h1>
                  <p className="text-[12px] text-blue-50/90  mt-2 leading-relaxed whitespace-nowrap ">
                    Coordinate lessons, discover nearby events, and build
                    amazing learning opportunities for your children
                  </p>
                </div>
              </div>

              {/* RECOMMENDED FOR YOU (Mockup exact matches) */}
              <div className="space-y-4" id="recommended">
                <div className="flex justify-between items-center px-1">
                  <div>
                    <h2 className="text-lg font-black text-slate-800 tracking-tight">
                      Recommended Activities
                    </h2>
                    <p className="text-[11px] text-slate-400 font-bold">
                      Matching Alex and Emma's registered interests
                    </p>
                  </div>
                  <button
                    id="recommend-view-all"
                    onClick={() => setActiveTab("explore")}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                  >
                    View All Opportunities
                  </button>
                </div>

                <div
                  className="grid sm:grid-cols-3 gap-4"
                  id="recommended-grid"
                >
                  {MOCK_LIBRARY_ACTIVITIES.slice(0, 3).map((act) => {
                    const selectedList = signupSelections[act.id] || [];
                    const isFullyBooked = children.every((c) =>
                      bookings.some(
                        (b) => b.activityId === act.id && b.childId === c.id,
                      ),
                    );

                    return (
                      <div
                        key={act.id}
                        className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition flex flex-col justify-between overflow-hidden"
                        id={`rec-card-${act.id}`}
                      >
                        <div>
                          <div className="relative h-36 bg-slate-100">
                            <img
                              src={act.imageUrl}
                              alt={act.title}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute top-2.5 left-2.5 text-[9px] font-extrabold uppercase bg-white/95 text-slate-700 px-2.5 py-1 rounded-full shadow-xs">
                              {act.category}
                            </span>
                          </div>

                          <div className="p-4 space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-bold">
                              <span>{act.dateLabel}</span>
                              <span>•</span>
                              <span>{act.time.split(" - ")[0]}</span>
                            </div>
                            <h3 className="font-extrabold text-slate-800 text-sm leading-snug line-clamp-1">
                              {act.title}
                            </h3>
                            <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold">
                              <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                              <span className="truncate">
                                {act.libraryName}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1 pt-1">
                              <span className="bg-rose-50 text-rose-700 font-extrabold text-[9px] px-2 py-0.5 rounded">
                                {act.ageLabel}
                              </span>
                              <span className="bg-blue-50 text-blue-700 font-extrabold text-[9px] px-2 py-0.5 rounded">
                                {act.priceLabel}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Dropdown child selection inside card */}
                        <div className="p-4 border-t border-slate-50 bg-slate-50/40">
                          {isFullyBooked ? (
                            <div className="bg-emerald-50 text-emerald-800 p-2 rounded-lg text-center text-[10px] font-bold flex items-center justify-center gap-1">
                              <Check className="w-3 h-3" /> Scheduled for
                              everyone
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                                <span>Assign children:</span>
                                <span className="text-rose-500">
                                  {act.spotsLeft} spots left
                                </span>
                              </div>
                              <div className="flex gap-1.5">
                                {children.map((kid) => {
                                  const alreadyHasBook = bookings.some(
                                    (b) =>
                                      b.activityId === act.id &&
                                      b.childId === kid.id,
                                  );
                                  const isSelected = selectedList.includes(
                                    kid.id,
                                  );

                                  return (
                                    <button
                                      id={`assign-rec-${kid.id}-act-${act.id}`}
                                      key={kid.id}
                                      disabled={alreadyHasBook}
                                      onClick={() =>
                                        handleToggleSelection(act.id, kid.id)
                                      }
                                      className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer flex-1 text-center ${
                                        alreadyHasBook
                                          ? "bg-emerald-50 border-emerald-100 text-emerald-700 opacity-60 cursor-not-allowed"
                                          : isSelected
                                            ? "bg-blue-600 text-white border-transparent"
                                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100/50"
                                      }`}
                                    >
                                      {kid.name.split(" ")[0]}
                                    </button>
                                  );
                                })}
                              </div>
                              <button
                                id={`book-rec-btn-${act.id}`}
                                onClick={() => handleBookEvent(act)}
                                className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] rounded-lg mt-1 transition cursor-pointer"
                              >
                                Add to Calendar
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* TWO COLUMN SUMMARY: Children & Notifications */}
              <div className="grid sm:grid-cols-12 gap-6" id="dashboard-col2">
                {/* Family children Column (7 of 12 cols) */}
                <div
                  className="sm:col-span-7 bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
                  id="family-summary"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-extrabold text-slate-800 text-sm">
                          Registered Children
                        </h3>
                        <p className="text-[10px] text-slate-400 font-semibold">
                          Active age & preference parameters
                        </p>
                      </div>
                      <button
                        id="open-add-child-modal"
                        onClick={() => setIsAddChildOpen(true)}
                        className="p-1 px-3 bg-blue-50 hover:bg-blue-100 text-blue-700 font-extrabold text-xs rounded-xl flex items-center gap-1 transition"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Child</span>
                      </button>
                    </div>

                    <div className="space-y-3" id="dash-children-list">
                      {children.map((ch) => {
                        const kidBooks = bookings.filter(
                          (b) => b.childId === ch.id,
                        );
                        return (
                          <div
                            key={ch.id}
                            className="p-3.5 bg-slate-50/70 border border-slate-100 rounded-2xl flex items-center justify-between"
                            id={`dash-child-item-${ch.id}`}
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={ch.photoUrl}
                                alt={ch.name}
                                className="w-11 h-11 rounded-full border border-slate-200/50 object-cover"
                              />
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <h4 className="font-extrabold text-slate-805 text-xs">
                                    {ch.name}
                                  </h4>
                                  <span className="text-[9px] bg-indigo-50 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded">
                                    Age {ch.age}
                                  </span>
                                </div>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {ch.interests.slice(0, 3).map((item) => (
                                    <span
                                      key={item}
                                      className="text-[9px] text-slate-450 font-bold bg-white px-1.5 py-0.5 rounded border border-slate-100"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                            <button
                              id={`select-child-tab-${ch.id}`}
                              onClick={() => setActiveTab("children")}
                              className="text-[10px] font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg hover:bg-rose-100 transition shrink-0"
                            >
                              {kidBooks.length} Scheduled
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 mt-4 text-center">
                    <button
                      id="view-all-profiles"
                      onClick={() => setActiveTab("children")}
                      className="text-xs font-bold text-slate-450 hover:text-slate-700 transition"
                    >
                      Configure Family Interests & Profiles →
                    </button>
                  </div>
                </div>

                {/* Notifications column (5 of 12 cols) */}
                <div
                  className="sm:col-span-5 bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
                  id="notifications-summary"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-extrabold text-slate-800 text-sm">
                          Parent Notifications
                        </h3>
                        <p className="text-[10px] text-slate-400 font-semibold">
                          Coordination & reminders
                        </p>
                      </div>
                      <span className="text-[9px] font-extrabold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                        {unreadCount} Alerts
                      </span>
                    </div>

                    <div className="space-y-2.5" id="dash-notifications-list">
                      {notifications.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="p-3 bg-slate-50/40 rounded-xl border border-slate-50 flex items-start gap-2.5"
                          id={`dash-notif-${item.id}`}
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${item.read ? "bg-slate-300" : "bg-rose-500"}`}
                          ></div>
                          <div className="truncate">
                            <h4 className="font-bold text-slate-700 text-xs truncate leading-snug">
                              {item.title}
                            </h4>
                            <p className="text-[10px] text-slate-450 truncate mt-0.5 leading-snug">
                              {item.message}
                            </p>
                            <span className="text-[9px] text-slate-400 font-bold block mt-1">
                              {item.timestamp}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-50 mt-4 text-center">
                    <button
                      id="view-all-notifications"
                      onClick={() => setActiveTab("notifications")}
                      className="text-xs font-bold text-slate-450 hover:text-slate-700 transition"
                    >
                      Open Notifications Center →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXPLORE LIBRARY ACTIVITIES */}
          {activeTab === "explore" && (
            <div
              className="space-y-6 animate-fade-in"
              id="view-explore-activities"
            >
              <div
                className="bg-white rounded-3xl border border-slate-105 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                id="explore-header-row"
              >
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                    Discover Library Opportunities{" "}
                    <Compass className="w-5 h-5 text-rose-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Search nearby lesson catalogs, puppet fables, playrooms, and
                    coding camps. Select kids and book directly on your personal
                    planner.
                  </p>
                </div>
                <div
                  className="bg-slate-50 py-2.5 px-4 rounded-xl border border-slate-150 text-xs font-bold text-slate-700 flex items-center gap-2 select-none"
                  id="events-count-banner"
                >
                  <BookOpen className="w-4 h-4 text-rose-500" />
                  <span>{MOCK_LIBRARY_ACTIVITIES.length} Creative Events</span>
                </div>
              </div>

              {/* SEARCH & FILTERS CONTROLS */}
              <div
                className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs space-y-4"
                id="explore-filters"
              >
                {/* Search query input */}
                <div className="relative" id="explore-search">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    id="activity-search-field"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by keyword, lesson topic, or library branch..."
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-205 focus:border-blue-600 focus:bg-white rounded-xl text-slate-800 text-xs placeholder:text-slate-400 outline-none transition"
                  />
                  {searchQuery && (
                    <button
                      id="reset-search-btn"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 hover:text-slate-600"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div
                  className="grid lg:grid-cols-12 gap-5 pt-2"
                  id="expanded-filters"
                >
                  {/* Age filter tags */}
                  <div className="lg:col-span-4 space-y-1.5" id="age-filters">
                    <label className="block text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">
                      Age Bracket
                    </label>
                    <div className="flex flex-wrap gap-1" id="age-filters-row">
                      {[
                        { key: "toddler", label: "Toddlers (1-4)" },
                        { key: "early_reader", label: "Readers (5-8)" },
                        { key: "tween", label: "Tweens (9-12)" },
                      ].map((age) => {
                        const active = selectedAgeFilters.includes(age.key);
                        return (
                          <button
                            id={`filter-age-${age.key}`}
                            key={age.key}
                            onClick={() => {
                              if (active) {
                                setSelectedAgeFilters(
                                  selectedAgeFilters.filter(
                                    (a) => a !== age.key,
                                  ),
                                );
                              } else {
                                setSelectedAgeFilters([
                                  ...selectedAgeFilters,
                                  age.key,
                                ]);
                              }
                            }}
                            className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
                              active
                                ? "bg-blue-600 text-white border-transparent"
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-350"
                            }`}
                          >
                            {age.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category filters */}
                  <div
                    className="lg:col-span-5 space-y-1.5"
                    id="category-filters"
                  >
                    <label className="block text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">
                      Activity Focus
                    </label>
                    <div className="flex flex-wrap gap-1" id="cat-filters-row">
                      {[
                        "Reading",
                        "STEM",
                        "Arts & Crafts",
                        "Social & Play",
                      ].map((cat) => {
                        const active = selectedCategoryFilters.includes(cat);
                        return (
                          <button
                            id={`filter-cat-${cat.replace(/\s+/g, "-")}`}
                            key={cat}
                            onClick={() => {
                              if (active) {
                                setSelectedCategoryFilters(
                                  selectedCategoryFilters.filter(
                                    (c) => c !== cat,
                                  ),
                                );
                              } else {
                                setSelectedCategoryFilters([
                                  ...selectedCategoryFilters,
                                  cat,
                                ]);
                              }
                            }}
                            className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition cursor-pointer ${
                              active
                                ? "bg-blue-600 text-white border-transparent"
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-350"
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Distance selector */}
                  <div
                    className="lg:col-span-3 space-y-1.5"
                    id="distance-filter"
                  >
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">
                        Max Library Distance
                      </label>
                      <span className="text-[10px] font-extrabold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                        {maxDistance} miles
                      </span>
                    </div>
                    <input
                      id="range-distance-slider"
                      type="range"
                      min="1.0"
                      max="4.0"
                      step="0.5"
                      value={maxDistance}
                      onChange={(e) =>
                        setMaxDistance(parseFloat(e.target.value))
                      }
                      className="w-full h-1.5 mt-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                </div>
              </div>

              {/* ACTIVITIES LISTING DECKS */}
              <div className="space-y-4" id="listings-wrapper">
                {filteredActivities.length === 0 ? (
                  <div
                    className="bg-white rounded-3xl border border-slate-100 p-12 text-center"
                    id="listings-empty"
                  >
                    <AlertCircle className="w-10 h-10 text-slate-350 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-slate-700">
                      No events matched current filters
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Try resetting the learning focus or expand distance
                      metrics.
                    </p>
                    <button
                      id="reset-explore-filters"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedAgeFilters([]);
                        setSelectedCategoryFilters([]);
                        setMaxDistance(3.0);
                      }}
                      className="mt-4 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold @apply transition cursor-pointer"
                    >
                      Clear Search Filters
                    </button>
                  </div>
                ) : (
                  filteredActivities.map((act) => {
                    const selectedList = signupSelections[act.id] || [];
                    const isFullyBooked = children.every((c) =>
                      bookings.some(
                        (b) => b.activityId === act.id && b.childId === c.id,
                      ),
                    );

                    return (
                      <div
                        key={act.id}
                        className="bg-white rounded-3xl border border-slate-100 shadow-xs hover:shadow-md transition overflow-hidden grid md:grid-cols-12"
                        id={`explore-act-card-${act.id}`}
                      >
                        {/* Event details block (8 of 12 cols) */}
                        <div
                          className="p-5 sm:p-6 md:col-span-8 flex flex-col justify-between"
                          id={`explore-details-${act.id}`}
                        >
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-1.5">
                              <span className="text-[9px] font-black uppercase tracking-wider bg-rose-50 text-rose-700 px-2.5 py-1 rounded">
                                {act.ageLabel}
                              </span>
                              <span className="text-[9px] font-black uppercase tracking-wider bg-blue-50 text-blue-700 px-2.5 py-1 rounded">
                                {act.category}
                              </span>
                              <span className="text-[9px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded flex items-center gap-1 border border-slate-100">
                                <MapPin className="w-3 h-3 text-slate-400" />
                                <span>{act.distance} miles away</span>
                              </span>
                            </div>

                            <h3 className="text-base font-black text-slate-800 leading-snug">
                              {act.title}
                            </h3>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              {act.description}
                            </p>
                          </div>

                          {/* Venue info banner */}
                          <div
                            className="mt-5 pt-3.5 border-t border-slate-50 flex flex-wrap gap-4 text-xs text-slate-600"
                            id={`explore-venue-${act.id}`}
                          >
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              <span className="font-extrabold text-slate-700">
                                {act.libraryName}
                              </span>
                              <span className="text-slate-400 italic">
                                ({act.address})
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              <span className="font-bold text-slate-700">
                                {act.dayOfWeek} at {act.time}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Booking picker column (4 of 12 cols) */}
                        <div
                          className="p-5 sm:p-6 bg-slate-50/50 border-t md:border-t-0 md:border-l border-slate-100 md:col-span-4 flex flex-col justify-between"
                          id={`explore-booking-${act.id}`}
                        >
                          <div className="space-y-3">
                            <span className="block text-[10px] font-extrabold uppercase text-slate-450 tracking-wider">
                              Family Signups
                            </span>

                            <div
                              className="space-y-1.5"
                              id={`explore-check-${act.id}`}
                            >
                              {children.map((kid) => {
                                const booked = bookings.some(
                                  (b) =>
                                    b.activityId === act.id &&
                                    b.childId === kid.id,
                                );
                                const currentChecked = selectedList.includes(
                                  kid.id,
                                );

                                return (
                                  <label
                                    key={kid.id}
                                    className={`flex items-center justify-between p-2 rounded-xl text-xs border cursor-pointer select-none transition ${
                                      booked
                                        ? "bg-emerald-50 border-emerald-100 text-emerald-800 opacity-70 cursor-not-allowed"
                                        : currentChecked
                                          ? "bg-white border-blue-400 text-blue-900 shadow-xs"
                                          : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100/30"
                                    }`}
                                  >
                                    <div className="flex items-center gap-2">
                                      <img
                                        src={kid.photoUrl}
                                        alt={kid.name}
                                        className="w-5.5 h-5.5 rounded-full object-cover border border-slate-150"
                                      />
                                      <span className="font-bold">
                                        {kid.name}
                                      </span>
                                    </div>

                                    <div>
                                      {booked ? (
                                        <span className="text-[9px] font-extrabold uppercase text-emerald-600 flex items-center gap-0.5">
                                          ✓ Booked
                                        </span>
                                      ) : (
                                        <input
                                          type="checkbox"
                                          checked={currentChecked}
                                          onChange={() =>
                                            handleToggleSelection(
                                              act.id,
                                              kid.id,
                                            )
                                          }
                                          className="h-3.5 w-3.5 rounded text-blue-600 accent-blue-600 cursor-pointer"
                                        />
                                      )}
                                    </div>
                                  </label>
                                );
                              })}
                            </div>
                          </div>

                          <div className="mt-4 pt-3.5 border-t border-slate-100">
                            <div className="flex justify-between items-center text-[10px] text-slate-400 mb-1.5 font-semibold">
                              <span>Availability:</span>
                              <span className="text-slate-600 font-extrabold">
                                {act.spotsLeft} places remaining
                              </span>
                            </div>
                            <button
                              id={`trigger-book-act-${act.id}`}
                              onClick={() => handleBookEvent(act)}
                              disabled={isFullyBooked}
                              className={`w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs  rounded-xl transition shadow-xs cursor-pointer ${
                                isFullyBooked
                                  ? "bg-slate-200 text-slate-400 cursor-not-allowed hover:bg-slate-200"
                                  : ""
                              }`}
                            >
                              Add to Calendar
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* TAB 3: CALENDAR GRID */}
          {activeTab === "calendar" && (
            <div className="space-y-6 animate-fade-in" id="view-calendar">
              <div
                className="bg-white rounded-3xl border border-slate-105 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                id="calendar-header-row"
              >
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                    Opportunity Planner Calendar{" "}
                    <CalendarDays className="w-5 h-5 text-rose-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Coordinate your family lessons and library classes. Standard
                    calendar synchronization updates notifications and triggers
                    parent alert bells.
                  </p>
                </div>
                <div
                  className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-100 text-xs font-extrabold shrink-0"
                  id="calendar-count"
                >
                  {bookings.length} Registered Lessons
                </div>
              </div>

              {/* CALENDAR WEEK CELLS */}
              <div
                className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs space-y-4"
                id="calendar-grid"
              >
                <h3 className="text-[10px] font-extrabold uppercase text-slate-400 tracking-widest pl-0.5">
                  Parent Weekly Schedule Overview
                </h3>

                {bookings.length === 0 ? (
                  <div className="p-12 text-center" id="calendar-empty">
                    <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <h3 className="text-xs font-bold text-slate-700">
                      Your Opportunity Calendar is empty
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Add library workshops to Alex and Emma's calendars using
                      the Discover tab.
                    </p>
                    <button
                      id="goto-explore-from-cal"
                      onClick={() => setActiveTab("explore")}
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold @apply transition cursor-pointer"
                    >
                      Browse Discover Tab
                    </button>
                  </div>
                ) : (
                  <div
                    className="grid grid-cols-1 md:grid-cols-7 gap-2 border border-slate-100 rounded-2xl overflow-hidden bg-slate-50"
                    id="weekly-days"
                  >
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday",
                      "Sunday",
                    ].map((day) => {
                      const dayItems = scheduledBookings.filter(
                        (x) => x.activity?.dayOfWeek === day,
                      );

                      return (
                        <div
                          key={day}
                          className="bg-white min-h-[180px] flex flex-col border border-slate-100"
                          id={`cal-day-box-${day}`}
                        >
                          <div className="bg-slate-50 text-center p-2 border-b border-slate-100 text-[10px] font-black text-slate-650">
                            {day}
                          </div>
                          <div
                            className="p-1.5 flex-1 flex flex-col gap-1.5"
                            id={`cal-day-items-${day}`}
                          >
                            {dayItems.length === 0 ? (
                              <div className="text-[9px] text-slate-350 italic text-center py-6 flex-1 flex items-center justify-center">
                                Open
                              </div>
                            ) : (
                              dayItems.map(({ booking, activity, child }) => {
                                if (!activity || !child) return null;
                                return (
                                  <div
                                    key={booking.id}
                                    className="p-2 rounded-xl text-[9px] border bg-gradient-to-tr from-blue-50/20 to-blue-50/5 border-indigo-100 shadow-[0_1px_1px_rgba(0,0,0,0.02)] flex flex-col justify-between"
                                    id={`cal-item-card-${booking.id}`}
                                  >
                                    <div>
                                      <div className="flex justify-between items-center gap-1.5">
                                        <div className="flex items-center gap-1">
                                          <img
                                            src={child.photoUrl}
                                            alt={child.name}
                                            className="w-4.5 h-4.5 rounded-full object-cover border border-slate-200"
                                          />
                                          <span className="font-extrabold text-slate-800 truncate text-[9px]">
                                            {child.name.split(" ")[0]}
                                          </span>
                                        </div>
                                        <button
                                          id={`delete-booking-icon-${booking.id}`}
                                          onClick={() =>
                                            cancelBooking(booking.id)
                                          }
                                          className="text-slate-300 hover:text-rose-500 transition cursor-pointer p-0.5 rounded"
                                        >
                                          <Trash2 className="w-2.5 h-2.5" />
                                        </button>
                                      </div>
                                      <p
                                        className="font-bold text-slate-700 leading-tight mt-1 line-clamp-2"
                                        title={activity.title}
                                      >
                                        {activity.title}
                                      </p>
                                    </div>
                                    <div className="text-[8px] text-slate-450 mt-1.5 flex items-center gap-0.5">
                                      <Clock className="w-2.5 h-2.5" />
                                      <span>
                                        {activity.time.split(" - ")[0]}
                                      </span>
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: MY CHILDREN PROFILE MANAGER */}
          {activeTab === "children" && (
            <div className="space-y-6 animate-fade-in" id="view-children">
              <div
                className="bg-white rounded-3xl border border-slate-105 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                id="children-meta-pannel"
              >
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                    My Children Profile Manager{" "}
                    <Users className="w-5 h-5 text-rose-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Configure names, ages, and saved interest tags. The portal
                    synthesizes opportunities tailored for ages up to 12.
                  </p>
                </div>
                <button
                  id={`trigger-add-child-profile`}
                  onClick={() => setIsAddChildOpen(true)}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-xl flex items-center gap-1.5 transition cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Child Profile</span>
                </button>
              </div>

              {/* SAVED CHILD PROFILES GRID */}
              <div
                className="grid sm:grid-cols-2 gap-6"
                id="panel-children-grid"
              >
                {children.map((kid) => {
                  const itemsBooked = scheduledBookings.filter(
                    (x) => x.child?.id === kid.id,
                  );

                  return (
                    <div
                      key={kid.id}
                      className="bg-white rounded-3xl border border-slate-100 shadow-xs p-6 space-y-4"
                      id={`kid-panel-card-${kid.id}`}
                    >
                      {/* Top info details */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-3">
                          <img
                            src={kid.photoUrl}
                            alt={kid.name}
                            className="w-14 h-14 rounded-full border border-slate-150 object-cover shadow-sm"
                          />
                          <div>
                            <h3 className="font-extrabold text-slate-800 text-lg leading-none">
                              {kid.name}
                            </h3>
                            <span className="text-[10px] font-extrabold text-rose-700 bg-rose-50 px-2 py-0.5 mt-1.5 inline-block rounded">
                              Age {kid.age} • Grades 1-6
                            </span>
                          </div>
                        </div>

                        <span className="text-[10px] text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full font-black border border-blue-100">
                          {itemsBooked.length} Scheduled Lessons
                        </span>
                      </div>

                      {/* Interest tags */}
                      <div className="space-y-1.5">
                        <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest pl-0.5">
                          LEARNING FOCUS
                        </span>
                        <div
                          className="flex flex-wrap gap-1"
                          id={`kid-saved-interests-${kid.id}`}
                        >
                          {kid.interests.map((int) => (
                            <span
                              key={int}
                              className="text-[10px] font-bold bg-slate-50 text-slate-600 border border-slate-150 px-2 py-0.5 rounded-lg"
                            >
                              {int}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Schedule quick list inside manager */}
                      <div
                        className="space-y-2 pt-3 border-t border-slate-50"
                        id={`kid-schedule-sec-${kid.id}`}
                      >
                        <span className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider pl-0.5">
                          REGISTERED ACTIVITIES
                        </span>
                        {itemsBooked.length === 0 ? (
                          <div className="p-4 bg-slate-50/45 rounded-xl text-center text-xs text-slate-400 border border-dashed border-slate-100">
                            No activities booked yet. Let's find some!
                          </div>
                        ) : (
                          <div
                            className="space-y-1.5 max-h-40 overflow-y-auto"
                            id={`items-booked-${kid.id}`}
                          >
                            {itemsBooked.map(({ booking, activity }) => {
                              if (!activity) return null;
                              return (
                                <div
                                  key={booking.id}
                                  className="p-2.5 bg-slate-100/50 border border-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-700"
                                  id={`kid-schedule-item-${booking.id}`}
                                >
                                  <div className="truncate pr-3">
                                    <h5 className="font-extrabold text-slate-850 truncate leading-tight">
                                      {activity.title}
                                    </h5>
                                    <span className="text-[10px] text-slate-450 block leading-tight mt-0.5">
                                      {activity.libraryName} •{" "}
                                      {activity.dayOfWeek}
                                    </span>
                                  </div>
                                  <button
                                    id={`cancel-kid-booking-btn-${booking.id}`}
                                    onClick={() => cancelBooking(booking.id)}
                                    className="text-slate-450 hover:text-rose-500 shrink-0 p-1 rounded-lg hover:bg-white cursor-pointer"
                                    title="Cancel"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 5: MY BOOKINGS LIST */}
          {activeTab === "bookings" && (
            <div className="space-y-6 animate-fade-in" id="view-bookings">
              <div
                className="bg-white rounded-3xl border border-slate-105 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                id="bookings-header-row"
              >
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                    My Registered Bookings{" "}
                    <BookOpen className="w-5 h-5 text-rose-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    View active lesson reservation tickets, schedule
                    confirmations, and library lesson passes. Unschedule
                    anytime.
                  </p>
                </div>
                <div
                  className="bg-slate-50 py-2.5 px-4 rounded-xl border border-slate-150 text-xs font-bold text-slate-700 flex items-center gap-2 select-none"
                  id="bookings-count"
                >
                  <span>{bookings.length} Passes Active</span>
                </div>
              </div>

              {/* TIMELINE LIST */}
              <div
                className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-xs space-y-4"
                id="bookings-planner"
              >
                {bookings.length === 0 ? (
                  <div className="p-12 text-center" id="bookings-empty">
                    <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                    <h3 className="text-xs font-bold text-slate-700">
                      No active lessons scheduled
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Assign sibling profiles to library fables and robotics
                      camp in the Discover tab.
                    </p>
                    <button
                      id="goto-explore-from-bookings"
                      onClick={() => setActiveTab("explore")}
                      className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold @apply transition cursor-pointer"
                    >
                      Browse Discover Tab
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5" id="bookings-deck">
                    {scheduledBookings.map(({ booking, activity, child }) => {
                      if (!activity || !child) return null;

                      return (
                        <div
                          key={booking.id}
                          className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm hover:bg-slate-50 transition"
                          id={`booking-pass-item-${booking.id}`}
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={child.photoUrl}
                              alt={child.name}
                              className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-extrabold text-slate-800 text-xs">
                                  {child.name}'s Lesson Pass
                                </span>
                                <span className="text-[9px] bg-white border border-slate-205 text-slate-500 px-2 py-0.5 rounded">
                                  {activity.category}
                                </span>
                              </div>
                              <h3 className="font-extrabold text-slate-800 text-sm mt-1 leading-snug">
                                {activity.title}
                              </h3>
                              <p className="text-xs text-slate-400 mt-1 flex items-center gap-1 leading-none">
                                <MapPin className="w-3.5 h-3.5 shrink-0" />
                                <span>
                                  {activity.libraryName} • {activity.dayOfWeek}{" "}
                                  at {activity.time}
                                </span>
                              </p>
                            </div>
                          </div>

                          <div
                            className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100"
                            id={`booking-actions-footer-${booking.id}`}
                          >
                            <span className="text-[10px] font-black uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                              ✓ Scheduled
                            </span>
                            <button
                              id={`cancel-booking-pass-${booking.id}`}
                              onClick={() => cancelBooking(booking.id)}
                              className="px-3 py-1.5 border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-slate-600 hover:text-rose-600 font-extrabold text-xs rounded-lg transition cursor-pointer"
                            >
                              Cancel Pass
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: NOTIFICATIONS CENTRE */}
          {activeTab === "notifications" && (
            <div
              className="space-y-6 animate-fade-in"
              id="view-notifications-hub"
            >
              <div
                className="bg-white rounded-3xl border border-slate-105 p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                id="notif-header"
              >
                <div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                    Parents Notification Hub{" "}
                    <Bell className="w-5 h-5 text-rose-500" />
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 max-w-xl">
                    Maintain alerts concerning lesson shifts, scheduling logs,
                    and newly discovered events at Central and Westside library
                    branches.
                  </p>
                </div>
                {unreadCount > 0 && (
                  <button
                    id="mark-all-read-btn"
                    onClick={() =>
                      setNotifications(
                        notifications.map((n) => ({ ...n, read: true })),
                      )
                    }
                    className="px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-105 font-bold text-xs rounded-xl transition cursor-pointer shrink-0"
                  >
                    Mark All as Read
                  </button>
                )}
              </div>

              {/* NOTIFICATION LOG LIST */}
              <div
                className="bg-white rounded-3xl border border-slate-100 shadow-xs p-5 sm:p-6 space-y-4"
                id="notifications-hub-card"
              >
                {notifications.length === 0 ? (
                  <div className="p-12 text-center" id="notifications-empty">
                    <Bell className="w-10 h-10 text-slate-250 mx-auto mb-2" />
                    <h3 className="text-xs font-bold text-slate-700">
                      All caught up!
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      We notify you 24 hours prior to Alex and Emma's scheduled
                      workshops.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3" id="notifications-hub-deck">
                    {notifications.map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border transition flex justify-between items-start gap-4 ${
                          item.read
                            ? "bg-white border-slate-100 opacity-70"
                            : "bg-blue-50/10 border-blue-100"
                        }`}
                        id={`notif-card-${item.id}`}
                      >
                        <div className="flex items-start gap-3">
                          <div
                            className={`p-2 rounded-lg mt-0.5 ${
                              item.type === "upcoming_event"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-emerald-50 text-emerald-600"
                            }`}
                          >
                            <Clock className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-slate-800 text-xs">
                                {item.title}
                              </h4>
                              {!item.read && (
                                <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping"></span>
                              )}
                            </div>
                            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                              {item.message}
                            </p>
                            <span className="text-[9px] text-slate-400 font-bold block mt-1.5">
                              {item.timestamp}
                            </span>
                          </div>
                        </div>

                        <button
                          id={`clear-notif-${item.id}`}
                          onClick={() =>
                            setNotifications(
                              notifications.filter((n) => n.id !== item.id),
                            )
                          }
                          className="text-[10px] font-black text-slate-450 hover:text-slate-750 transition cursor-pointer"
                        >
                          Dismiss
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 7: SETTINGS */}
          {activeTab === "settings" && (
            <div
              className="space-y-6 animate-fade-in bg-white rounded-3xl border border-slate-100 p-6 sm:p-8"
              id="view-settings"
            >
              <div className="border-b border-slate-50 pb-4">
                <h2 className="text-2xl font-black text-slate-800">
                  Parents Settings
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Configure profile notifications, primary email address, and
                  calendar feeds syncing.
                </p>
              </div>

              <div className="space-y-6" id="settings-form">
                <div className="grid sm:grid-cols-2 gap-6" id="settings-fields">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">
                      Primary Parent Email
                    </label>
                    <input
                      type="email"
                      defaultValue={parentEmail}
                      disabled
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 text-slate-500 text-xs rounded-xl cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 mb-1.5">
                      Notification Phone (SMS)
                    </label>
                    <input
                      type="text"
                      placeholder="+1 (555) 0192-384"
                      className="w-full p-2.5 bg-white border border-slate-200 text-slate-700 text-xs rounded-xl outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="space-y-3 pt-2" id="settings-toggles">
                  <h3 className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                    Feeds & Synchronization
                  </h3>

                  <label className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="accent-blue-600 h-4 w-4"
                    />
                    <div>
                      <span className="block text-xs font-extrabold text-slate-755 leading-none">
                        Google Calendar Sync
                      </span>
                      <span className="text-[10px] text-slate-450 font-bold block mt-1">
                        Automatically push scheduled events straight to your
                        gmail address account calendar too.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="accent-blue-600 h-4 w-4"
                    />
                    <div>
                      <span className="block text-xs font-extrabold text-slate-755 leading-none">
                        Push Alert Notifications
                      </span>
                      <span className="text-[10px] text-slate-450 font-bold block mt-1">
                        Receive smart reminders, lesson location moves, or
                        upcoming fables cancellations instantly.
                      </span>
                    </div>
                  </label>
                </div>

                <button
                  id="settings-save-btn"
                  onClick={() => alert("Settings saved successfully!")}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl transition cursor-pointer"
                >
                  Save Sync Configuration
                </button>
              </div>
            </div>
          )}

          {/* TAB 8: HELP & SUPPORT */}
          {activeTab === "help" && (
            <div
              className="space-y-6 animate-fade-in bg-white rounded-3xl border border-slate-100 p-6 sm:p-8"
              id="view-help"
            >
              <div className="border-b border-slate-55 pb-4">
                <h2 className="text-2xl font-black text-slate-800">
                  Help & Support Guide
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  Understanding the Children Opportunity Project scheduler and
                  nearby libraries.
                </p>
              </div>

              <div className="space-y-4" id="help-content">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-800 text-xs">
                    How does event calendar scheduling work?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Select candidate lessons from the Discover activities
                    explorer tab. Mark the specific children who will attend,
                    then hit "Add to Sibling Planner". It registers immediately.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-800 text-xs">
                    Is attendance free at cooperating library hubs?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Yes! Over 90% of local opportunities compiled in Central
                    Library, Westside Branch, and Community center are entirely
                    free of cost. Rare special coding robotics workshops may
                    require low material charges fully declared on the tickets.
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <h3 className="font-extrabold text-slate-800 text-xs">
                    Can I synchronize bookings with my Apple/GCal account?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Absolutely. Active sync toggles can be configured in the
                    Settings tab. Calendar feeds support standard .ics files.
                  </p>
                </div>
              </div>

              <div className="pt-4 text-center">
                <span className="text-xs text-slate-400 font-bold">
                  Need direct support? Reach us at
                  parents-help@opportunityproject.org
                </span>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL 1: ADD CHILD MODAL FORM */}
      {isAddChildOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 flex items-center justify-center p-4 z-50 animate-fade-in"
          id="add-child-modal"
        >
          <div
            className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 max-w-lg w-full shadow-2xl relative"
            id="add-child-modal-card"
          >
            <button
              id="close-add-child-modal"
              onClick={() => setIsAddChildOpen(false)}
              className="absolute top-4 right-4 p-1 hover:bg-slate-50 rounded-lg text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <h3 className="font-black text-slate-850 text-xl">
                Register Sibling Profile
              </h3>
              <p className="text-slate-405 text-xs">
                Connect personalized learning interests to customize catalog
                highlights.
              </p>
            </div>

            <form
              onSubmit={handleAddChildProfile}
              className="space-y-4"
              id="modal-form"
            >
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">
                  Child's Name / Nickname
                </label>
                <input
                  type="text"
                  value={newChildName}
                  onChange={(e) => setNewChildName(e.target.value)}
                  placeholder="e.g. Leo, Alex"
                  required
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-blue-600 focus:bg-white rounded-xl text-slate-800 text-xs placeholder:text-slate-400 outline-none transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">
                    Age
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="12"
                    value={newChildAge}
                    onChange={(e) => setNewChildAge(parseInt(e.target.value))}
                    className="w-full h-1.5 mt-4 accent-blue-600 appearance-none bg-slate-200 rounded cursor-pointer"
                  />
                  <div className="text-center font-extrabold text-blue-700 bg-blue-50 py-1 px-2 rounded mt-2 text-xs">
                    {newChildAge} years old
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-0.5">
                    Child Portrait URL
                  </label>
                  <input
                    type="text"
                    value={newChildPhoto}
                    onChange={(e) => setNewChildPhoto(e.target.value)}
                    placeholder="Optional image url"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-205 focus:bg-white focus:border-blue-650 rounded-xl text-slate-805 text-xs outline-none transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-2 ml-0.5">
                  Focus Interests / Saved Tags
                </label>
                <div className="flex flex-wrap gap-1" id="modal-interests">
                  {AVAILABLE_INTERESTS.map((int) => {
                    const isSelected = newChildInterests.includes(int);
                    return (
                      <button
                        id={`modal-interest-${int.replace(/\s+/g, "-")}`}
                        key={int}
                        type="button"
                        onClick={() => handleToggleNewInterest(int)}
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                          isSelected
                            ? "bg-blue-600 text-white border-transparent"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {int}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setIsAddChildOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-600 text-xs font-extrabold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black transition cursor-pointer shadow-sm shadow-blue-150"
                >
                  Confirm & Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: BOOKING CELEBRATION CONFETTI POPUP */}
      {showCelebration && (
        <div
          className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50 animate-fade-in"
          id="celebration-modal"
        >
          <div
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-100 shadow-2xl text-center relative"
            id="celebration-card"
          >
            <div
              className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
              id="celebration-icon"
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="font-black text-slate-800 text-lg">
              Opportunity Scheduled Successfully!
            </h3>
            <p className="text-slate-500 text-xs mt-2 leading-relaxed">
              You scheduled{" "}
              <strong className="text-slate-800">"{bookedActivityName}"</strong>{" "}
              on your parenting planner calendar.
            </p>
            <p className="text-[10px] text-amber-600 bg-amber-50 rounded-lg p-2 mt-3 font-semibold flex items-center justify-center gap-1">
              <Bell className="w-3.5 h-3.5" />
              <span>Reminder notice scheduled 24 hours prior!</span>
            </p>

            <button
              id="close-celebration-modal"
              onClick={() => setShowCelebration(false)}
              className="mt-6 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl cursor-pointer transition shadow-sm"
            >
              Great, thank you!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
