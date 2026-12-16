"""
Portfolio of Sanket Subhash Dongardive
Built using Streamlit.

Run:
streamlit run app.py

Files:
app.py
style.css
static/hero.mp4
static/portrait.jpg
"""

import pathlib
from urllib.parse import quote

import smtplib
from email.message import EmailMessage

import streamlit as st

import base64

@st.cache_data
def to_data_uri(path, mime):
    data = pathlib.Path(path).read_bytes()
    return f"data:{mime};base64," + base64.b64encode(data).decode()


# --------------------------------------------------
# PAGE CONFIGURATION
# --------------------------------------------------

st.set_page_config(
    page_title="Sanket Dongardive | AI/ML Engineer Portfolio",
    page_icon=str(pathlib.Path(__file__).parent / "static" / "favicon.png"),
    layout="wide",
    initial_sidebar_state="collapsed",
)


# --------------------------------------------------
# PATHS AND ASSETS
# --------------------------------------------------

BASE = pathlib.Path(__file__).parent
STATIC = BASE / "static"

HAS_VIDEO = (STATIC / "hero.mp4").exists()
HAS_PORTRAIT = (STATIC / "portrait.jpg").exists()


# --------------------------------------------------
# PERSONAL INFORMATION
# --------------------------------------------------

NAME = "Sanket Subhash Dongardive"
EMAIL = "Sanketdongardive12@gmail.com"

GITHUB = "https://github.com/Sanket73"

LINKEDIN = (
    "https://www.linkedin.com/in/"
    "sanket-dongardive-515793315/"
)


# --------------------------------------------------
# PROJECTS
# --------------------------------------------------

PROJECTS = [
    {
        "title": "AI Face Attendance System",
        "desc": (
            "End-to-end attendance automation combining "
            "real-time multi-student face recognition with "
            "voice biometric verification for dual-factor "
            "identity checks. An SVC classifier handles "
            "identity verification, while Supabase "
            "(PostgreSQL) provides cloud storage, real-time "
            "sync and role-based authentication."
        ),
        "tags": [
            "Python",
            "OpenCV",
            "Dlib (SFace)",
            "Resemblyzer",
            "Librosa",
            "Scikit-learn",
            "Flask",
            "Streamlit",
            "Supabase",
        ],
        "bg": "linear-gradient(135deg,#C96B3B,#7a3a1e)",
        "svg": """
        <g fill="none" stroke="#F5F0E8" stroke-width="2.5">
            <rect x="105" y="35" width="90" height="100" rx="14"/>
            <circle cx="130" cy="75" r="6"/>
            <circle cx="170" cy="75" r="6"/>
            <path d="M130 105q20 14 40 0"/>
            <path d="M85 55v-20h20M215 55v-20h-20
                     M85 115v20h20M215 115v20h-20"
                  stroke="#DCC8AE"/>
        </g>
        """,
        "img": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/project_face.png", 
        "repo": "https://ai-face-attendance-main.streamlit.app/",
        "btn_text": "Live Demo",
    },

    {
        "title": "CreditWise: Loan Approval Prediction",
        "desc": (
            "End-to-end ML pipeline predicting loan approval "
            "from applicant financial and demographic data. "
            "Compares Logistic Regression, KNN and Naive Bayes "
            "using Precision, Recall, F1-score and Confusion "
            "Matrix to support risk-aware decisions."
        ),
        "tags": [
            "Python",
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Seaborn",
            "Scikit-learn",
        ],
        "bg": "linear-gradient(135deg,#DCC8AE,#C96B3B)",
        "svg": """
        <g fill="#202020">
            <rect x="85" y="95" width="18" height="35"/>
            <rect x="125" y="75" width="18" height="55"/>
            <rect x="165" y="85" width="18" height="45"/>
            <rect x="205" y="55" width="18" height="75"/>
        </g>
        <path d="M75 110l45-30 40 15 65-55"
              fill="none" stroke="#fff" stroke-width="3"/>
        """,
        "img": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/project_credit.png",
        "repo": "https://github.com/Sanket73/CreditWise-Loan-Approval-System",
        # "repo": GITHUB,
    },

    {
        "title": "NovaGen Research Lab",
        "desc": (
            "Full classification pipeline for research-based "
            "decision-making. Benchmarked Logistic Regression, "
            "KNN, Random Forest, Gradient Boosting and a Voting "
            "Classifier, prioritizing Recall to reduce false "
            "negatives. Random Forest reached 93.7% accuracy."
        ),
        "tags": [
            "Python",
            "Pandas",
            "NumPy",
            "Seaborn",
            "Scikit-learn",
            "Random Forest",
        ],
        "bg": "linear-gradient(135deg,#3a3a3a,#C96B3B)",
        "svg": """
        <g stroke="#DCC8AE" stroke-width="2">
            <path d="M150 40L105 90M150 40L195 90
                     M105 90L80 140M105 90L130 140
                     M195 90L170 140M195 90L220 140"/>
        </g>
        <g fill="#F5F0E8">
            <circle cx="150" cy="40" r="9"/>
            <circle cx="105" cy="90" r="9"/>
            <circle cx="195" cy="90" r="9"/>
            <circle cx="80" cy="140" r="9"/>
            <circle cx="130" cy="140" r="9"/>
            <circle cx="170" cy="140" r="9"/>
            <circle cx="220" cy="140" r="9"/>
        </g>
        """,
        "img": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/project_nova.png",
        "repo": "https://github.com/Sanket73/NovaGen-Research-Lab-Data",
        # "repo": GITHUB,
    },
]


# --------------------------------------------------
# TECHNICAL SKILLS
# --------------------------------------------------

SKILLS = {
    "Programming Languages": [
        "Python",
        "Java",
        "SQL",
        "HTML",
        "CSS",
    ],

    "AI & Machine Learning": [
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "Classification",
        "Deep Learning",
        "NLP",
        "Model Evaluation",
    ],

    "Data Science": [
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Seaborn",
        "EDA",
        "Feature Engineering",
        "Statistics",
    ],

    "Computer Vision & Audio": [
        "OpenCV",
        "Dlib (SFace)",
        "FaceRecognition",
        "Librosa",
        "Resemblyzer",
    ],

    "Deployment & Tools": [
        "Flask",
        "Streamlit",
        "REST APIs",
        "Git",
        "GitHub",
        "Google Colab",
        "Jupyter",
    ],

    "Database": [
        "PostgreSQL",
        "Supabase",
        "DBMS",
    ],
}


# --------------------------------------------------
# COURSEWORK
# --------------------------------------------------

COURSES = [
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "Machine Learning",
    "Deep Learning",
    "AI",
    "NLP",
    "Computer Vision",
    "Statistics",
]

# --------------------------------------------------
# CERTIFICATES  (replace with your real ones)
# --------------------------------------------------

CERTIFICATES = [
    {
        "title": "Prime (AI/ML)",
        "issuer": "Apna College",
        "date": "2025",
        "file": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/cert_apna_prime.png",
    },
    {
        "title": "Data Science & Analytics",
        "issuer": "HP LIFE",
        "date": "2026",
        "file": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/cert_hp_life.png",
    },
    {
        "title": "Building Agent using AutoGen",
        "issuer": "Analytics Vidhya",
        "date": "2026",
        "file": "https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/cert_autogen.png",
    },
]

# --------------------------------------------------
# LOAD CSS
# --------------------------------------------------

BASE = pathlib.Path(__file__).resolve().parent

CSS_FILE = BASE / "styles" / "style.css"

if CSS_FILE.exists():

    with open(CSS_FILE, "r", encoding="utf-8") as file:
        CSS = file.read()

    st.markdown(
        f"<style>{CSS}</style>",
        unsafe_allow_html=True
    )

else:
    st.error(f"CSS file not found: {CSS_FILE}")


# --------------------------------------------------
# HELPER FUNCTIONS
# --------------------------------------------------

def chips(items):
    """Generate skill tags."""

    return (
        '<div class="chips">'
        + "".join(
            f'<span class="chip">{item}</span>'
            for item in items
        )
        + "</div>"
    )

# =================================
# PROJECT ICONS
# =================================

face_icon = """
<svg viewBox="0 0 120 120" fill="none"
     stroke="#FFF5E9" stroke-width="3"
     stroke-linecap="round" stroke-linejoin="round">
    <rect x="28" y="20" width="64" height="80" rx="18"/>
    <circle cx="47" cy="49" r="5"/>
    <circle cx="73" cy="49" r="5"/>
    <path d="M43 72 Q60 87 77 72"/>
    <path d="M15 38 V20 H33 M87 20 H105 V38"/>
    <path d="M15 82 V100 H33 M87 100 H105 V82"/>
</svg>
"""

chart_icon = """
<svg viewBox="0 0 120 120" fill="none"
     stroke="#FFF5E9" stroke-width="3"
     stroke-linecap="round" stroke-linejoin="round">
    <path d="M15 100 H108 M20 100 V20"/>
    <rect x="34" y="65" width="15" height="35" fill="#FFF5E9"/>
    <rect x="57" y="48" width="15" height="52" fill="#FFF5E9"/>
    <rect x="80" y="30" width="15" height="70" fill="#FFF5E9"/>
    <polyline points="28,58 51,43 73,34 102,12"/>
</svg>
"""

network_icon = """
<svg viewBox="0 0 120 120" fill="none"
     stroke="#FFF5E9" stroke-width="3"
     stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 15 L30 55 M60 15 L90 55"/>
    <path d="M30 55 L15 100 M30 55 L45 100"/>
    <path d="M90 55 L75 100 M90 55 L105 100"/>
    <circle cx="60" cy="15" r="8" fill="#FFF5E9"/>
    <circle cx="30" cy="55" r="7" fill="#FFF5E9"/>
    <circle cx="90" cy="55" r="7" fill="#FFF5E9"/>
    <circle cx="15" cy="100" r="6" fill="#FFF5E9"/>
    <circle cx="45" cy="100" r="6" fill="#FFF5E9"/>
    <circle cx="75" cy="100" r="6" fill="#FFF5E9"/>
    <circle cx="105" cy="100" r="6" fill="#FFF5E9"/>
</svg>
"""

def project_card(project, icon=None):
    """Generate project cards."""

    btn_text = project.get("btn_text", "GitHub")

    return (
        '<article class="card">'
        '<div class="cv">'
        f'<img src="{project["img"]}" alt="{project["title"]}">'
        '</div>'

        '<div class="cb">'
        f'<h3>{project["title"]}</h3>'
        f'<p>{project["desc"]}</p>'
        f'{chips(project["tags"])}'

        f'<a class="btn" href="{project["repo"]}" '
        f'target="_blank" rel="noopener">{btn_text}</a>'

        '</div>'
        '</article>'
    )

def cert_card(c):
    """Generate certificate cards."""

    file = c.get("file", "")
    ext = file.rsplit(".", 1)[-1].lower() if "." in file else "png"
    is_pdf = ext == "pdf"

    if file and is_pdf:
        image = (
            f'<a class="cert-img cert-pdf" href="{file}" '
            'target="_blank" rel="noopener">📄 PDF certificate</a>'
        )
    elif file:
        image = (
            f'<a class="cert-img" href="{file}" '
            'target="_blank" rel="noopener">'
            f'<img src="{file}" alt="{c["title"]}">'
            '</a>'
        )
    else:
        image = ""

    buttons = (
        '<div class="cert-btns">'
        f'<a class="cert-btn" href="{file}" '
        'target="_blank" rel="noopener">View</a>'
        f'<a class="cert-btn" href="{file}" '
        f'download="{c["title"]} Certificate.{ext}">Download</a>'
        '</div>'
        if file else ""
    )

    return (
        '<div class="cert">'
        f'{image}'
        f'<small>{c.get("date", "")}</small>'
        f'<h3>{c["title"]}</h3>'
        f'<p>{c.get("issuer", "")}</p>'
        f'{buttons}'
        '</div>'
    )

# --------------------------------------------------
# HERO ASSETS
# --------------------------------------------------

VIDEO_HTML = '''
<div class="hero-video-wrap">
    <video id="heroVideo" autoplay muted loop playsinline>
        <source src="__VIDEO_SRC__" type="video/mp4">
    </video>
</div>

<script>
(function () {
    const v = document.getElementById("heroVideo");
    const hero = v.closest(".hero") || v.parentElement;

    let unlocked = false;
    let inHero = true;

    function applySound() {
        if (unlocked && inHero) {
            v.muted = false;
            v.volume = 1;
            v.play().catch(function () {});
        } else {
            v.muted = true;
        }
    }

    v.muted = false;
    v.volume = 1;
    v.play().then(function () {
        unlocked = true;
    }).catch(function () {
        v.muted = true;
        v.play().catch(function () {});
    });

    const events = ["pointerup", "click", "touchend", "keydown"];
    function unlock() {
        unlocked = true;
        applySound();
        events.forEach(function (e) {
            window.removeEventListener(e, unlock);
        });
    }
    events.forEach(function (e) {
        window.addEventListener(e, unlock, { passive: true });
    });

    new IntersectionObserver(function (entries) {
        inHero = entries[0].isIntersecting;
        applySound();
    }, { threshold: 0.35 }).observe(hero);
})();
</script>
'''

video = (
    VIDEO_HTML.replace(
        "__VIDEO_SRC__",
        to_data_uri(STATIC / "hero.mp4", "video/mp4"),
    )
    if HAS_VIDEO else ""
)

portrait = (
    '<img src="https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/portrait.jpg" alt="Sanket Dongardive">'
    if HAS_PORTRAIT else "<span>SD</span>"
)


# --------------------------------------------------
# MAIN WEBSITE CONTENT
# --------------------------------------------------

html = [

    # NAVIGATION

    """
    <div class="nav">
        <b>SD</b>

        <div>
            <a href="#about" target="_self">About</a>
            <a href="#edu" target="_self">Education</a>
            <a href="#certificates" target="_self">Certificates</a>
            <a href="#projects" target="_self">Projects</a>
            <a href="#skills" target="_self">Skills</a>
            <a href="#contact" target="_self">Contact</a>
        </div>
    </div>
    """,

    # HERO SECTION

    f"""
    <header class="hero">

        {video}

        <div class="in">

            <div class="eyebrow" style="color:#fff;opacity:.85">
                Pune, Maharashtra, India
            </div>

            <h1>{NAME}</h1>

            <div class="t">
                Aspiring AI/ML & Data Scientist | Computer Engineering Student
            </div>

            <p class="tag">
                Building Intelligent Solutions with AI,
                Machine Learning &amp; Python.
            </p>

            <a class="btn p" href="#projects" target="_self">
                View Projects
            </a>

            <a class="btn" href="#contact" target="_self">
                Contact Me
            </a>
            
            <a class="btn r" href="https://raw.githubusercontent.com/Sanket73/Portfolio/main/static/Sanket_Resume.pdf"
                download="Sanket_Dongardive_Resume.pdf">
                ⬇ Download Resume
            </a>

            <div class="soc">
                <a href="{GITHUB}" target="_blank">GitHub</a>
                <a href="{LINKEDIN}" target="_blank">LinkedIn</a>
                <a href="mailto:{EMAIL}">Email</a>
            </div>

            <div class="stats">

                <div>
                    <b>3rd Year</b><br>
                    Computer Engineering
                </div>

                <div>
                    <b>3 Projects</b><br>
                    ML &amp; AI, end-to-end
                </div>

                <div>
                    <b>Pune, India</b><br>
                    Open to internships
                </div>

                <div>
                    <b>AI | ML | Data Science</b><br>
                    Focus areas
                </div>

            </div>

        </div>
    </header>
    """,

    # ABOUT SECTION

    f"""
    <section class="sec" id="about"
             style="background:#F5F0E8">

        <div class="in">

            <div class="about">

                <div class="ph">
                    {portrait}
                </div>

                <div>

                    <div class="eyebrow">About</div>

                    <h2>
                        Curious about data, driven by real problems.
                    </h2>

                    <p>
                        I’m a Computer Engineering student at
                        TSSM’s Bhivarabai Sawant College of
                        Engineering &amp; Research (SPPU,
                        Class of 2028), with a focus on
                        Machine Learning, Deep Learning
                        and Computer Vision.
                    </p>

                    <p>
                        I enjoy turning ideas into working systems.
                        My projects span face and voice recognition,
                        loan approval prediction and research-lab
                        classification, each built as a full pipeline
                        from preprocessing and feature engineering
                        to model evaluation and deployment with
                        Flask or Streamlit.
                    </p>

                    <p>
                        I’m motivated by solving real-world problems
                        with technology, and I keep learning through
                        coursework and hands-on building.
                        I’m looking for an entry-level AI/ML or
                        data science opportunity where I can
                        contribute and grow.
                    </p>

                </div>

            </div>

        </div>

    </section>
    """,

    # EDUCATION SECTION

    f"""
    <section class="sec" id="edu"
             style="background:#DCC8AE">

        <div class="in">

            <div class="eyebrow" style="color:#202020">
                Journey
            </div>

            <h2 style="color:#202020">
                Education &amp; Development
            </h2>

            <div class="tl">

                <div>

                    <small>EXPECTED 2028</small>

                    <h3>B.E. Computer Engineering</h3>

                    <p>
                        TSSM’s Bhivarabai Sawant College of
                        Engineering &amp; Research,
                        Savitribai Phule Pune University (SPPU)
                    </p>

                    {chips(COURSES)}

                </div>

                <div>

                    <small>2024</small>

                    <h3>XII (HSC)</h3>

                    <p>
                        Sir Parashurambhau College, 70.64%
                    </p>

                </div>

                <div>

                    <small>ONGOING</small>

                    <h3>Hands-on ML Projects</h3>

                    <p>
                        Building and evaluating end-to-end
                        machine learning and computer vision
                        projects. Professional work experience:
                        none yet, I’m a fresher.
                    </p>

                </div>

            </div>

        </div>

    </section>
    """,
    
        # CERTIFICATES SECTION

    """
    <section class="sec" id="certificates"
             style="background:#F5F0E8">

        <div class="in">

            <div class="eyebrow">Achievements</div>

            <h2 style="color:#202020">
                Certificates
            </h2>

            <div class="grid">
    """
    + "".join(cert_card(c) for c in CERTIFICATES)
    + """
            </div>

        </div>

    </section>
    """,

    # PROJECTS SECTION

    """
    <section class="sec contact" id="contact" style="background:#202020;padding-bottom:30px">

        <div class="in">

            <div class="eyebrow">Work</div>

            <h2 style="color:#F5F0E8">
                Selected Projects
            </h2>

            <div class="grid">
    """
        + "".join(
        project_card(project, icon)
        for project, icon in zip(
            PROJECTS,
            [face_icon, chart_icon, network_icon]
        )
    )
    + """
            </div>

        </div>

    </section>
    """,

    # SKILLS SECTION

    """
    <section class="sec" id="skills"
             style="background:#F5F0E8">

        <div class="in">

            <div class="eyebrow">Toolkit</div>

            <h2 style="color:#202020">
                Technical Skills
            </h2>

            <div class="grid">
    """
    + "".join(
        f'<div class="sk"><h3>{category}</h3>'
        f'{chips(skills)}</div>'
        for category, skills in SKILLS.items()
    )
    + """
            </div>

        </div>

    </section>
    """,

    # CONTACT SECTION

    f"""
    <section class="sec contact" id="contact"
             style="background:#202020;padding-bottom:30px">

        <div class="in">

            <div class="eyebrow">Contact</div>

            <h2>
                Let’s connect and build something
                intelligent together.
            </h2>

            <p>
                Open to AI/ML and data science internships
                and entry-level roles.
            </p>

            <div class="ci">

                <a href="mailto:{EMAIL}">
                    <span>Email</span>
                    {EMAIL}
                </a>

                <a href="{LINKEDIN}" target="_blank">
                    <span>LinkedIn</span>
                    sanket-dongardive
                </a>

                <a href="{GITHUB}" target="_blank">
                    <span>GitHub</span>
                    github.com/Sanket73
                </a>

                <a>
                    <span>Location</span>
                    Pune, Maharashtra, India
                </a>

            </div>

        </div>

    </section>
    """,
]


# --------------------------------------------------
# DISPLAY WEBSITE
# --------------------------------------------------

# DISPLAY PORTFOLIO HTML

st.html(
    "".join(html),
    unsafe_allow_javascript=True
)

# with open(STATIC / "Sanket_Resume.pdf", "rb") as f:
#     st.download_button(
#         label="⬇ Download Resume",
#         data=f,
#         file_name="Sanket_Dongardive_Resume.pdf",
#         mime="application/pdf",
#     )

# --------------------------------------------------
# CONTACT FORM
# --------------------------------------------------

with st.container(key="contact_form"):

    with st.form("contact"):

        st.subheader("Send Me a Message")

        name = st.text_input("Your name")

        email = st.text_input("Your email")

        msg = st.text_area(
            "Your message",
            height=130,
        )

        sent = st.form_submit_button("Send message")

    if sent:

        if not (name and email and msg):
            st.warning("Please fill in all fields.")

        elif "@" not in email or "." not in email:
            st.warning("Please enter a valid email address.")

        else:
            try:
                mail = EmailMessage()
                mail["Subject"] = f"Portfolio message from {name}"
                mail["From"] = st.secrets["EMAIL_USER"]
                mail["To"] = EMAIL
                mail["Reply-To"] = email
                mail.set_content(
                    f"Name: {name}\n"
                    f"Email: {email}\n\n"
                    f"{msg}"
                )

                with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
                    server.login(
                        st.secrets["EMAIL_USER"],
                        st.secrets["EMAIL_APP_PASSWORD"],
                    )
                    server.send_message(mail)

                st.success("Thank you! Your message has been sent.")

            except Exception as e:
                st.error(
                    f"Sorry, the message could not be sent ({type(e).__name__}). "
                    f"Please email me directly at {EMAIL}."
                )


# --------------------------------------------------
# FOOTER
# --------------------------------------------------

st.markdown(
    """
    <div class="foot">
        © 2026 Sanket Subhash Dongardive
    </div>
    """,
    unsafe_allow_html=True,
)