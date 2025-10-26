# EduMap - Educational Resource Mapping Platform

![EduMap Banner](https://img.shields.io/badge/React-18.2.0-blue) ![License](https://img.shields.io/badge/license-MIT-green) ![Status](https://img.shields.io/badge/status-production-success)

## 🎓 Overview

EduMap is an interactive GIS-based web application designed to visualize and analyze educational institutions across regions. Built with modern web technologies, it provides an intuitive interface for exploring schools, colleges, and universities with detailed information about facilities, demographics, and contact details.

**Live Demo:** https://edumap-demo.vercel.app/

**Portfolio Project by:** Abdul Aziz - React Developer & AI Lecturer

---

## ✨ Key Features

### 🗺️ Interactive Mapping
- **Real-time Map Visualization**: Interactive Leaflet-based map with custom markers
- **Institution Clustering**: Smart clustering for better visualization of dense areas
- **Custom Markers**: Color-coded markers by institution type
- **Smooth Navigation**: Fly-to animation when selecting institutions
- **Responsive Legend**: Clear legend showing institution types

### 🔍 Advanced Filtering
- **Multi-level Filters**: Filter by type, education level, and district
- **Real-time Search**: Instant search across institution names and locations
- **Filter Indicators**: Visual feedback for active filters
- **Quick Clear**: One-click filter reset

### 📊 Data Visualization
- **Statistical Dashboard**: Comprehensive overview of education statistics
- **Interactive Charts**: 
  - Pie chart for institution type distribution
  - Bar charts for district comparison
  - Student distribution by education level
- **Key Metrics Cards**: Total institutions, students, faculty, and ratios
- **Responsive Charts**: Fully responsive visualizations using Recharts

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Mobile-optimized interactions
- **Collapsible Sidebar**: Space-efficient design for smaller screens
- **Adaptive Layouts**: Grid layouts adjust to screen size

### 🎨 Modern UI/UX
- **Clean Interface**: Minimalist design focusing on content
- **Smooth Animations**: Fade-in effects and transitions
- **Intuitive Navigation**: Easy-to-use interface
- **Accessibility**: ARIA labels and keyboard navigation support

---

## 🛠️ Technology Stack

### Frontend
- **React 18.2**: Modern React with hooks
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework
- **React Leaflet**: React components for Leaflet maps
- **Recharts**: Composable charting library
- **Lucide React**: Beautiful icon library

### Mapping & GIS
- **Leaflet**: Open-source JavaScript mapping library
- **OpenStreetMap**: Free map tiles
- **Custom Markers**: SVG-based custom map markers

### Development Tools
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixing

---

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/edumap-demo.git
   cd edumap-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:3000
   ```

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
edumap-demo/
├── public/                  # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx      # Top navigation bar
│   │   ├── Sidebar.jsx     # Institution list & filters
│   │   ├── MapView.jsx     # Interactive map component
│   │   ├── InstitutionDetails.jsx  # Detail modal
│   │   └── Dashboard.jsx   # Statistics dashboard
│   ├── data/
│   │   └── institutions.js # Sample institution data
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # React entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── README.md             # Project documentation
```

---

## 🎯 Component Architecture

### App.jsx (Main Container)
- Manages global state
- Handles modal visibility
- Coordinates between components

### Header
- Application branding
- Navigation controls
- Dashboard toggle

### Sidebar
- Institution list
- Search functionality
- Multi-level filters
- Filter controls

### MapView
- Leaflet map integration
- Custom markers
- Popups
- Fly-to navigation
- Legend display

### InstitutionDetails
- Full institution information
- Contact details
- Facilities list
- Key statistics
- Student-faculty ratio

### Dashboard
- Statistical overview
- Interactive charts
- Key metrics
- District comparisons

---

## 🔧 Customization

### Adding New Institutions

Edit `src/data/institutions.js`:

```javascript
{
  id: 16,
  name: "Your Institution Name",
  type: "University", // or College, High School, Primary School
  level: "Higher Education",
  coordinates: [latitude, longitude],
  district: "District Name",
  students: 1000,
  faculty: 50,
  established: 2020,
  facilities: ["Library", "Lab"],
  contact: {
    phone: "+92-XXX-XXXXXXX",
    email: "info@institution.edu"
  },
  description: "Description here"
}
```

### Changing Map Center

Modify `MapView.jsx`:

```javascript
const center = [latitude, longitude]; // Default: [26.5, 68.5]
const zoom = 7; // Adjust zoom level
```

### Customizing Colors

Edit `tailwind.config.js` for theme colors or modify marker colors in `MapView.jsx`.

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Netlify

```bash
npm run build
# Upload dist folder to Netlify
```

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase init hosting
npm run build
firebase deploy
```

---

## 📊 Data Management

### Current Implementation
- Static JSON data in `src/data/institutions.js`
- Client-side filtering and search

### Recommended Enhancements
- **Firebase Integration**: Real-time data updates
- **REST API**: Backend API for data management
- **Admin Panel**: CRUD operations for institutions
- **Data Import**: CSV/Excel import functionality
- **Export Features**: Download filtered data

---

## 🌟 Features to Add

### Phase 2 Enhancements
- [ ] User authentication (Firebase Auth)
- [ ] Favorite institutions
- [ ] Route planning between institutions
- [ ] Heatmap visualization
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Print/PDF export
- [ ] Share functionality
- [ ] Comparison tool
- [ ] Mobile app (React Native)

---

## 🐛 Known Issues & Solutions

### Map Not Displaying
- Ensure Leaflet CSS is loaded
- Check internet connection for map tiles
- Verify coordinates format [lat, lng]

### Markers Not Showing
- Clear browser cache
- Check custom icon implementation
- Verify institution coordinates

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 About the Developer

**Abdul Aziz**
- React Developer | AI Lecturer
- Specializing in: React.js, Next.js, GIS Mapping, Educational Systems
- Experienced in: Government-scale projects, Full-stack development
- Location: Sukkur, Sindh, Pakistan

### Connect with Me
- **Upwork**: [Your Upwork Profile]
- **LinkedIn**: [Your LinkedIn]
- **GitHub**: [Your GitHub]
- **Email**: [Your Email]

---

## 🙏 Acknowledgments

- OpenStreetMap contributors for map data
- Leaflet.js team for mapping library
- React and Vite teams for development tools
- Tailwind CSS for styling framework
- Recharts for data visualization

---

## 📞 Support

For questions, issues, or feature requests:
- Open an issue on GitHub
- Contact via Upwork
- Email: [your-email@example.com]

---

## 🎓 Educational Use

This project demonstrates:
- ✅ Modern React development practices
- ✅ GIS integration in web applications
- ✅ Data visualization techniques
- ✅ Responsive design implementation
- ✅ Component-based architecture
- ✅ State management patterns
- ✅ Clean code principles

Perfect for portfolio demonstrations and educational purposes!

---

**Built with ❤️ by Abdul Aziz**
