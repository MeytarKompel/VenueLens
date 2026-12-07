# VenueLens

VenueLens is a responsive web application built with React that allows users to explore venues, view detailed information, and manage their favorite venues.

The project focuses on building a modern, user-friendly interface using reusable React components, client-side routing, and dynamic data rendering.

## Features

- **Venue Discovery** – Browse available venues and explore their details.
- **Venue Details** – View venue images, locations, ratings, capacity, pricing, and descriptions.
- **Amenities** – Explore the amenities offered by each venue.
- **Accessibility Information** – Check whether a venue is accessible.
- **Favorites Management** – Add and remove venues from a favorites list.
- **Notifications** – Receive feedback when adding or removing favorites.
- **Responsive Design** – Layouts designed to adapt to different screen sizes.
- **Navigation** – Navigate between pages using React Router.



## 🛠️ Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![React Toastify](https://img.shields.io/badge/React_Toastify-FF6B6B?style=for-the-badge)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)



## Project Structure

```text
src/
├── components/
│   ├── BackButton/
│   ├── Footer/
│   ├── Header/
│   └── ...
├── pages/
│   ├── HomePage/
│   ├── VenuePage/
│   ├── FavoritesPage/
│   └── PageNotFound/
├── data/
│   └── venues.json
├── App.jsx
└── App.css
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/MeytarKompel/VenueLens.git
```

Navigate to the project directory:

```bash
cd VenueLens
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## How It Works

VenueLens uses local JSON data to display venue information dynamically.

Users can browse venues, open individual venue pages, and add or remove venues from their favorites.

The application uses React state to manage favorites and React Router for navigation between pages.

## Future Improvements

Potential future enhancements include:

- Advanced venue search and filtering
- User authentication
- Backend API integration
- Database integration
- Persistent favorites
- Venue booking functionality

## Author

**Meytar Kompel**

GitHub: https://github.com/MeytarKompel

## License

No license has been specified for this project.