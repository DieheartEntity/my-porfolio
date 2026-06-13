# React Portfolio Website

## Student Information

Name: Yusuf Mujahid

Module: Web Development

Project: Personal Portfolio Website

---

## Project Overview

This project involved the development and deployment of a responsive personal portfolio website using React. The website was designed to showcase personal information, technical skills, projects, resume details, and contact information in a professional and user-friendly manner.

The portfolio includes the following sections:

* About Me
* Projects
* Skills
* Resume
* Contact

The website was developed with a responsive layout to ensure compatibility across desktop, tablet, and mobile devices.

---

## Technologies Used

* React.js
* JavaScript (ES6)
* HTML5
* CSS3
* Vite
* Git & GitHub

---

## Development Process

### Step 1: Project Setup

A React application was created using Vite.

```bash
npm create vite@latest
npm install
npm run dev
```

### Step 2: Component Development

The application was divided into reusable components:

* Navbar.jsx
* About.jsx
* Projects.jsx
* Skills.jsx
* Resume.jsx
* Contact.jsx

This modular approach improved maintainability and code organization.

### Step 3: Styling

CSS was used to create:

* Responsive layouts
* Project cards
* Navigation bar
* Hero section
* Skills badges
* Mobile-friendly design

Media queries were implemented to improve responsiveness on smaller screens.

---

## Performance Optimization

### Component Lazy Loading

React.lazy() and Suspense were used to load components only when required.

Example:

```jsx
const Projects = lazy(() => import("./components/Projects"));
```

### Image Lazy Loading

Images were optimized using:

```html
loading="lazy"
```

This reduced initial page load time.

### Production Build

The project was optimized using:

```bash
npm run build
```

This generated minified JavaScript and CSS files for improved performance.

---

## Testing

The website was tested to ensure:

* Navigation links function correctly
* Responsive design works across devices
* Resume download button functions correctly
* Contact information displays properly

### Browser Testing

The application was tested on:

* Google Chrome
* Microsoft Edge
* Mozilla Firefox

---

## Deployment Process

### GitHub

The project was uploaded to GitHub using:

```bash
git init
git add .
git commit -m "Portfolio Website"
git push origin main
```

### Netlify Deployment

1. Connected GitHub repository to Netlify.
2. Selected build command:

```bash
npm run build
```

3. Selected publish directory:

```bash
dist
```

4. Deployed the application successfully.

---

## Challenges Faced

### Challenge 1: Component Structure

Initially, the application code was difficult to manage because all content was placed in a single file.

Solution:
The application was divided into reusable React components.

### Challenge 2: Responsive Design

The layout appeared inconsistent on smaller screens.

Solution:
CSS Flexbox, Grid, and Media Queries were implemented to improve responsiveness.

### Challenge 3: Performance Optimization

Large assets increased loading times.

Solution:
Lazy loading was implemented for both components and images.

---

## Conclusion

The project successfully demonstrates the use of React for building a modern and responsive portfolio website. The application was optimized using lazy loading and production builds, and deployed successfully using Netlify. The final result provides a professional platform for showcasing skills, projects, and contact information.
