# Danish | Full Stack Web Developer Portfolio

A responsive, single-page personal portfolio built with plain HTML, CSS and JavaScript. It presents my summary, projects, skills, education and contact details, with a 3D hero cube, dark/light mode and a downloadable CV.

## Features

- **Dark and light mode** with a toggle button. The choice is saved in `localStorage`.
- **3D hero cube** showing my tech stack icons. It spins on its own and follows the mouse on hover.
- **Typing effect** in the hero section.
- **3D tilt effect** on project cards, skill tiles and the education card.
- **Scroll reveal animations** for each section.
- **Contact form** with validation. It opens the visitor's email app with the message ready to send, so no backend is needed.
- **Download CV** button linking to the resume PDF.
- **Responsive layout** for mobile, tablet and desktop.
- **Reduced motion support** that turns animations off for users who prefer it.

## Sections

1. **Home:** introduction, CV download and contact links
2. **About / Summary**
3. **Projects**
4. **Skills**
5. **Education**
6. **Contact**

## Projects Featured

| Project | Tech stack | Highlights |
|---|---|---|
| Full Stack Dynamic Faculty Website | Core PHP, MySQL | Role-based access (Admin, HoD, Teacher, Student), secure login, CRUD admin panel, AJAX search |
| Employee Management System | HTML, CSS, JavaScript | CRUD, dashboard statistics, search, filter and sort, Local Storage, form validation, toasts, dark mode |
| Weather Dashboard | HTML, CSS, JavaScript | City search, 5-day forecast, Geolocation API, °C/°F toggle, search history, animated sky background |

## Tech Stack

- **HTML5** for structure and semantic markup
- **CSS3** for custom properties, Grid, Flexbox, 3D transforms, animations and media queries
- **JavaScript (vanilla)** for theme toggle, typing effect, tilt, scroll reveal and form handling
- **Font Awesome 6.5.1** (CDN) for icons
- **Google Fonts** (Syne and Outfit) for typography

## Project Structure

```
danish-portfolio/
├── index.html          # Page structure and content
├── css/
│   └── style.css       # All styles, themes, animations, responsive rules
├── js/
│   └── script.js       # Interactivity (theme, typing, tilt, reveal, form)
└── assets/
    └── Danish_Resume.pdf   # CV linked from the Download CV buttons
```

## Getting Started

No build step or dependencies are needed.

1. Clone or download the repository:
   ```bash
   git clone https://github.com/<your-username>/<your-repo>.git
   cd danish-portfolio
   ```
2. Open `index.html` in your browser, or serve the folder locally:
   ```bash
   npx serve .
   # or
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000` (or the URL shown by your server).

An internet connection is needed to load the Google Fonts and Font Awesome icons from their CDNs.

## Customization

- **Content:** edit the text in `index.html` (summary, projects, skills, education, contact details).
- **Project GitHub links:** open `js/script.js` and replace the `'#'` values in the `repos` object with your real repository URLs:
  ```js
  const repos = {
    faculty: 'https://github.com/<your-username>/<faculty-repo>',
    employee: 'https://github.com/<your-username>/<employee-repo>',
    weather: 'https://github.com/<your-username>/<weather-repo>'
  };
  ```
- **Typing effect text:** change the `words` array in `js/script.js`.
- **Colors and theme:** edit the CSS variables at the top of `css/style.css`.
- **Resume:** replace `assets/Danish_Resume.pdf` with your latest CV (keep the same file name, or update the links in `index.html`).

## Deployment

Because the site is fully static, it can be hosted for free on:

- **GitHub Pages:** push the repo, then go to Settings, then Pages, and select the main branch.
- **Netlify** or **Vercel:** drag and drop the folder, or connect the repository.

## Browser Support

Works in current versions of Chrome, Edge, Firefox and Safari.

## Author

**Danish**, Software Engineering student at the University of Sindh, Jamshoro, Pakistan.
Looking for a software engineering internship.

- GitHub: [github.com/dani7-dev](https://github.com/dani7-dev)
- Email: danishbheel786@gmail.com

## License

This project is open for personal use and learning. Add a license file (for example MIT) if you want to allow reuse.
