/**
 * Grand Luxe Hotel Management System - Core Client Application
 * Implements full Domain Model, Database State, Booking lifecycle,
 * Admin management, Features add/remove, Financial Transactions & UI rendering.
 */

// Initial Seed Data matching the C# Domain model (FactoryTest.cs & TextFileDatabase)
const DEFAULT_STATE = {
  users: [
    { id: "ADM-001", username: "phiwo", password: "phi", userType: "Admin", name: "Phiwokwakhe", surname: "Khathwane", dob: "1994-05-12", gender: "Male" },
    { id: "GU-8954856851", username: "abraham", password: "abr", userType: "Guest", name: "Abraham", surname: "Fischer", dob: "1992-08-14", gender: "Male" },
    { id: "GU-8954856852", username: "phi", password: "phi", userType: "Guest", name: "Phidophelia", surname: "Mathebula", dob: "1995-11-20", gender: "Female" },
    { id: "GU-8954856853", username: "hen", password: "abc", userType: "Guest", name: "Henry", surname: "Mac'dalton", dob: "1988-02-04", gender: "Male" }
  ],
  guests: [
    {
      userId: "GU-8954856851",
      phone: "0823456789",
      email: "abraham@luxehotel.com",
      emergency: "0831112233",
      balance: 1500.00,
      owing: 0.00,
      transactions: [
        { id: "TX-101", type: "Deposit", amount: 1500, date: "2026-08-20", description: "Initial Account Deposit" }
      ]
    },
    {
      userId: "GU-8954856852",
      phone: "0719876543",
      email: "phido@luxehotel.com",
      emergency: "0845556677",
      balance: 2400.00,
      owing: 300.00,
      transactions: [
        { id: "TX-102", type: "Deposit", amount: 2400, date: "2026-08-21", description: "Wallet Top-up" }
      ]
    },
    {
      userId: "GU-8954856853",
      phone: "0834445566",
      email: "henry@luxehotel.com",
      emergency: "0829998877",
      balance: 500.00,
      owing: 0.00,
      transactions: [
        { id: "TX-103", type: "Deposit", amount: 500, date: "2026-08-22", description: "Card Deposit" }
      ]
    }
  ],
  rooms: [
    {
      id: "R-01",
      roomNumber: "Room 01",
      type: "SingleRoom",
      basePrice: 650.00,
      isUnderMaintenance: false,
      image: "images/single.jpg",
      description: "Elegant single suite featuring plush king-single bedding, panoramic garden views, smart climate control and deluxe marble bathroom.",
      features: [
        { id: "F-1", name: "High-Speed Fiber Wi-Fi", price: 0, description: "Complimentary ultra-fast internet" },
        { id: "F-3", name: "Executive Workstation", price: 80, description: "Ergonomic chair and multi-port charging dock" },
        { id: "F-4", name: "Gourmet Mini-Bar", price: 120, description: "Curated fine wines and refreshments" }
      ]
    },
    {
      id: "R-02",
      roomNumber: "Room 02",
      type: "SharingRoom",
      basePrice: 1100.00,
      isUnderMaintenance: false,
      image: "images/double.jpeg",
      description: "Spacious luxury double master bedroom with dual queen beds, private balcony, jacuzzi tub and premium entertainment center.",
      features: [
        { id: "F-1", name: "High-Speed Fiber Wi-Fi", price: 0, description: "Complimentary ultra-fast internet" },
        { id: "F-3", name: "Executive Workstation", price: 80, description: "Ergonomic chair and multi-port charging dock" },
        { id: "F-4", name: "Gourmet Mini-Bar", price: 120, description: "Curated fine wines and refreshments" }
      ]
    },
    {
      id: "R-03",
      roomNumber: "Room 03",
      type: "SingleRoom",
      basePrice: 750.00,
      isUnderMaintenance: false,
      image: "images/single.jpg",
      description: "Deluxe Single Room with private city skyline view, rainfall shower, voice assistant and 24/7 butler service.",
      features: [
        { id: "F-1", name: "High-Speed Fiber Wi-Fi", price: 0, description: "Complimentary ultra-fast internet" },
        { id: "F-2", name: "Smart 4K Entertainment System", price: 50, description: "Complimentary streaming services" },
        { id: "F-4", name: "Gourmet Mini-Bar", price: 120, description: "Curated fine wines and refreshments" }
      ]
    },
    {
      id: "R-04",
      roomNumber: "Room 04",
      type: "SharingRoom",
      basePrice: 1350.00,
      isUnderMaintenance: false,
      image: "images/double.jpeg",
      description: "Presidential Double Suite with wrap-around balcony, dining table for 4, deep soaking tub and complimentary spa passes.",
      features: [
        { id: "F-1", name: "High-Speed Fiber Wi-Fi", price: 0, description: "Complimentary ultra-fast internet" },
        { id: "F-2", name: "Smart 4K Entertainment System", price: 50, description: "Complimentary streaming services" }
      ]
    }
  ],
  bookings: [
    {
      id: "BK-9001",
      guestId: "GU-8954856851",
      roomNumber: "Room 01",
      dateBookedFor: "2026-08-28",
      numberOfDays: 3,
      bookingCost: 2550.00,
      amountPaid: 2550.00,
      amountOwing: 0.00,
      status: "Confirmed",
      createdDate: "2026-08-22"
    },
    {
      id: "BK-9002",
      guestId: "GU-8954856852",
      roomNumber: "Room 01",
      dateBookedFor: "2026-09-15",
      numberOfDays: 2,
      bookingCost: 1700.00,
      amountPaid: 1400.00,
      amountOwing: 300.00,
      status: "Confirmed",
      createdDate: "2026-08-23"
    },
    {
      id: "BK-9003",
      guestId: "GU-8954856851",
      roomNumber: "Room 02",
      dateBookedFor: "2026-09-02",
      numberOfDays: 3,
      bookingCost: 3900.00,
      amountPaid: 3900.00,
      amountOwing: 0.00,
      status: "Confirmed",
      createdDate: "2026-08-23"
    }
  ],
  history: [
    {
      id: "BK-8001",
      guestName: "Abraham Fischer",
      roomNumber: "Room 03",
      dateBookedFor: "2026-07-10",
      numberOfDays: 2,
      bookingCost: 1840.00,
      status: "Completed"
    },
    {
      id: "BK-8002",
      guestName: "Henry Mac'dalton",
      roomNumber: "Room 04",
      dateBookedFor: "2026-07-18",
      numberOfDays: 4,
      bookingCost: 5600.00,
      status: "Completed"
    }
  ],
  activityFeed: [
    { id: 1, text: "Abraham Fischer booked Room 01 for 3 nights.", time: "10 mins ago", icon: "fa-calendar-check", color: "text-primary" },
    { id: 2, text: "Phidophelia deposited $500.00 into wallet.", time: "1 hour ago", icon: "fa-wallet", color: "text-success" },
    { id: 3, text: "System maintenance completed for Presidential Suite.", time: "3 hours ago", icon: "fa-shield-halved", color: "text-accent" }
  ]
};

// Global Application State Controller
class HotelAppStore {
  constructor() {
    this.storageKey = "GrandLuxe_Hotel_State_v1";
    this.state = this.loadState();
    this.currentUser = null;
    this.selectedAdminRoomId = null;
    this.selectedAdminBookingId = null;
    this.selectedAdminGuestId = null;
    this.selectedGuestRoomId = null;
    this.selectedGuestBookingId = null;
    this.guestRoomFilter = "all";
  }

  loadState() {
    const cached = localStorage.getItem(this.storageKey);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        console.error("State parse error, reverting to default", e);
      }
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
  }

  resetDemoState() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.saveState();
  }

  addActivity(text, icon = "fa-bell", color = "text-primary") {
    this.state.activityFeed.unshift({
      id: Date.now(),
      text,
      time: "Just now",
      icon,
      color
    });
    if (this.state.activityFeed.length > 20) this.state.activityFeed.pop();
    this.saveState();
  }
}

const store = new HotelAppStore();

// ==================== APP INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", () => {
  initClock();
  updateAuthStatsPreview();

  // Check if session exists in memory
  const savedUser = sessionStorage.getItem("GrandLuxe_ActiveUser");
  if (savedUser) {
    try {
      const user = JSON.parse(savedUser);
      store.currentUser = user;
      launchDashboard();
      return;
    } catch (e) {}
  }

  showAuthView();
});

function initClock() {
  function update() {
    const el = document.getElementById("clock-display");
    if (el) {
      const now = new Date();
      el.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }
  update();
  setInterval(update, 1000);
}

function updateAuthStatsPreview() {
  const roomCountEl = document.getElementById("auth-room-count");
  const bookingCountEl = document.getElementById("auth-active-bookings");
  if (roomCountEl) roomCountEl.textContent = store.state.rooms.length;
  if (bookingCountEl) bookingCountEl.textContent = store.state.bookings.length;
}

// ==================== AUTHENTICATION LOGIC ====================
function switchAuthTab(tab) {
  const loginForm = document.getElementById("form-login");
  const regForm = document.getElementById("form-register");
  const tabLogin = document.getElementById("tab-login");
  const tabReg = document.getElementById("tab-register");

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    tabLogin.classList.add("active");
    tabReg.classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    regForm.classList.remove("hidden");
    tabLogin.classList.remove("active");
    tabReg.classList.add("active");
  }
}

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  if (input) {
    input.type = input.type === "password" ? "text" : "password";
  }
}

function quickLogin(type) {
  if (type === "admin") {
    document.getElementById("login-username").value = "phiwo";
    document.getElementById("login-password").value = "phiwo";
  } else if (type === "guest1") {
    document.getElementById("login-username").value = "abraham";
    document.getElementById("login-password").value = "abr";
  } else if (type === "guest2") {
    document.getElementById("login-username").value = "phi";
    document.getElementById("login-password").value = "phi";
  }
  switchAuthTab("login");
  document.getElementById("form-login").requestSubmit();
}

function handleLogin(e) {
  e.preventDefault();
  const usernameInput = document.getElementById("login-username").value.trim().toLowerCase();
  const passwordInput = document.getElementById("login-password").value;

  const user = store.state.users.find(u => u.username.toLowerCase() === usernameInput && u.password === passwordInput);

  if (!user) {
    showToast("Invalid username or password. Try demo accounts.", "error");
    return;
  }

  store.currentUser = user;
  sessionStorage.setItem("GrandLuxe_ActiveUser", JSON.stringify(user));
  showToast(`Welcome back, ${user.name}!`, "success");
  launchDashboard();
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const surname = document.getElementById("reg-surname").value.trim();
  const dob = document.getElementById("reg-dob").value;
  const gender = document.getElementById("reg-gender").value;
  const username = document.getElementById("reg-username").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;
  const phone = document.getElementById("reg-phone").value.trim();
  const email = document.getElementById("reg-email").value.trim();
  const emergency = document.getElementById("reg-emergency").value.trim();

  // Validate existing user
  if (store.state.users.some(u => u.username.toLowerCase() === username)) {
    showToast("Username is already taken. Please choose another.", "error");
    return;
  }

  const newGuestIndex = store.state.users.filter(u => u.userType === "Guest").length + 1;
  const newUserId = `GU-895485685${newGuestIndex}`;

  const newUser = {
    id: newUserId,
    username,
    password,
    userType: "Guest",
    name,
    surname,
    dob,
    gender
  };

  const newGuestProfile = {
    userId: newUserId,
    phone,
    email,
    emergency,
    balance: 1000.00, // Welcome gift balance
    owing: 0.00,
    transactions: [
      { id: `TX-${Date.now().toString().slice(-4)}`, type: "Welcome Gift", amount: 1000, date: new Date().toISOString().split('T')[0], description: "Welcome bonus funds credited" }
    ]
  };

  store.state.users.push(newUser);
  store.state.guests.push(newGuestProfile);
  store.addActivity(`New guest registered: ${name} ${surname}`, "fa-user-plus", "text-success");
  store.saveState();

  store.currentUser = newUser;
  sessionStorage.setItem("GrandLuxe_ActiveUser", JSON.stringify(newUser));
  showToast("Account created successfully! Enjoy your stay.", "success");
  launchDashboard();
}

function handleLogout() {
  store.currentUser = null;
  sessionStorage.removeItem("GrandLuxe_ActiveUser");
  showToast("Logged out successfully.", "info");
  showAuthView();
}

function showAuthView() {
  document.getElementById("auth-view").classList.add("active");
  document.getElementById("dashboard-view").classList.remove("active");
  updateAuthStatsPreview();
}

// ==================== DASHBOARD ROUTER & SHELL ====================
function launchDashboard() {
  document.getElementById("auth-view").classList.remove("active");
  document.getElementById("dashboard-view").classList.add("active");

  const user = store.currentUser;
  const isAdmin = user.userType === "Admin";

  // Configure Sidebar details
  document.getElementById("sidebar-username").textContent = `${user.name} ${user.surname}`;
  document.getElementById("sidebar-userid").textContent = `ID: ${user.id}`;
  
  const roleBadge = document.getElementById("sidebar-role-badge");
  roleBadge.textContent = user.userType.toUpperCase();
  roleBadge.className = `badge ${isAdmin ? 'badge-admin' : 'badge-guest'}`;

  const adminNav = document.getElementById("nav-admin-group");
  const guestNav = document.getElementById("nav-guest-group");
  const walletChip = document.getElementById("topbar-wallet-chip");

  if (isAdmin) {
    adminNav.classList.remove("hidden");
    guestNav.classList.add("hidden");
    walletChip.classList.add("hidden");
    switchNavTab("admin-stats");
  } else {
    adminNav.classList.add("hidden");
    guestNav.classList.remove("hidden");
    walletChip.classList.remove("hidden");
    updateGuestWalletChip();
    switchNavTab("guest-book");
  }
}

function updateGuestWalletChip() {
  if (!store.currentUser || store.currentUser.userType !== "Guest") return;
  const guestProfile = store.state.guests.find(g => g.userId === store.currentUser.id);
  const el = document.getElementById("topbar-wallet-val");
  if (guestProfile && el) {
    el.textContent = `$${guestProfile.balance.toFixed(2)}`;
  }
  // Also update badge for bookings count
  const myBookings = store.state.bookings.filter(b => b.guestId === store.currentUser.id);
  const badge = document.getElementById("guest-booking-badge");
  if (badge) badge.textContent = myBookings.length;
}

function switchNavTab(tabId) {
  // Update sidebar links active class
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("onclick") && btn.getAttribute("onclick").includes(tabId)) {
      btn.classList.add("active");
    }
  });

  // Hide all panels
  document.querySelectorAll(".tab-panel").forEach(panel => {
    panel.classList.remove("active");
  });

  // Show target panel
  const targetPanel = document.getElementById(`panel-${tabId}`);
  if (targetPanel) {
    targetPanel.classList.add("active");
  }

  // Update Page Title
  const titles = {
    "admin-stats": ["Live Management Analytics", "Real-time key performance indicators and property status"],
    "admin-rooms": ["Room Management & Features", "Configure suites, pricing, maintenance status and amenities"],
    "admin-bookings": ["Reservation Master Control", "Inspect, confirm, and cancel global guest bookings"],
    "admin-guests": ["Guest Directory & Accounts", "Review customer profiles, balances, and contact details"],
    "admin-history": ["Historical Booking Archive", "Audited records of past stays and checkouts"],
    "guest-book": ["Reserve Luxury Accommodations", "Browse premium suites and book your stay"],
    "guest-bookings": ["My Reservations", "Manage active stays, settle outstanding balances, or modify bookings"],
    "guest-profile": ["Profile & Wallet", "Manage personal contact info, security, and top up account funds"]
  };

  if (titles[tabId]) {
    document.getElementById("page-heading").textContent = titles[tabId][0];
    document.getElementById("page-subheading").textContent = titles[tabId][1];
  }

  // Render content based on tab
  if (tabId === "admin-stats") renderAdminStats();
  if (tabId === "admin-rooms") renderAdminRooms();
  if (tabId === "admin-bookings") renderAdminBookings();
  if (tabId === "admin-guests") renderAdminGuests();
  if (tabId === "admin-history") renderAdminHistory();
  if (tabId === "guest-book") renderGuestBookingPage();
  if (tabId === "guest-bookings") renderGuestMyBookings();
  if (tabId === "guest-profile") renderGuestProfile();
}

// ==================== ADMIN VIEW: STATS ====================
function renderAdminStats() {
  const rooms = store.state.rooms;
  const bookings = store.state.bookings;
  const guests = store.state.guests;

  const totalRooms = rooms.length;
  const availableRooms = rooms.filter(r => !r.isUnderMaintenance).length;
  const activeBookings = bookings.length;
  const totalNights = bookings.reduce((sum, b) => sum + (b.numberOfDays || 0), 0);
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.amountPaid || 0), 0);
  const pendingRevenue = bookings.reduce((sum, b) => sum + (b.amountOwing || 0), 0);

  document.getElementById("stat-total-rooms").textContent = totalRooms;
  document.getElementById("stat-available-rooms").textContent = availableRooms;
  document.getElementById("stat-active-bookings").textContent = activeBookings;
  document.getElementById("stat-stay-days").textContent = totalNights;
  document.getElementById("stat-total-guests").textContent = guests.length;
  document.getElementById("stat-total-revenue").textContent = `$${totalRevenue.toFixed(2)}`;
  document.getElementById("stat-pending-revenue").textContent = `$${pendingRevenue.toFixed(2)}`;

  // Room Status Map Grid
  const mapContainer = document.getElementById("stats-room-map");
  mapContainer.innerHTML = "";

  rooms.forEach(room => {
    const isBooked = bookings.some(b => b.roomNumber === room.roomNumber);
    let statusClass = "status-available";
    let statusText = `<span class="text-success"><i class="fa-solid fa-circle-check"></i> Available</span>`;

    if (room.isUnderMaintenance) {
      statusClass = "status-maint";
      statusText = `<span class="text-danger"><i class="fa-solid fa-triangle-exclamation"></i> Maintenance</span>`;
    } else if (isBooked) {
      statusClass = "status-booked";
      statusText = `<span class="text-accent"><i class="fa-solid fa-clock"></i> Booked</span>`;
    }

    const box = document.createElement("div");
    box.className = `room-badge-box ${statusClass}`;
    box.innerHTML = `
      <div class="rbb-header">
        <span class="rbb-num">${room.roomNumber}</span>
        <span class="rbb-type">${room.type === "SingleRoom" ? "Single" : "Double"}</span>
      </div>
      <div class="rbb-price">$${calculateRoomTotalPrice(room).toFixed(2)}/night</div>
      <div class="rbb-status">${statusText}</div>
    `;
    mapContainer.appendChild(box);
  });

  // Activity Feed
  const feedContainer = document.getElementById("stats-activity-feed");
  feedContainer.innerHTML = "";
  store.state.activityFeed.forEach(item => {
    const div = document.createElement("div");
    div.className = "feed-item";
    div.innerHTML = `
      <div class="feed-icon ${item.color}" style="background: rgba(255,255,255,0.05);">
        <i class="fa-solid ${item.icon}"></i>
      </div>
      <div>
        <p class="feed-desc">${item.text}</p>
        <span class="feed-time">${item.time}</span>
      </div>
    `;
    feedContainer.appendChild(div);
  });
}

// Helper calculation
function calculateRoomTotalPrice(room) {
  const featureSum = (room.features || []).reduce((sum, f) => sum + (f.price || 0), 0);
  return (room.basePrice || 0) + featureSum;
}

// ==================== ADMIN VIEW: ROOM MANAGEMENT ====================
function renderAdminRooms() {
  const typeFilter = document.getElementById("admin-room-filter-type").value;
  const statusFilter = document.getElementById("admin-room-filter-status").value;

  let filtered = store.state.rooms.filter(room => {
    if (typeFilter === "single" && room.type !== "SingleRoom") return false;
    if (typeFilter === "double" && room.type !== "SharingRoom") return false;
    if (statusFilter === "available" && room.isUnderMaintenance) return false;
    if (statusFilter === "maintenance" && !room.isUnderMaintenance) return false;
    return true;
  });

  const listContainer = document.getElementById("admin-room-list");
  listContainer.innerHTML = "";

  if (filtered.length === 0) {
    listContainer.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No rooms match the selected filter.</div>`;
    renderAdminRoomDetails(null);
    return;
  }

  // Auto select first room if none selected or not in filtered
  if (!store.selectedAdminRoomId || !filtered.some(r => r.id === store.selectedAdminRoomId)) {
    store.selectedAdminRoomId = filtered[0].id;
  }

  filtered.forEach(room => {
    const isSelected = room.id === store.selectedAdminRoomId;
    const item = document.createElement("div");
    item.className = `list-item ${isSelected ? 'selected' : ''}`;
    item.onclick = () => {
      store.selectedAdminRoomId = room.id;
      renderAdminRooms();
    };

    const totalPrice = calculateRoomTotalPrice(room);
    item.innerHTML = `
      <div class="list-item-main">
        <h4>${room.roomNumber} ${room.isUnderMaintenance ? '<span class="badge badge-danger">Hidden</span>' : ''}</h4>
        <div class="list-item-sub">${room.type === "SingleRoom" ? "Single Luxury Suite" : "Double Master Suite"}</div>
      </div>
      <div class="list-item-side">
        <div class="list-item-price">$${totalPrice.toFixed(2)}</div>
        <div class="text-muted" style="font-size: 0.75rem;">${room.features.length} features</div>
      </div>
    `;
    listContainer.appendChild(item);
  });

  const selectedRoom = store.state.rooms.find(r => r.id === store.selectedAdminRoomId);
  renderAdminRoomDetails(selectedRoom);
}

function renderAdminRoomDetails(room) {
  const card = document.getElementById("admin-room-details-card");
  if (!room) {
    card.innerHTML = `<div style="padding: 3rem; text-align: center; color: var(--text-muted);">Select a room from the list to inspect & manage details.</div>`;
    return;
  }

  const totalPrice = calculateRoomTotalPrice(room);
  const isBooked = store.state.bookings.some(b => b.roomNumber === room.roomNumber);

  card.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-door-open text-primary"></i> ${room.roomNumber} Details</h3>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn btn-sm ${room.isUnderMaintenance ? 'btn-success' : 'btn-outline'}" onclick="toggleRoomMaintenance('${room.id}')">
          <i class="fa-solid ${room.isUnderMaintenance ? 'fa-eye' : 'fa-eye-slash'}"></i>
          ${room.isUnderMaintenance ? 'Unhide (Make Available)' : 'Hide (Set Maintenance)'}
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteRoom('${room.id}')">
          <i class="fa-solid fa-trash"></i> Delete
        </button>
      </div>
    </div>
    <div class="card-body">
      <img src="${room.image || 'images/hotelfront.jpeg'}" alt="${room.roomNumber}" class="room-hero-img" onerror="this.src='images/hotelfront.jpeg'">
      
      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-box-label">Room Type</span>
          <div class="meta-box-val">${room.type === "SingleRoom" ? "Single Suite" : "Sharing / Double"}</div>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Base Nightly Rate</span>
          <div class="meta-box-val text-accent">$${room.basePrice.toFixed(2)}</div>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Total Nightly Rate</span>
          <div class="meta-box-val text-success">$${totalPrice.toFixed(2)}</div>
        </div>
      </div>

      <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">${room.description}</p>

      <div class="card-header" style="padding-left: 0; padding-right: 0;">
        <h4><i class="fa-solid fa-tags text-accent"></i> Room Features & Amenities</h4>
        <button class="btn btn-sm btn-primary" onclick="openAddFeatureModal('${room.id}')">
          <i class="fa-solid fa-plus"></i> Add Feature
        </button>
      </div>

      <div class="features-tag-list">
        ${room.features.length === 0 ? '<span class="text-muted">No custom features added.</span>' : ''}
        ${room.features.map(f => `
          <div class="feature-tag">
            <i class="fa-solid fa-check text-success"></i>
            <span>${f.name} (+$${f.price.toFixed(2)})</span>
            <button class="feature-remove-btn" onclick="removeFeatureFromRoom('${room.id}', '${f.id}')" title="Remove Feature">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        `).join('')}
      </div>

      ${isBooked ? `
        <div class="booking-form-box" style="margin-top: 1.5rem; border-color: rgba(245, 158, 11, 0.3); background: rgba(245, 158, 11, 0.05);">
          <i class="fa-solid fa-circle-info text-accent"></i> 
          <strong>Currently Reserved:</strong> This room has active future reservations.
        </div>
      ` : ''}
    </div>
  `;
}

function toggleRoomMaintenance(roomId) {
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;
  room.isUnderMaintenance = !room.isUnderMaintenance;
  store.addActivity(`Admin changed status of ${room.roomNumber} to ${room.isUnderMaintenance ? 'Under Maintenance' : 'Available'}`, "fa-wrench", "text-accent");
  store.saveState();
  showToast(`Updated status for ${room.roomNumber}`, "info");
  renderAdminRooms();
}

function deleteRoom(roomId) {
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;
  
  if (store.state.bookings.some(b => b.roomNumber === room.roomNumber)) {
    showToast(`Cannot delete ${room.roomNumber} while it has active reservations. Cancel bookings first.`, "error");
    return;
  }

  if (confirm(`Are you sure you want to permanently remove ${room.roomNumber}?`)) {
    store.state.rooms = store.state.rooms.filter(r => r.id !== roomId);
    store.addActivity(`Admin deleted room: ${room.roomNumber}`, "fa-trash", "text-danger");
    store.saveState();
    showToast(`Deleted ${room.roomNumber}`, "success");
    store.selectedAdminRoomId = null;
    renderAdminRooms();
  }
}

function openAddRoomModal() {
  const modalWrapper = document.getElementById("modal-content-wrapper");
  modalWrapper.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-plus text-primary"></i> Create New Luxury Room</h3>
      <button class="btn btn-sm btn-outline" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="card-body">
      <form onsubmit="handleCreateNewRoom(event)">
        <div class="form-grid-2">
          <div class="form-group">
            <label>Room Number / Name</label>
            <input type="text" id="new-room-number" placeholder="e.g. Room 05" required>
          </div>
          <div class="form-group">
            <label>Room Type</label>
            <select id="new-room-type">
              <option value="SingleRoom">Single Suite</option>
              <option value="SharingRoom">Sharing / Double</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Base Price Per Night ($)</label>
          <input type="number" id="new-room-price" min="100" step="50" value="850" required>
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea id="new-room-desc" rows="3" placeholder="Describe the ambiance, bedding, and perks..."></textarea>
        </div>

        <button type="submit" class="btn btn-primary btn-block">
          <i class="fa-solid fa-check"></i> Add Room to Inventory
        </button>
      </form>
    </div>
  `;
  openModal();
}

function handleCreateNewRoom(e) {
  e.preventDefault();
  const roomNumber = document.getElementById("new-room-number").value.trim();
  const type = document.getElementById("new-room-type").value;
  const basePrice = parseFloat(document.getElementById("new-room-price").value) || 750;
  const description = document.getElementById("new-room-desc").value.trim() || "High-comfort hotel room with premium amenities and deluxe bathroom.";

  if (store.state.rooms.some(r => r.roomNumber.toLowerCase() === roomNumber.toLowerCase())) {
    showToast("A room with this number already exists!", "error");
    return;
  }

  const newRoom = {
    id: `R-${Date.now().toString().slice(-4)}`,
    roomNumber,
    type,
    basePrice,
    isUnderMaintenance: false,
    image: type === "SingleRoom" ? "images/single.jpg" : "images/double.jpeg",
    description,
    features: [
      { id: "F-1", name: "High-Speed Fiber Wi-Fi", price: 0, description: "Complimentary ultra-fast internet" }
    ]
  };

  store.state.rooms.push(newRoom);
  store.addActivity(`Admin created new ${type}: ${roomNumber}`, "fa-plus", "text-success");
  store.saveState();
  closeModal();
  showToast(`Added ${roomNumber} to inventory!`, "success");
  store.selectedAdminRoomId = newRoom.id;
  renderAdminRooms();
}

function openAddFeatureModal(roomId) {
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;

  const modalWrapper = document.getElementById("modal-content-wrapper");
  modalWrapper.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-tag text-accent"></i> Add Amenity to ${room.roomNumber}</h3>
      <button class="btn btn-sm btn-outline" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="card-body">
      <form onsubmit="handleAddFeatureSubmit(event, '${roomId}')">
        <div class="form-group">
          <label>Feature Name</label>
          <input type="text" id="feat-name" placeholder="e.g. Smart 4K TV, Spa Pass, Espresso Machine" required>
        </div>
        <div class="form-group">
          <label>Additional Feature Fee / Night ($)</label>
          <input type="number" id="feat-price" min="0" step="10" value="40" required>
        </div>
        <div class="form-group">
          <label>Feature Description</label>
          <input type="text" id="feat-desc" placeholder="Feature details">
        </div>
        <button type="submit" class="btn btn-accent btn-block">
          <i class="fa-solid fa-plus"></i> Attach Feature to Room
        </button>
      </form>
    </div>
  `;
  openModal();
}

function handleAddFeatureSubmit(e, roomId) {
  e.preventDefault();
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;

  const name = document.getElementById("feat-name").value.trim();
  const price = parseFloat(document.getElementById("feat-price").value) || 0;
  const description = document.getElementById("feat-desc").value.trim() || name;

  const newFeature = {
    id: `F-${Date.now().toString().slice(-4)}`,
    name,
    price,
    description
  };

  room.features.push(newFeature);
  store.addActivity(`Added amenity "${name}" to ${room.roomNumber}`, "fa-tags", "text-info");
  store.saveState();
  closeModal();
  showToast(`Added feature to ${room.roomNumber}`, "success");
  renderAdminRooms();
}

function removeFeatureFromRoom(roomId, featureId) {
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;

  room.features = room.features.filter(f => f.id !== featureId);
  store.saveState();
  showToast(`Removed feature from ${room.roomNumber}`, "info");
  renderAdminRooms();
}

// ==================== ADMIN VIEW: BOOKINGS ====================
function renderAdminBookings() {
  const searchTerm = (document.getElementById("admin-bookings-search") ? document.getElementById("admin-bookings-search").value : "").toLowerCase();
  
  let list = store.state.bookings.filter(b => {
    const guestUser = store.state.users.find(u => u.id === b.guestId);
    const guestName = guestUser ? `${guestUser.name} ${guestUser.surname}`.toLowerCase() : "";
    return b.roomNumber.toLowerCase().includes(searchTerm) || guestName.includes(searchTerm) || b.id.toLowerCase().includes(searchTerm);
  });

  const countBadge = document.getElementById("admin-booking-count");
  if (countBadge) countBadge.textContent = list.length;

  const listContainer = document.getElementById("admin-booking-list");
  listContainer.innerHTML = "";

  if (list.length === 0) {
    listContainer.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No active bookings found.</div>`;
    renderAdminBookingDetails(null);
    return;
  }

  if (!store.selectedAdminBookingId || !list.some(b => b.id === store.selectedAdminBookingId)) {
    store.selectedAdminBookingId = list[0].id;
  }

  list.forEach(booking => {
    const isSelected = booking.id === store.selectedAdminBookingId;
    const guestUser = store.state.users.find(u => u.id === booking.guestId) || { name: "Guest", surname: "" };
    
    const item = document.createElement("div");
    item.className = `list-item ${isSelected ? 'selected' : ''}`;
    item.onclick = () => {
      store.selectedAdminBookingId = booking.id;
      renderAdminBookings();
    };

    item.innerHTML = `
      <div class="list-item-main">
        <h4>${booking.roomNumber} - ${guestUser.name} ${guestUser.surname}</h4>
        <div class="list-item-sub"><i class="fa-solid fa-calendar"></i> Check-in: ${booking.dateBookedFor} (${booking.numberOfDays} nights)</div>
      </div>
      <div class="list-item-side">
        <div class="list-item-price">$${booking.bookingCost.toFixed(2)}</div>
        <span class="badge ${booking.amountOwing > 0 ? 'badge-danger' : 'badge-success'}">
          ${booking.amountOwing > 0 ? `Owing $${booking.amountOwing.toFixed(2)}` : 'Fully Paid'}
        </span>
      </div>
    `;
    listContainer.appendChild(item);
  });

  const selectedBooking = store.state.bookings.find(b => b.id === store.selectedAdminBookingId);
  renderAdminBookingDetails(selectedBooking);
}

function renderAdminBookingDetails(booking) {
  const card = document.getElementById("admin-booking-details-card");
  if (!booking) {
    card.innerHTML = `<div style="padding: 3rem; text-align: center; color: var(--text-muted);">Select a booking to view reservation ledger and controls.</div>`;
    return;
  }

  const guest = store.state.users.find(u => u.id === booking.guestId) || { name: "Guest", surname: "", id: booking.guestId };
  const guestProfile = store.state.guests.find(g => g.userId === booking.guestId) || {};
  const room = store.state.rooms.find(r => r.roomNumber === booking.roomNumber) || {};

  card.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-receipt text-primary"></i> Booking: ${booking.id}</h3>
      <button class="btn btn-sm btn-outline-danger" onclick="cancelBookingAsAdmin('${booking.id}')">
        <i class="fa-solid fa-ban"></i> Cancel Booking
      </button>
    </div>
    <div class="card-body">
      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-box-label">Guest</span>
          <div class="meta-box-val">${guest.name} ${guest.surname}</div>
          <span class="text-muted" style="font-size: 0.75rem;">${guestProfile.phone || 'N/A'}</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Room Reserved</span>
          <div class="meta-box-val text-accent">${booking.roomNumber}</div>
          <span class="text-muted" style="font-size: 0.75rem;">${room.type === 'SingleRoom' ? 'Single Suite' : 'Double Suite'}</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Stay Duration</span>
          <div class="meta-box-val">${booking.numberOfDays} Nights</div>
          <span class="text-muted" style="font-size: 0.75rem;">From ${booking.dateBookedFor}</span>
        </div>
      </div>

      <div class="wallet-balance-box">
        <div class="balance-item">
          <span class="bal-label">Total Booking Cost</span>
          <h2 class="bal-val text-accent">$${booking.bookingCost.toFixed(2)}</h2>
        </div>
        <div class="balance-item">
          <span class="bal-label">Amount Paid / Settled</span>
          <h2 class="bal-val text-success">$${booking.amountPaid.toFixed(2)}</h2>
        </div>
      </div>

      ${booking.amountOwing > 0 ? `
        <div class="booking-form-box" style="display: flex; justify-content: space-between; align-items: center; background: rgba(239,68,68,0.1); border-color: rgba(239,68,68,0.3);">
          <div>
            <strong class="text-danger">Unpaid Balance: $${booking.amountOwing.toFixed(2)}</strong>
            <p class="text-muted" style="font-size: 0.8rem;">Outstanding payment due on arrival or from wallet.</p>
          </div>
          <button class="btn btn-sm btn-success" onclick="settleBookingAdmin('${booking.id}')">
            <i class="fa-solid fa-circle-check"></i> Mark as Paid
          </button>
        </div>
      ` : `
        <div class="booking-form-box" style="background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.3); text-align: center;">
          <i class="fa-solid fa-circle-check text-success"></i> <strong>Reservation Payment Completed</strong>
        </div>
      `}
    </div>
  `;
}

function settleBookingAdmin(bookingId) {
  const booking = store.state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  booking.amountPaid += booking.amountOwing;
  booking.amountOwing = 0;
  
  // Also update guest profile
  const guestProfile = store.state.guests.find(g => g.userId === booking.guestId);
  if (guestProfile) {
    guestProfile.owing = Math.max(0, guestProfile.owing - booking.amountOwing);
  }

  store.addActivity(`Admin settled balance for ${booking.id}`, "fa-receipt", "text-success");
  store.saveState();
  showToast("Booking balance marked as settled!", "success");
  renderAdminBookings();
}

function cancelBookingAsAdmin(bookingId) {
  const booking = store.state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  if (confirm(`Are you sure you want to cancel booking ${booking.id}?`)) {
    // Add to historical archive as Cancelled
    const guest = store.state.users.find(u => u.id === booking.guestId) || { name: "Guest", surname: "" };
    store.state.history.unshift({
      id: booking.id,
      guestName: `${guest.name} ${guest.surname}`,
      roomNumber: booking.roomNumber,
      dateBookedFor: booking.dateBookedFor,
      numberOfDays: booking.numberOfDays,
      bookingCost: booking.bookingCost,
      status: "Cancelled by Admin"
    });

    // Remove from active bookings
    store.state.bookings = store.state.bookings.filter(b => b.id !== bookingId);

    // Refund guest wallet if paid
    const guestProfile = store.state.guests.find(g => g.userId === booking.guestId);
    if (guestProfile && booking.amountPaid > 0) {
      guestProfile.balance += booking.amountPaid;
      guestProfile.transactions.unshift({
        id: `TX-${Date.now().toString().slice(-4)}`,
        type: "Booking Refund",
        amount: booking.amountPaid,
        date: new Date().toISOString().split('T')[0],
        description: `Refund for cancelled booking ${booking.id}`
      });
    }

    store.addActivity(`Admin cancelled booking ${booking.id} (${booking.roomNumber})`, "fa-ban", "text-danger");
    store.saveState();
    showToast(`Cancelled ${booking.id}. Funds refunded to guest.`, "info");
    store.selectedAdminBookingId = null;
    renderAdminBookings();
  }
}

// ==================== ADMIN VIEW: GUESTS ====================
function renderAdminGuests() {
  const query = (document.getElementById("admin-guest-search") ? document.getElementById("admin-guest-search").value : "").toLowerCase();
  const guests = store.state.guests;
  const users = store.state.users;

  let combined = guests.map(g => {
    const user = users.find(u => u.id === g.userId) || { name: "Unknown", surname: "", dob: "", username: "" };
    return { ...g, ...user };
  }).filter(g => {
    const full = `${g.name} ${g.surname} ${g.userId} ${g.username}`.toLowerCase();
    return full.includes(query);
  });

  const listContainer = document.getElementById("admin-guest-list");
  listContainer.innerHTML = "";

  if (combined.length === 0) {
    listContainer.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No guest records found.</div>`;
    renderAdminGuestDetails(null);
    return;
  }

  if (!store.selectedAdminGuestId || !combined.some(g => g.userId === store.selectedAdminGuestId)) {
    store.selectedAdminGuestId = combined[0].userId;
  }

  combined.forEach(guest => {
    const isSelected = guest.userId === store.selectedAdminGuestId;
    const item = document.createElement("div");
    item.className = `list-item ${isSelected ? 'selected' : ''}`;
    item.onclick = () => {
      store.selectedAdminGuestId = guest.userId;
      renderAdminGuests();
    };

    item.innerHTML = `
      <div class="list-item-main">
        <h4>${guest.name} ${guest.surname}</h4>
        <div class="list-item-sub"><i class="fa-solid fa-id-card"></i> ${guest.userId} &bull; ${guest.phone}</div>
      </div>
      <div class="list-item-side">
        <div class="list-item-price text-success">$${guest.balance.toFixed(2)}</div>
        <div class="text-muted" style="font-size: 0.75rem;">Wallet balance</div>
      </div>
    `;
    listContainer.appendChild(item);
  });

  const selected = combined.find(g => g.userId === store.selectedAdminGuestId);
  renderAdminGuestDetails(selected);
}

function renderAdminGuestDetails(guest) {
  const card = document.getElementById("admin-guest-details-card");
  if (!guest) {
    card.innerHTML = `<div style="padding: 3rem; text-align: center; color: var(--text-muted);">Select a guest to inspect account details.</div>`;
    return;
  }

  const guestBookings = store.state.bookings.filter(b => b.guestId === guest.userId);

  card.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-user-check text-primary"></i> ${guest.name} ${guest.surname}</h3>
      <span class="badge badge-guest">Guest Account</span>
    </div>
    <div class="card-body">
      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-box-label">Guest ID / Username</span>
          <div class="meta-box-val">${guest.userId}</div>
          <span class="text-muted" style="font-size: 0.75rem;">@${guest.username}</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Date of Birth</span>
          <div class="meta-box-val">${guest.dob || '1992-01-01'}</div>
          <span class="text-muted" style="font-size: 0.75rem;">${guest.gender || 'Verified'}</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Current Balance</span>
          <div class="meta-box-val text-success">$${guest.balance.toFixed(2)}</div>
          <span class="text-muted" style="font-size: 0.75rem;">Owing: $${guest.owing.toFixed(2)}</span>
        </div>
      </div>

      <div class="form-grid-2" style="margin-bottom: 1.5rem;">
        <div class="meta-box">
          <span class="meta-box-label"><i class="fa-solid fa-envelope"></i> Email Address</span>
          <div style="margin-top: 0.25rem;">${guest.email}</div>
        </div>
        <div class="meta-box">
          <span class="meta-box-label"><i class="fa-solid fa-phone"></i> Emergency Phone</span>
          <div style="margin-top: 0.25rem;">${guest.emergency || 'N/A'}</div>
        </div>
      </div>

      <div class="card-header" style="padding-left: 0; padding-right: 0;">
        <h4><i class="fa-solid fa-calendar-days text-accent"></i> Guest Reservation History (${guestBookings.length})</h4>
      </div>

      <div class="table-responsive" style="margin-top: 0.5rem;">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Room</th>
              <th>Date</th>
              <th>Cost</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${guestBookings.length === 0 ? '<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No active bookings for this guest.</td></tr>' : ''}
            ${guestBookings.map(b => `
              <tr>
                <td><strong>${b.id}</strong></td>
                <td>${b.roomNumber}</td>
                <td>${b.dateBookedFor}</td>
                <td>$${b.bookingCost.toFixed(2)}</td>
                <td><span class="badge ${b.amountOwing > 0 ? 'badge-danger' : 'badge-success'}">${b.amountOwing > 0 ? 'Due' : 'Paid'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==================== ADMIN VIEW: HISTORY ====================
function renderAdminHistory() {
  const tbody = document.getElementById("admin-history-tbody");
  tbody.innerHTML = "";

  if (store.state.history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 2rem;">No historical records stored in warehouse.</td></tr>`;
    return;
  }

  store.state.history.forEach(item => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${item.id}</strong></td>
      <td>${item.guestName}</td>
      <td>${item.roomNumber}</td>
      <td>${item.dateBookedFor}</td>
      <td>${item.numberOfDays} Nights</td>
      <td class="text-accent"><strong>$${item.bookingCost.toFixed(2)}</strong></td>
      <td><span class="badge ${item.status.includes('Cancel') ? 'badge-danger' : 'badge-info'}">${item.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// ==================== GUEST VIEW: RESERVE ROOM ====================
function setGuestRoomFilter(filter, btn) {
  store.guestRoomFilter = filter;
  document.querySelectorAll(".pill-filter").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderGuestBookingPage();
}

function renderGuestBookingPage() {
  const availableRooms = store.state.rooms.filter(room => {
    if (room.isUnderMaintenance) return false;
    if (store.guestRoomFilter === "single" && room.type !== "SingleRoom") return false;
    if (store.guestRoomFilter === "double" && room.type !== "SharingRoom") return false;
    return true;
  });

  const listContainer = document.getElementById("guest-available-rooms-list");
  listContainer.innerHTML = "";

  if (availableRooms.length === 0) {
    listContainer.innerHTML = `<div style="padding: 2rem; text-align: center; color: var(--text-muted);">No luxury rooms match your criteria right now.</div>`;
    renderGuestRoomBookingCard(null);
    return;
  }

  if (!store.selectedGuestRoomId || !availableRooms.some(r => r.id === store.selectedGuestRoomId)) {
    store.selectedGuestRoomId = availableRooms[0].id;
  }

  availableRooms.forEach(room => {
    const isSelected = room.id === store.selectedGuestRoomId;
    const totalPrice = calculateRoomTotalPrice(room);

    const item = document.createElement("div");
    item.className = `list-item ${isSelected ? 'selected' : ''}`;
    item.onclick = () => {
      store.selectedGuestRoomId = room.id;
      renderGuestBookingPage();
    };

    item.innerHTML = `
      <div class="list-item-main">
        <h4>${room.roomNumber}</h4>
        <div class="list-item-sub">${room.type === "SingleRoom" ? "Single Deluxe Suite" : "Double Master Bedroom"}</div>
      </div>
      <div class="list-item-side">
        <div class="list-item-price">$${totalPrice.toFixed(2)}</div>
        <div class="text-muted" style="font-size: 0.75rem;">per night</div>
      </div>
    `;
    listContainer.appendChild(item);
  });

  const selectedRoom = store.state.rooms.find(r => r.id === store.selectedGuestRoomId);
  renderGuestRoomBookingCard(selectedRoom);
}

function renderGuestRoomBookingCard(room) {
  const card = document.getElementById("guest-room-booking-card");
  if (!room) {
    card.innerHTML = `<div style="padding: 3rem; text-align: center; color: var(--text-muted);">Select a suite on the left to start your reservation.</div>`;
    return;
  }

  const totalPrice = calculateRoomTotalPrice(room);
  
  // Default check-in date: 3 days from now
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 3);
  const minDate = new Date().toISOString().split('T')[0];
  const defaultDateStr = defaultDate.toISOString().split('T')[0];

  card.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-bed text-accent"></i> ${room.roomNumber} - ${room.type === 'SingleRoom' ? 'Single Suite' : 'Double Suite'}</h3>
      <span class="badge badge-success"><i class="fa-solid fa-sparkles"></i> Available Now</span>
    </div>
    <div class="card-body">
      <img src="${room.image || 'images/hotelfront.jpeg'}" alt="${room.roomNumber}" class="room-hero-img" onerror="this.src='images/hotelfront.jpeg'">

      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-box-label">Room Type</span>
          <div class="meta-box-val">${room.type === 'SingleRoom' ? 'Single Deluxe' : 'Double / Sharing'}</div>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Included Amenities</span>
          <div class="meta-box-val text-primary">${room.features.length} Features</div>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">All-Inclusive Rate</span>
          <div class="meta-box-val text-accent">$${totalPrice.toFixed(2)}/night</div>
        </div>
      </div>

      <p style="color: var(--text-secondary); font-size: 0.92rem; margin-bottom: 1.25rem;">${room.description}</p>

      <div class="features-tag-list" style="margin-bottom: 1.5rem;">
        ${room.features.map(f => `
          <div class="feature-tag">
            <i class="fa-solid fa-circle-check text-success"></i>
            <span>${f.name}</span>
          </div>
        `).join('')}
      </div>

      <!-- Booking Wizard Form -->
      <div class="booking-form-box">
        <h4 style="margin-bottom: 1rem;"><i class="fa-solid fa-calendar-check text-primary"></i> Configure Reservation Details</h4>
        <form onsubmit="handleGuestBookRoomSubmit(event, '${room.id}')">
          <div class="form-grid-2">
            <div class="form-group">
              <label for="book-checkin-date"><i class="fa-solid fa-calendar"></i> Check-in Date</label>
              <input type="date" id="book-checkin-date" min="${minDate}" value="${defaultDateStr}" required onchange="calculateReservationSummary('${room.id}')">
            </div>
            <div class="form-group">
              <label for="book-nights"><i class="fa-solid fa-moon"></i> Number of Nights</label>
              <input type="number" id="book-nights" min="1" max="30" value="2" required onchange="calculateReservationSummary('${room.id}')" oninput="calculateReservationSummary('${room.id}')">
            </div>
          </div>

          <div style="background: var(--bg-surface); padding: 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border-color); margin-bottom: 1.25rem; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <span class="text-muted" style="font-size: 0.8rem;">Estimated Total:</span>
              <h3 id="book-summary-total" class="text-accent" style="margin-top: 0.1rem;">$${(totalPrice * 2).toFixed(2)}</h3>
            </div>
            <div style="text-align: right;">
              <span class="text-muted" style="font-size: 0.8rem;">Your Wallet Balance:</span>
              <h4 id="book-wallet-preview" class="text-success">$0.00</h4>
            </div>
          </div>

          <button type="submit" class="btn btn-accent btn-block">
            <i class="fa-solid fa-bolt"></i> Confirm & Book Reservation
          </button>
        </form>
      </div>
    </div>
  `;

  // Update preview wallet
  const guestProfile = store.state.guests.find(g => g.userId === store.currentUser.id);
  if (guestProfile) {
    document.getElementById("book-wallet-preview").textContent = `$${guestProfile.balance.toFixed(2)}`;
  }
}

function calculateReservationSummary(roomId) {
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;
  const nights = parseInt(document.getElementById("book-nights").value) || 1;
  const total = calculateRoomTotalPrice(room) * nights;
  const summaryEl = document.getElementById("book-summary-total");
  if (summaryEl) summaryEl.textContent = `$${total.toFixed(2)}`;
}

function handleGuestBookRoomSubmit(e, roomId) {
  e.preventDefault();
  const room = store.state.rooms.find(r => r.id === roomId);
  if (!room) return;

  const checkinDate = document.getElementById("book-checkin-date").value;
  const nights = parseInt(document.getElementById("book-nights").value) || 1;
  const costPerNight = calculateRoomTotalPrice(room);
  const totalCost = costPerNight * nights;

  const guestProfile = store.state.guests.find(g => g.userId === store.currentUser.id);
  if (!guestProfile) return;

  let amountPaid = 0;
  let amountOwing = totalCost;

  // Deduct from wallet if balance is available
  if (guestProfile.balance >= totalCost) {
    guestProfile.balance -= totalCost;
    amountPaid = totalCost;
    amountOwing = 0;

    guestProfile.transactions.unshift({
      id: `TX-${Date.now().toString().slice(-4)}`,
      type: "Room Booking Payment",
      amount: totalCost,
      date: new Date().toISOString().split('T')[0],
      description: `Full payment for ${room.roomNumber} (${nights} nights)`
    });
  } else if (guestProfile.balance > 0) {
    amountPaid = guestProfile.balance;
    amountOwing = totalCost - guestProfile.balance;
    guestProfile.owing += amountOwing;

    guestProfile.transactions.unshift({
      id: `TX-${Date.now().toString().slice(-4)}`,
      type: "Partial Booking Payment",
      amount: guestProfile.balance,
      date: new Date().toISOString().split('T')[0],
      description: `Partial payment for ${room.roomNumber} (${nights} nights)`
    });
    guestProfile.balance = 0;
  } else {
    guestProfile.owing += totalCost;
  }

  const newBooking = {
    id: `BK-${Date.now().toString().slice(-4)}`,
    guestId: store.currentUser.id,
    roomNumber: room.roomNumber,
    dateBookedFor: checkinDate,
    numberOfDays: nights,
    bookingCost: totalCost,
    amountPaid,
    amountOwing,
    status: "Confirmed",
    createdDate: new Date().toISOString().split('T')[0]
  };

  store.state.bookings.push(newBooking);
  store.addActivity(`${store.currentUser.name} booked ${room.roomNumber} for ${nights} nights`, "fa-calendar-check", "text-success");
  store.saveState();

  updateGuestWalletChip();
  showToast(`Booking ${newBooking.id} successfully reserved!`, "success");
  switchNavTab("guest-bookings");
}

// ==================== GUEST VIEW: MY RESERVATIONS ====================
function renderGuestMyBookings() {
  const myBookings = store.state.bookings.filter(b => b.guestId === store.currentUser.id);
  const listContainer = document.getElementById("guest-my-bookings-list");
  listContainer.innerHTML = "";

  if (myBookings.length === 0) {
    listContainer.innerHTML = `<div style="padding: 2.5rem; text-align: center; color: var(--text-muted);">You do not have any active reservations. Click "Reserve a Room" to make one!</div>`;
    renderGuestMyBookingDetails(null);
    return;
  }

  if (!store.selectedGuestBookingId || !myBookings.some(b => b.id === store.selectedGuestBookingId)) {
    store.selectedGuestBookingId = myBookings[0].id;
  }

  myBookings.forEach(booking => {
    const isSelected = booking.id === store.selectedGuestBookingId;
    const room = store.state.rooms.find(r => r.roomNumber === booking.roomNumber) || { type: "SingleRoom" };

    const item = document.createElement("div");
    item.className = `list-item ${isSelected ? 'selected' : ''}`;
    item.onclick = () => {
      store.selectedGuestBookingId = booking.id;
      renderGuestMyBookings();
    };

    item.innerHTML = `
      <div class="list-item-main">
        <h4>${booking.roomNumber} (${booking.id})</h4>
        <div class="list-item-sub"><i class="fa-solid fa-calendar"></i> ${booking.dateBookedFor} &bull; ${booking.numberOfDays} Nights</div>
      </div>
      <div class="list-item-side">
        <div class="list-item-price">$${booking.bookingCost.toFixed(2)}</div>
        <span class="badge ${booking.amountOwing > 0 ? 'badge-danger' : 'badge-success'}">
          ${booking.amountOwing > 0 ? `Due $${booking.amountOwing.toFixed(2)}` : 'Fully Paid'}
        </span>
      </div>
    `;
    listContainer.appendChild(item);
  });

  const selectedBooking = myBookings.find(b => b.id === store.selectedGuestBookingId);
  renderGuestMyBookingDetails(selectedBooking);
}

function renderGuestMyBookingDetails(booking) {
  const card = document.getElementById("guest-my-booking-details");
  if (!booking) {
    card.innerHTML = `<div style="padding: 3rem; text-align: center; color: var(--text-muted);">Select one of your reservations to manage details or make a payment.</div>`;
    return;
  }

  const room = store.state.rooms.find(r => r.roomNumber === booking.roomNumber) || {
    type: "SingleRoom",
    image: "images/single.jpg",
    description: "Deluxe suite"
  };

  card.innerHTML = `
    <div class="card-header">
      <h3><i class="fa-solid fa-bookmark text-primary"></i> Reservation: ${booking.id}</h3>
      <button class="btn btn-sm btn-outline-danger" onclick="cancelGuestBooking('${booking.id}')">
        <i class="fa-solid fa-xmark"></i> Cancel Booking
      </button>
    </div>
    <div class="card-body">
      <img src="${room.image || 'images/hotelfront.jpeg'}" alt="${booking.roomNumber}" class="room-hero-img" onerror="this.src='images/hotelfront.jpeg'">

      <div class="detail-meta-grid">
        <div class="meta-box">
          <span class="meta-box-label">Reserved Suite</span>
          <div class="meta-box-val text-accent">${booking.roomNumber}</div>
          <span class="text-muted" style="font-size: 0.75rem;">${room.type === 'SingleRoom' ? 'Single Suite' : 'Double Suite'}</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Check-in Date</span>
          <div class="meta-box-val">${booking.dateBookedFor}</div>
          <span class="text-muted" style="font-size: 0.75rem;">${booking.numberOfDays} Nights Stay</span>
        </div>
        <div class="meta-box">
          <span class="meta-box-label">Total Booking Fee</span>
          <div class="meta-box-val text-success">$${booking.bookingCost.toFixed(2)}</div>
        </div>
      </div>

      <div class="wallet-balance-box">
        <div class="balance-item">
          <span class="bal-label">Amount Paid</span>
          <h2 class="bal-val text-success">$${booking.amountPaid.toFixed(2)}</h2>
        </div>
        <div class="balance-item">
          <span class="bal-label">Amount Outstanding</span>
          <h2 class="bal-val ${booking.amountOwing > 0 ? 'text-danger' : 'text-muted'}">$${booking.amountOwing.toFixed(2)}</h2>
        </div>
      </div>

      ${booking.amountOwing > 0 ? `
        <div class="booking-form-box">
          <h4 style="margin-bottom: 0.5rem;"><i class="fa-solid fa-credit-card text-accent"></i> Settle Remaining Balance</h4>
          <p class="text-muted" style="font-size: 0.85rem; margin-bottom: 1rem;">Pay now with your wallet balance or card deposit.</p>
          <button class="btn btn-success" onclick="payOutstandingGuestBooking('${booking.id}')">
            <i class="fa-solid fa-lock"></i> Pay $${booking.amountOwing.toFixed(2)} Now
          </button>
        </div>
      ` : `
        <div class="booking-form-box" style="background: rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.3); text-align: center;">
          <i class="fa-solid fa-circle-check text-success"></i> <strong>Everything settled! We look forward to welcoming you.</strong>
        </div>
      `}
    </div>
  `;
}

function payOutstandingGuestBooking(bookingId) {
  const booking = store.state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  const guestProfile = store.state.guests.find(g => g.userId === store.currentUser.id);
  if (!guestProfile) return;

  if (guestProfile.balance < booking.amountOwing) {
    showToast(`Insufficient wallet funds ($${guestProfile.balance.toFixed(2)} available). Please top up first in Profile & Wallet.`, "error");
    return;
  }

  const due = booking.amountOwing;
  guestProfile.balance -= due;
  guestProfile.owing = Math.max(0, guestProfile.owing - due);
  booking.amountPaid += due;
  booking.amountOwing = 0;

  guestProfile.transactions.unshift({
    id: `TX-${Date.now().toString().slice(-4)}`,
    type: "Booking Settlement",
    amount: due,
    date: new Date().toISOString().split('T')[0],
    description: `Paid outstanding balance for ${booking.id}`
  });

  store.addActivity(`${store.currentUser.name} settled $${due.toFixed(2)} on booking ${booking.id}`, "fa-wallet", "text-success");
  store.saveState();

  updateGuestWalletChip();
  showToast("Outstanding payment completed!", "success");
  renderGuestMyBookings();
}

function cancelGuestBooking(bookingId) {
  const booking = store.state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  if (confirm(`Are you sure you want to cancel booking ${booking.id}?`)) {
    // Refund guest wallet for amount paid
    const guestProfile = store.state.guests.find(g => g.userId === store.currentUser.id);
    if (guestProfile && booking.amountPaid > 0) {
      guestProfile.balance += booking.amountPaid;
      guestProfile.owing = Math.max(0, guestProfile.owing - booking.amountOwing);
      guestProfile.transactions.unshift({
        id: `TX-${Date.now().toString().slice(-4)}`,
        type: "Cancellation Refund",
        amount: booking.amountPaid,
        date: new Date().toISOString().split('T')[0],
        description: `Full refund for cancelled reservation ${booking.id}`
      });
    }

    // Add to history
    store.state.history.unshift({
      id: booking.id,
      guestName: `${store.currentUser.name} ${store.currentUser.surname}`,
      roomNumber: booking.roomNumber,
      dateBookedFor: booking.dateBookedFor,
      numberOfDays: booking.numberOfDays,
      bookingCost: booking.bookingCost,
      status: "Cancelled by Guest"
    });

    store.state.bookings = store.state.bookings.filter(b => b.id !== bookingId);
    store.addActivity(`${store.currentUser.name} cancelled reservation ${booking.id}`, "fa-xmark", "text-muted");
    store.saveState();

    updateGuestWalletChip();
    showToast("Booking cancelled. Any paid funds have been refunded to your wallet.", "info");
    store.selectedGuestBookingId = null;
    renderGuestMyBookings();
  }
}

// ==================== GUEST VIEW: PROFILE & WALLET ====================
function renderGuestProfile() {
  const user = store.currentUser;
  const profile = store.state.guests.find(g => g.userId === user.id) || {
    phone: "",
    email: "",
    emergency: "",
    balance: 0,
    owing: 0,
    transactions: []
  };

  document.getElementById("prof-name").value = user.name;
  document.getElementById("prof-surname").value = user.surname;
  document.getElementById("prof-userid").value = user.id;
  document.getElementById("prof-dob").value = `${user.dob || '1992-05-12'} (${calculateAge(user.dob || '1992-05-12')} years old)`;

  document.getElementById("prof-email").value = profile.email || "";
  document.getElementById("prof-phone").value = profile.phone || "";
  document.getElementById("prof-emergency").value = profile.emergency || "";

  document.getElementById("prof-balance").textContent = `$${profile.balance.toFixed(2)}`;
  document.getElementById("prof-owing").textContent = `$${profile.owing.toFixed(2)}`;

  // Render transactions
  const txList = document.getElementById("prof-transactions-list");
  txList.innerHTML = "";

  if (!profile.transactions || profile.transactions.length === 0) {
    txList.innerHTML = `<div style="padding: 1.5rem; text-align: center; color: var(--text-muted);">No transaction logs recorded.</div>`;
    return;
  }

  profile.transactions.forEach(tx => {
    const item = document.createElement("div");
    item.className = "tx-item";
    item.innerHTML = `
      <div>
        <strong>${tx.type}</strong>
        <div class="text-muted" style="font-size: 0.8rem;">${tx.description} &bull; ${tx.date}</div>
      </div>
      <div class="text-success" style="font-weight: 700; font-size: 1.05rem;">
        +$${tx.amount.toFixed(2)}
      </div>
    `;
    txList.appendChild(item);
  });
}

function calculateAge(dobString) {
  const birth = new Date(dobString);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return Math.max(18, age);
}

function handleUpdateProfile(e) {
  e.preventDefault();
  const profile = store.state.guests.find(g => g.userId === store.currentUser.id);
  if (!profile) return;

  profile.email = document.getElementById("prof-email").value.trim();
  profile.phone = document.getElementById("prof-phone").value.trim();
  profile.emergency = document.getElementById("prof-emergency").value.trim();

  store.saveState();
  showToast("Contact details updated successfully!", "success");
}

function handleDepositWallet() {
  const input = document.getElementById("wallet-deposit-input");
  const amount = parseFloat(input.value) || 0;

  if (amount <= 0) {
    showToast("Please enter a valid deposit amount.", "error");
    return;
  }

  const profile = store.state.guests.find(g => g.userId === store.currentUser.id);
  if (!profile) return;

  profile.balance += amount;
  profile.transactions.unshift({
    id: `TX-${Date.now().toString().slice(-4)}`,
    type: "Wallet Deposit",
    amount,
    date: new Date().toISOString().split('T')[0],
    description: "Account balance fund top-up"
  });

  store.addActivity(`${store.currentUser.name} deposited $${amount.toFixed(2)} into wallet`, "fa-circle-dollar-to-slot", "text-success");
  store.saveState();

  updateGuestWalletChip();
  showToast(`Deposited $${amount.toFixed(2)} into your account wallet!`, "success");
  renderGuestProfile();
}

function handleChangePassword(e) {
  e.preventDefault();
  const newPwd = document.getElementById("prof-new-pwd").value;
  const confirmPwd = document.getElementById("prof-confirm-pwd").value;

  if (newPwd !== confirmPwd) {
    showToast("Passwords do not match!", "error");
    return;
  }

  if (newPwd.length < 3) {
    showToast("Password must be at least 3 characters.", "error");
    return;
  }

  const user = store.state.users.find(u => u.id === store.currentUser.id);
  if (user) {
    user.password = newPwd;
    store.currentUser.password = newPwd;
    sessionStorage.setItem("GrandLuxe_ActiveUser", JSON.stringify(store.currentUser));
    store.saveState();
    showToast("Password changed successfully!", "success");
    document.getElementById("prof-new-pwd").value = "";
    document.getElementById("prof-confirm-pwd").value = "";
  }
}

// ==================== TOAST & MODAL UTILITIES ====================
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;

  const icons = {
    success: "fa-circle-check text-success",
    error: "fa-circle-exclamation text-danger",
    info: "fa-circle-info text-info"
  };

  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideIn 0.25s ease reverse";
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}

function openModal() {
  document.getElementById("modal-container").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal-container").classList.add("hidden");
}

function toggleTheme() {
  const body = document.body;
  const icon = document.getElementById("theme-icon");
  if (body.classList.contains("theme-dark")) {
    body.classList.remove("theme-dark");
    body.classList.add("theme-light");
    icon.className = "fa-solid fa-sun";
  } else {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
    icon.className = "fa-solid fa-moon";
  }
}
