<template>
  <b-container fluid>
    <b-row>
      <!-- Left sticky header -->
      <b-col
        cols="12"
        lg="6"
        class="d-flex flex-column justify-content-center"
        style="position: sticky; top: 0; height: 100vh; padding-right: 2rem; padding-left: 10rem"
      >
        <header class="top-0 d-flex flex-column justify-content-between vh-100 p-5">
          <div class="d-flex flex-column align-items-start gap-2 p-5">
            <h1 class="fw-bold text-light display-5">Giorgi Butiashvili</h1>
            <h4 class="mt-3 fs-5 fw-semibold">Front End Engineer</h4>
            <p class="mt-4">I build accessible, pixel-perfect digital experiences for the web.</p>

            <nav class="d-none d-lg-block">
              <ul class="mt-5 list-unstyled p-0">
                <li class="mb-3 parent" :class="{ active: activeSection === 'about' }">
                  <a href="#about" class="d-flex align-items-center text-decoration-none">
                    <span class="nav-indicator me-2"></span>
                    <span class="nav-text fw-bold">ABOUT</span>
                  </a>
                </li>
                <li class="mb-3 parent" :class="{ active: activeSection === 'experience' }">
                  <a href="#experience" class="d-flex align-items-center text-decoration-none">
                    <span class="nav-indicator me-2"></span>
                    <span class="nav-text fw-bold">EXPERIENCE</span>
                  </a>
                </li>
                <li class="parent" :class="{ active: activeSection === 'projects' }">
                  <a href="#projects" class="d-flex align-items-center text-decoration-none">
                    <span class="nav-indicator me-2"></span>
                    <span class="nav-text fw-bold">PROJECTS</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <!-- Social Icons at bottom -->
          <div class="d-flex flex-column align-items-start gap-3 p-5">
            <ul class="d-flex gap-3 list-unstyled">
              <li>
                <a
                  href="https://github.com/giobutiashvili"
                  target="_blank "
                  style="color: #6b7280; font-size: 2rem"
                >
                  <font-awesome-icon :icon="['fab', 'github']" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/bad.boy.from.real.life"
                  target="_blank"
                  style="color: #6b7280; font-size: 2rem"
                >
                  <font-awesome-icon :icon="['fab', 'facebook']" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/giorgi-butiashvili-83b200268/"
                  target="_blank"
                  style="color: #6b7280; font-size: 2rem"
                >
                  <font-awesome-icon :icon="['fab', 'linkedin']" />
                </a>
              </li>
              <li>
                <a href="/files/CV.pdf" download style="color: #6b7280; font-size: 2rem">
                  <font-awesome-icon :icon="['fas', 'file-pdf']" />
                </a>
              </li>
            </ul>
          </div>
        </header>
      </b-col>

      <!-- Right section -->
      <b-col cols="12" lg="6" class="d-flex flex-column align-items-center justify-content-center">
        <section id="about" class="mb-5 mt-5 p-5 mr-5">
          <h3 class="about-text">
            I’m <span class="highlight">Giorgi Butiashvili</span>, a
            <span class="highlight">Front-End Engineer</span> focused on building clean, fast, and
            accessible digital experiences. I specialize in
            <span class="highlight">JavaScript</span>, <span class="highlight">Vue.js</span>,
            <span class="highlight">HTML/CSS</span>, responsive UI, and creating
            <span class="highlight">pixel-perfect</span> interfaces that feel smooth and intuitive.
            Alongside front-end engineering, I work with <span class="highlight">Laravel</span>,
            which allows me to build
            <span class="highlight">full-stack applications</span> end-to-end — from clean
            <span class="highlight">REST APIs</span> to dynamic, interactive
            <span class="highlight">user interfaces</span>. I care deeply about
            <span class="highlight">performance</span>, <span class="highlight">UI polish</span>,
            <span class="highlight">code quality</span>, and creating products that deliver real
            value. My goal is to build seamless digital experiences that look great, work fast, and
            scale well. When I’m not coding, I’m usually exploring new technologies, improving my
            problem-solving skills, or working on projects that push my creativity forward.
          </h3>
        </section>

        <section id="experience">
          <h2>Main Section</h2>
          <p>
            I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that
            blend thoughtful design with robust engineering. My favorite work lies at the
            intersection of design and development, creating experiences that not only look great
            but are meticulously built for performance and usability. Currently, I'm a Senior
            Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the
            creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our
            platform meets web accessibility standards and best practices to deliver an inclusive
            user experience. In the past, I've had the opportunity to develop software across a
            variety of settings — from advertising agencies and large corporations to start-ups and
            small digital product studios. Additionally, I also released a comprehensive video
            course a few years ago, guiding learners through building a web app with the Spotify
            API. In my spare time, I’m usually climbing, playing tennis, hanging out with my wife
            and two cats, or running around Hyrule searching for Korok seeds K o r o k s e e d s .
          </p>
        </section>
        <section id="projects">
          <h2>Main Section</h2>
          <p>
            I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that
            blend thoughtful design with robust engineering. My favorite work lies at the
            intersection of design and development, creating experiences that not only look great
            but are meticulously built for performance and usability. Currently, I'm a Senior
            Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the
            creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our
            platform meets web accessibility standards and best practices to deliver an inclusive
            user experience. In the past, I've had the opportunity to develop software across a
            variety of settings — from advertising agencies and large corporations to start-ups and
            small digital product studios. Additionally, I also released a comprehensive video
            course a few years ago, guiding learners through building a web app with the Spotify
            API. In my spare time, I’m usually climbing, playing tennis, hanging out with my wife
            and two cats, or running around Hyrule searching for Korok seeds K o r o k s e e d s .
          </p>
          <p>
            I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that
            blend thoughtful design with robust engineering. My favorite work lies at the
            intersection of design and development, creating experiences that not only look great
            but are meticulously built for performance and usability. Currently, I'm a Senior
            Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the
            creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our
            platform meets web accessibility standards and best practices to deliver an inclusive
            user experience. In the past, I've had the opportunity to develop software across a
            variety of settings — from advertising agencies and large corporations to start-ups and
            small digital product studios. Additionally, I also released a comprehensive video
            course a few years ago, guiding learners through building a web app with the Spotify
            API. In my spare time, I’m usually climbing, playing tennis, hanging out with my wife
            and two cats, or running around Hyrule searching for Korok seeds K o r o k s e e d s .
          </p>
          <p>
            I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that
            blend thoughtful design with robust engineering. My favorite work lies at the
            intersection of design and development, creating experiences that not only look great
            but are meticulously built for performance and usability. Currently, I'm a Senior
            Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the
            creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our
            platform meets web accessibility standards and best practices to deliver an inclusive
            user experience. In the past, I've had the opportunity to develop software across a
            variety of settings — from advertising agencies and large corporations to start-ups and
            small digital product studios. Additionally, I also released a comprehensive video
            course a few years ago, guiding learners through building a web app with the Spotify
            API. In my spare time, I’m usually climbing, playing tennis, hanging out with my wife
            and two cats, or running around Hyrule searching for Korok seeds K o r o k s e e d s .
          </p>
          <p>
            I’m a developer passionate about crafting accessible, pixel-perfect user interfaces that
            blend thoughtful design with robust engineering. My favorite work lies at the
            intersection of design and development, creating experiences that not only look great
            but are meticulously built for performance and usability. Currently, I'm a Senior
            Front-End Engineer at Klaviyo, specializing in accessibility. I contribute to the
            creation and maintenance of UI components that power Klaviyo’s frontend, ensuring our
            platform meets web accessibility standards and best practices to deliver an inclusive
            user experience. In the past, I've had the opportunity to develop software across a
            variety of settings — from advertising agencies and large corporations to start-ups and
            small digital product studios. Additionally, I also released a comprehensive video
            course a few years ago, guiding learners through building a web app with the Spotify
            API. In my spare time, I’m usually climbing, playing tennis, hanging out with my wife
            and two cats, or running around Hyrule searching for Korok seeds K o r o k s e e d s .
          </p>
        </section>
      </b-col>
    </b-row>
  </b-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
const activeSection = ref("about");

onMounted(() => {
  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = entry.target.id;
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((sec) => observer.observe(sec));
});
</script>

<style scoped>
.nav-indicator {
  width: 2rem;
  height: 1px;
  background-color: #475569;
  transition: all 0.3s ease;
}
.nav-text {
  color: #6b7280;
}
.parent:hover .nav-text {
  color: #e5e7eb;
}
.parent:hover .nav-indicator {
  width: 4rem;
  background-color: #e5e7eb;
}
.parent.active .nav-text {
  color: #e5e7eb;
}

.parent.active .nav-indicator {
  width: 4rem;
  background-color: #e5e7eb;
}
.about-text {
  color: rgb(148 163 184);
  font-weight: 400;
  line-height: 1.7;
  font-size: 18px;
}

.highlight {
  color: white;
  font-weight: 600;
}
</style>
