
/* =====================================================
   BRIAN MAWEU | CTIC ACADEMIC E-PORTFOLIO
   Complete JavaScript Replacement
===================================================== */

"use strict";

const $ = (selector) => document.querySelector(selector);

/* =====================================================
   1. LEARNING JOURNEY
===================================================== */

const journeyItems = [
  {
    number: "01",
    stage: "FOUNDATION",
    title: "Understanding International Education",
    description: "Exploring the purpose of international education and how it prepares learners to participate meaningfully in an interconnected world.",
    lessons: [
      "Understanding international education.",
      "Exploring different educational perspectives.",
      "Recognising the purpose of international curricula."
    ],
    application: "This foundation encourages a broader understanding of education and the importance of developing learners who think critically and appreciate different perspectives."
  },
  {
    number: "02",
    stage: "CURRICULUM DEVELOPMENT",
    title: "Exploring International Curriculum Frameworks",
    description: "Understanding curriculum structures, learning expectations and how teachers organise content into meaningful learning experiences.",
    lessons: [
      "British National Curriculum and curriculum structure.",
      "Cambridge international education.",
      "Curriculum planning and learning objectives.",
      "Assessment and curriculum expectations."
    ],
    application: "In Physics, curriculum understanding supports the logical progression of scientific concepts, from foundational knowledge to advanced investigations."
  },
  {
    number: "03",
    stage: "PEDAGOGICAL DEVELOPMENT",
    title: "Developing Teaching and Learning Approaches",
    description: "Exploring learning theories, teaching strategies and the importance of creating environments that encourage active learner participation.",
    lessons: [
      "Understanding different learning theories.",
      "Exploring learner-centred teaching.",
      "Inclusive classroom practices.",
      "Multiple Intelligences and learner differences."
    ],
    application: "Physics lessons can incorporate demonstrations, guided investigations, group discussions and problem-solving activities to develop scientific understanding."
  },
  {
    number: "04",
    stage: "COLLABORATIVE LEARNING",
    title: "Collaboration, Technology and Innovation",
    description: "Developing teamwork, communication and digital skills through collaborative academic activities and technology-supported learning.",
    lessons: [
      "Collaborative assignments and presentations.",
      "ICT applications in education.",
      "Assistive technologies.",
      "Ethical and responsible technology use."
    ],
    application: "Digital simulations, collaborative investigations and multimedia resources can support the teaching of complex Physics concepts."
  },
  {
    number: "05",
    stage: "ASSESSMENT AND APPLICATION",
    title: "Applying Learning in the Classroom",
    description: "Connecting educational theories and teaching strategies with practical classroom decisions, assessment and feedback.",
    lessons: [
      "Formative and summative assessment.",
      "Self-assessment and peer assessment.",
      "Project-based and performance-based assessment.",
      "Feedback and learner engagement."
    ],
    application: "A Physics teacher can use practical experiments, questioning and learner explanations to assess understanding and identify misconceptions."
  },
  {
    number: "06",
    stage: "PROFESSIONAL GROWTH",
    title: "Reflection and Future Professional Practice",
    description: "Evaluating learning experiences, recognising areas for improvement and considering how new knowledge can influence future teaching.",
    lessons: [
      "Reflective teaching practice.",
      "Professional development.",
      "Inclusive classroom environments.",
      "Continuous improvement and lifelong learning."
    ],
    application: "Reflection helps a Physics teacher evaluate learner understanding, teaching effectiveness and the adjustments needed to improve learning."
  }
];

function renderJourney() {
  const container = $("#journey-grid");
  if (!container) return;

  container.innerHTML = journeyItems.map(item => `
    <article class="journey-card">
      <div class="journey-card-top">
        <span class="journey-number">${item.number}</span>
        <span class="journey-stage">${item.stage}</span>
      </div>

      <h3>${item.title}</h3>
      <p>${item.description}</p>

      <h4>KEY LEARNING EXPERIENCES</h4>
      <ul>
        ${item.lessons.map(lesson => `<li>${lesson}</li>`).join("")}
      </ul>

      <div class="journey-card-footer">
        <span>↗</span>
        <span>Application to Physics teaching</span>
      </div>

      <p>${item.application}</p>
    </article>
  `).join("");
}


/* =====================================================
   2. COURSE UNITS
===================================================== */

const courseUnits = [
  {
    number: "01",
    title: "British National Curriculum (BNC)",
    category: "CURRICULUM FRAMEWORK",
    symbol: "▤",
    overview: "This unit explores the organisation, structure and principles of the British National Curriculum. It considers how learning is organised across different stages and how teachers use curriculum expectations to plan meaningful learning experiences.",
    concepts: [
      ["Curriculum Structure", "Understanding key stages, subjects, programmes of study and the progression of learning."],
      ["Learning Objectives", "Developing clear learning intentions and success criteria that guide classroom instruction."],
      ["Curriculum Planning", "Organising content, activities, resources and assessment to support learning progression."],
      ["Assessment", "Using assessment to monitor understanding, identify gaps and inform teaching decisions."],
      ["Differentiation", "Adapting instruction and learning activities to respond to different learner needs."]
    ],
    outcomes: [
      "Explain the structure and purpose of the British National Curriculum.",
      "Interpret curriculum objectives and translate them into lesson plans.",
      "Plan learning experiences that support progression.",
      "Connect assessment with curriculum expectations.",
      "Consider differentiation when planning instruction."
    ],
    physics: "In Physics, curriculum planning helps organise concepts such as forces, energy, electricity, waves and motion into a logical learning progression. For example, when teaching electricity, learners can first investigate basic electrical components before progressing to circuit diagrams, current, voltage and resistance. Practical activities and assessment questions help establish whether learners are ready for more advanced concepts.",
    reflection: "How can curriculum planning ensure that learners develop both theoretical understanding and practical scientific skills?"
  },
  {
    number: "02",
    title: "ICT Applications in Education",
    category: "EDUCATIONAL TECHNOLOGY",
    symbol: "⌘",
    overview: "This unit examines the role of Information and Communication Technology in education. It considers how digital resources, educational software and technology-supported activities can improve access, engagement and the learning experience.",
    concepts: [
      ["Technology Integration", "Selecting appropriate technology to support specific learning objectives."],
      ["Digital Learning Resources", "Using multimedia, online materials and interactive resources to communicate ideas."],
      ["Interactive Learning", "Encouraging participation through simulations, digital activities and collaborative platforms."],
      ["Digital Literacy", "Developing the ability to access, evaluate, create and communicate information responsibly."],
      ["Responsible Technology Use", "Considering online safety, privacy, accessibility and ethical digital behaviour."]
    ],
    outcomes: [
      "Identify suitable ICT tools for different educational purposes.",
      "Explain how technology can support teaching and learning.",
      "Select digital resources that match learning objectives.",
      "Consider accessibility and responsible technology use.",
      "Evaluate technology-supported activities."
    ],
    physics: "Technology can make abstract Physics concepts easier to explore. For example, learners studying projectile motion can use a simulation to investigate how changing launch angles and initial velocities affects the trajectory of an object. Digital demonstrations can also support topics such as waves, electricity and magnetism. Technology should complement practical investigations rather than replace meaningful experiments.",
    reflection: "How can technology help learners understand scientific concepts that are difficult to observe directly?"
  },
  {
    number: "03",
    title: "International Baccalaureate (IB)",
    category: "INQUIRY-BASED EDUCATION",
    symbol: "◎",
    overview: "This unit explores the philosophy and educational approach of the International Baccalaureate. Particular attention is given to inquiry, learner agency, international-mindedness and the development of independent and responsible learners.",
    concepts: [
      ["IB Educational Philosophy", "Understanding the commitment to developing knowledgeable, caring and internationally minded learners."],
      ["Inquiry-Based Learning", "Encouraging learners to ask questions, investigate problems and construct explanations."],
      ["Learner Agency", "Giving learners opportunities to make meaningful decisions about their learning."],
      ["Approaches to Learning", "Developing thinking, communication, research, social and self-management skills."],
      ["International-Mindedness", "Appreciating different perspectives and understanding issues beyond local contexts."]
    ],
    outcomes: [
      "Describe the educational philosophy of the IB.",
      "Explain the importance of inquiry-based learning.",
      "Recognise the role of learner agency.",
      "Explore approaches to teaching and learning.",
      "Connect classroom learning with global perspectives."
    ],
    physics: "Inquiry-based Physics teaching begins with questions that encourage learners to investigate scientific phenomena. For example, learners can investigate why objects with different masses may fall at similar rates under ideal conditions. The teacher encourages predictions, investigations, evidence gathering and scientific discussion instead of immediately providing the explanation.",
    reflection: "How can inquiry-based learning change the way learners approach scientific questions?"
  },
  {
    number: "04",
    title: "International General Certificate of Secondary Education (IGCSE)",
    category: "INTERNATIONAL CURRICULUM",
    symbol: "▥",
    overview: "This unit examines the Cambridge international secondary education framework and its approach to subject learning, curriculum specifications and assessment. It considers how teachers align lesson planning, learning activities and assessment with subject expectations.",
    concepts: [
      ["Cambridge Curriculum Framework", "Understanding the structure, expectations and organisation of international secondary education."],
      ["Subject Specifications", "Using subject syllabuses to identify content, skills and assessment expectations."],
      ["Assessment and Examinations", "Understanding assessment objectives and how learner achievement is evaluated."],
      ["Practical Learning", "Recognising the importance of practical investigation and subject-specific skills."],
      ["Independent Learning", "Supporting learners to develop responsibility, problem-solving and independent study habits."]
    ],
    outcomes: [
      "Explain the purpose of international subject curricula.",
      "Interpret subject specifications and learning expectations.",
      "Connect learning objectives with assessment requirements.",
      "Plan appropriate subject-based activities.",
      "Encourage independent learning and critical thinking."
    ],
    physics: "In Physics, curriculum specifications guide the development of conceptual knowledge, mathematical skills and experimental investigation. A lesson on mechanics can integrate theoretical explanations, numerical problem-solving and practical investigations. Assessment can consider both conceptual understanding and the ability to interpret experimental evidence.",
    reflection: "How can teachers balance theoretical knowledge, mathematical application and practical investigation in Physics?"
  },
  {
    number: "05",
    title: "Internationalism and International Education",
    category: "GLOBAL EDUCATION",
    symbol: "◎",
    overview: "This unit considers the meaning and purpose of international education in an interconnected world. It explores cultural diversity, global citizenship, intercultural understanding and respect for different perspectives.",
    concepts: [
      ["International Education", "Understanding education within wider international and global contexts."],
      ["Cultural Diversity", "Recognising and appreciating the different cultural backgrounds and experiences learners bring into classrooms."],
      ["Intercultural Understanding", "Developing respectful communication and the ability to consider different perspectives."],
      ["Global Citizenship", "Understanding shared responsibilities and the relationship between local and global issues."],
      ["Cultural Relativity and Tolerance", "Examining cultural practices thoughtfully while considering respect and ethical responsibility."]
    ],
    outcomes: [
      "Explain the importance of international education.",
      "Recognise cultural diversity as a classroom resource.",
      "Promote respectful intercultural communication.",
      "Connect local learning with global issues.",
      "Encourage responsible global citizenship."
    ],
    physics: "Physics provides opportunities to explore global challenges that require scientific understanding and international cooperation. Examples include renewable energy, climate change, electricity generation and sustainable transport. Learners can compare how different communities address energy challenges while considering environmental, economic and social factors.",
    reflection: "How can Physics education contribute to learners' understanding of global challenges and responsible citizenship?"
  },
  {
    number: "06",
    title: "Learner-Centred Pedagogy and Practicum",
    category: "TEACHING AND LEARNING",
    symbol: "◈",
    overview: "This unit explores the theories, strategies and assessment approaches that place learners at the centre of the educational process. It examines how teachers can create inclusive environments, respond to learner differences, encourage active participation and reflect on professional practice.",
    concepts: [
      ["Learning Theories", "Exploring Behaviourism, Cognitivism, Constructivism, Social Constructivism, Experiential Learning, Humanism and Connectivism."],
      ["Multiple Intelligences", "Recognising that learners may demonstrate different strengths and approaches to understanding."],
      ["Inclusive Education", "Removing barriers to participation and considering learners with different abilities and educational needs."],
      ["Universal Design for Learning", "Providing multiple means of engagement, representation, and action and expression."],
      ["Learner-Centred Strategies", "Using collaboration, discussion, problem-solving, inquiry and project-based learning."],
      ["Assessment for Learning", "Using formative assessment, feedback, self-assessment and peer assessment to improve learning."],
      ["Reflective Practice", "Examining teaching decisions, evaluating outcomes and identifying areas for improvement."]
    ],
    outcomes: [
      "Explain major learning theories and their classroom implications.",
      "Recognise and respond to differences among learners.",
      "Plan inclusive learning experiences.",
      "Use formative and summative assessment appropriately.",
      "Apply learner-centred teaching strategies.",
      "Reflect critically on teaching practice."
    ],
    physics: "Learner-centred Physics teaching can involve learners working collaboratively to investigate scientific questions. During a lesson on Newton's laws of motion, learners can carry out practical investigations using different objects and surfaces. They predict outcomes, collect observations, discuss results and explain scientific principles. The teacher guides the investigation, provides feedback and checks understanding.",
    reflection: "What changes can a teacher make to ensure that Physics lessons are inclusive, practical and genuinely learner-centred?"
  }
];


/* BUILD COURSE ACCORDION */

function renderCourseUnits() {
  const container = $("#unit-accordion");
  if (!container) return;

  container.innerHTML = courseUnits.map((unit, index) => `
    <article class="unit-accordion-card">

      <button class="unit-accordion-trigger"
        type="button"
        aria-expanded="false"
        aria-controls="unit-content-${index}"
        data-unit-index="${index}">

        <span class="unit-visual unit-visual-${index + 1}">
          ${unit.symbol}
        </span>

        <span class="unit-heading">
          <span class="unit-meta">
            MODULE ${unit.number} · ${unit.category}
          </span>
          <strong>${unit.title}</strong>
          <small>${unit.overview.slice(0, 135)}...</small>
        </span>

        <span class="unit-chevron">+</span>
      </button>

      <div class="unit-accordion-content"
        id="unit-content-${index}" hidden>

        <div class="unit-expanded-inner">

          <div class="unit-explanation">
            <span class="eyebrow">UNIT OVERVIEW</span>
            <p>${unit.overview}</p>
          </div>

          <h3>Key Concepts and Learning Areas</h3>

          <div class="concept-grid">
            ${unit.concepts.map((concept, i) => `
              <article class="concept-card">
                <span class="concept-number">
                  ${String(i + 1).padStart(2, "0")}
                </span>
                <h4>${concept[0]}</h4>
                <p>${concept[1]}</p>
              </article>
            `).join("")}
          </div>

          <div class="unit-outcomes">
            <h3>Learning Outcomes</h3>
            <ul>
              ${unit.outcomes.map(outcome => `<li>${outcome}</li>`).join("")}
            </ul>
          </div>

          <div class="physics-connection">
            <span class="eyebrow">APPLICATION TO PHYSICS TEACHING</span>
            <h3>Connecting Theory with Classroom Practice</h3>
            <p>${unit.physics}</p>
          </div>

          <div class="reflection-question">
            <span class="eyebrow">THINK AND REFLECT</span>
            <p>${unit.reflection}</p>
          </div>

        </div>
      </div>
    </article>
  `).join("");
}


/* INDIVIDUAL ACCORDION CONTROL */

function initialiseAccordion() {
  const accordion = $("#unit-accordion");
  const expandButton = $("#expand-all");

  if (!accordion) return;

  accordion.addEventListener("click", event => {
    const trigger = event.target.closest(".unit-accordion-trigger");
    if (!trigger) return;

    const card = trigger.closest(".unit-accordion-card");
    const content = card.querySelector(".unit-accordion-content");
    const open = trigger.getAttribute("aria-expanded") === "true";

    trigger.setAttribute("aria-expanded", String(!open));
    content.hidden = open;
    card.classList.toggle("expanded", !open);
    trigger.querySelector(".unit-chevron").textContent = open ? "+" : "−";

    const allOpen = [...accordion.querySelectorAll(".unit-accordion-trigger")]
      .every(button => button.getAttribute("aria-expanded") === "true");

    if (expandButton) {
      expandButton.dataset.state = allOpen ? "expanded" : "collapsed";
      expandButton.textContent = allOpen ? "Collapse All −" : "Expand All +";
    }
  });

  if (expandButton) {
    expandButton.addEventListener("click", () => {
      const shouldExpand = expandButton.dataset.state !== "expanded";

      accordion.querySelectorAll(".unit-accordion-card").forEach(card => {
        const trigger = card.querySelector(".unit-accordion-trigger");
        const content = card.querySelector(".unit-accordion-content");

        trigger.setAttribute("aria-expanded", String(shouldExpand));
        content.hidden = !shouldExpand;
        card.classList.toggle("expanded", shouldExpand);
        card.querySelector(".unit-chevron").textContent =
          shouldExpand ? "−" : "+";
      });

      expandButton.dataset.state = shouldExpand ? "expanded" : "collapsed";
      expandButton.textContent = shouldExpand ? "Collapse All −" : "Expand All +";
    });
  }
}


/* =====================================================
   3. LEARNING EVIDENCE - REAL PPTX FILES
===================================================== */

/*
  All six presentations are in the ROOT of evidence/.
  Do not change these paths unless you move the files.
*/

const evidence = [
  {
    title: "Linking Learning Skills to Employability Skills",
    unit: "UNIT 5112",
    category: "GROUP PRESENTATION",
    description: "Group 3B presentation exploring communication, creativity, collaboration, problem-solving, digital literacy and critical thinking.",
    file: "evidence/5112__Group_3B_assignment.pptx"
  },
  {
    title: "Understanding ADHD",
    unit: "INCLUSIVE EDUCATION",
    category: "GROUP PRESENTATION",
    description: "Exploring Attention Deficit Hyperactivity Disorder, learner needs and supportive classroom approaches.",
    file: "evidence/adhd-assignment.pptx"
  },
  {
    title: "Assistive Technologies and Ethical Use of Technology",
    unit: "UNIT 5116",
    category: "GROUP PRESENTATION",
    description: "Group 3B presentation exploring assistive technologies, digital citizenship and responsible technology use.",
    file: "evidence/GROUP_3B_5116__ASSIGNMENT.pptx"
  },
  {
    title: "Internationalism and International Education",
    unit: "UNIT 5111",
    category: "GROUP PRESENTATION",
    description: "Exploring cultural tolerance, cultural relativity and international perspectives in education.",
    file: "evidence/GROUP_3B_CTIC_5111_ASSIGNMENT.pptx"
  },
  {
    title: "Group 3B Member Profiles",
    unit: "COLLABORATIVE LEARNING",
    category: "GROUP PRESENTATION",
    description: "A presentation introducing the members of Group 3B and their collaborative learning experience.",
    file: "evidence/GROUP_3B_MEMBER_PROFILES.pptx"
  },
  {
    title: "Intercultural Understanding and Respect",
    unit: "INTERNATIONAL EDUCATION",
    category: "GROUP PRESENTATION",
    description: "Group work exploring intercultural understanding, respect and global citizenship.",
    file: "evidence/IB_-_Groupwork_1.pptx"
  }
];


/* RENDER EVIDENCE CARDS */

function renderEvidence(searchTerm = "") {
  const container = $("#evidence-grid");
  const count = $("#evidence-count");

  if (!container) return;

  const filtered = evidence.filter(item => {
    const text = [
      item.title,
      item.unit,
      item.category,
      item.description
    ].join(" ").toLowerCase();

    return text.includes(searchTerm.toLowerCase().trim());
  });

  if (count) {
    count.textContent = `${filtered.length} of ${evidence.length} presentations`;
  }

  if (!filtered.length) {
    container.innerHTML = `
      <div class="no-results">
        <h3>No presentations found</h3>
        <p>Try searching with another keyword.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((item, index) => `
    <article class="evidence-card">

      <div class="presentation-icon">
        <span>▤</span>
        <small>POWERPOINT</small>
      </div>

      <span class="document-type">${item.category}</span>
      <span class="evidence-unit">${item.unit}</span>

      <h3>${item.title}</h3>
      <p>${item.description}</p>

      <div class="evidence-actions">

        <a href="${item.file}"
           class="primary-btn"
           download="${item.file.split("/").pop()}">
          ↓ Download Presentation
        </a>

        <a href="${item.file}"
           class="download-link"
           target="_blank"
           rel="noopener">
          Open File
        </a>

      </div>

    </article>
  `).join("");
}


/* EVIDENCE SEARCH */

function initialiseEvidence() {
  const search = $("#evidence-search");

  renderEvidence();

  if (search) {
    search.addEventListener("input", event => {
      renderEvidence(event.target.value);
    });
  }
}


/* =====================================================
   4. MAIN NAVIGATION
===================================================== */

function navigateToPage() {
  const requested = location.hash.replace("#", "");
  const requestedPage = document.getElementById(requested);

  const selectedPage =
    requestedPage?.classList.contains("page")
      ? requested
      : "dashboard";

  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === selectedPage);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    const active = link.hash === `#${selectedPage}`;

    link.classList.toggle("active", active);

    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const activeLink = [...document.querySelectorAll(".nav-link")]
    .find(link => link.hash === `#${selectedPage}`);

  const pageTitle = $("#page-title");

  if (pageTitle) {
    pageTitle.textContent = activeLink
      ? activeLink.textContent.trim()
      : "Dashboard";
  }

  $("#sidebar")?.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
}


/* =====================================================
   5. MOBILE SIDEBAR
===================================================== */

function initialiseMobileNavigation() {
  const sidebar = $("#sidebar");
  const toggle = $("#sidebar-toggle");

  if (!sidebar || !toggle) return;

  toggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      sidebar.classList.remove("open");
    });
  });

  document.addEventListener("click", event => {
    if (
      window.innerWidth <= 760 &&
      sidebar.classList.contains("open") &&
      !sidebar.contains(event.target) &&
      !toggle.contains(event.target)
    ) {
      sidebar.classList.remove("open");
    }
  });
}


/* =====================================================
   6. FOOTER
===================================================== */

function initialiseFooter() {
  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}


/* =====================================================
   7. APPLICATION INITIALISATION
===================================================== */

function initialisePortfolio() {
  renderJourney();

  renderCourseUnits();
  initialiseAccordion();

  initialiseEvidence();

  initialiseMobileNavigation();
  initialiseFooter();

  navigateToPage();
}

window.addEventListener("hashchange", navigateToPage);

document.addEventListener("DOMContentLoaded", initialisePortfolio);
