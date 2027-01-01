# 🎵 Melody Music School

A single-page landing site for a fictional music school in Samarqand, built with plain **HTML, CSS and vanilla JavaScript** — no framework, no build step. The interface is in Uzbek (new Latin alphabet).

![Desktop home](screenshots/desktop-home.webp)

## ✨ Features

- 🧭 **Sticky navbar** that tightens on scroll, highlights the section in view, and collapses into a hamburger menu below 768 px
- 🎼 **Hero** with animated counters (500 students, 15 teachers, 12 directions, 120 successful graduates) and floating instrument cards
- 🏫 **About** section with four reasons to choose the school
- 📚 **12 courses** rendered from a data array: photo, category, description, duration, lessons, students, price (söm) and level
- 👨‍🏫 **6 teachers** rendered from a data array: photo, specialty, experience, student count and achievement badges
- 📞 **Contact form** with client-side validation (name, email, optional phone, message), success and error states, and no page reload
- 🔗 Every course card's contact button scrolls to the form and pre-fills the message with the course name
- 📱 Responsive layout from 390 px phones to wide desktops

## 🖼️ Screenshots

| Courses | Teachers |
|---|---|
| ![Courses](screenshots/desktop-courses.webp) | ![Teachers](screenshots/desktop-teachers.webp) |

![Contact form after a successful submit](screenshots/desktop-contact.webp)

| Mobile home | Mobile menu | Mobile courses | Mobile teachers |
|---|---|---|---|
| ![Mobile home](screenshots/mobile-home.webp) | ![Mobile menu](screenshots/mobile-menu.webp) | ![Mobile courses](screenshots/mobile-courses.webp) | ![Mobile teachers](screenshots/mobile-teachers.webp) |

## 🛠️ Tech stack

| Part | Used |
|---|---|
| Markup | HTML5 |
| Styles | CSS3 (Grid, Flexbox, gradients, backdrop blur, keyframe animations) |
| Behaviour | Vanilla JavaScript (IntersectionObserver, FormData, localStorage) |
| Icons | Font Awesome Free 6.5.1 (CDN) |
| Fonts | Poppins and Inter (Google Fonts) |
| Photos | Unsplash image URLs |

## 🚀 Getting started

```bash
git clone https://github.com/Iqbolshoh/html-music-school.git
cd html-music-school
python3 -m http.server 8000   # or just open index.html in a browser
```

Then open <http://localhost:8000>. An internet connection is needed for the fonts, icons and photos, which load from CDNs.

## 📂 Project structure

```
html-music-school/
├── index.html      # Page markup: navbar, hero, about, courses, teachers, contact, footer
├── style.css       # All styles and responsive rules
├── script.js       # Navbar, counters, course/teacher data + rendering, contact form
├── screenshots/    # README screenshots (WebP)
├── LICENSE
└── README.md
```

## ✏️ Editing content

- **Courses** — add or change an object in the `courses` array in `script.js` (`title`, `category`, `icon`, `image`, `desc`, `duration`, `lessons`, `price`, `level`, `age`, `students`).
- **Teachers** — edit the `teachers` array in `script.js` (`name`, `specialty`, `icon`, `image`, `desc`, `experience`, `students`, `achievements`).
- **Contacts, address and hours** — plain text in `index.html`.

## 📝 Notes

- The site has **no backend**. A valid contact-form message is saved in the visitor's browser (`localStorage`, key `melodySchoolMessages`) and the success message is shown; nothing is sent anywhere. To receive messages, point the form's submit handler in `script.js` at your own endpoint or form service.
- The school, teachers, prices, phone number and address are demo content. The Saksafon and Flayta cards use general music photos (a jazz trumpet and sheet music), and Domra and Rubob share a guitar photo.
- The social icons in the contact block link to `#` placeholders.

## 📜 License

Released under the [MIT License](LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and talking about tech, business and creative ideas. You can reach me on any of these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
