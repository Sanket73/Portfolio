(function () {

    // ============================================================
    // 1. BASIC INFORMATION
    // ============================================================

    var MAIL = "Sanketdongardive12@gmail.com";

    var LI = "https://www.linkedin.com/in/sanket-dongardive-515793315/";


    // ============================================================
    // 2. STOP WORDS
    // Words that are not important for understanding questions
    // ============================================================

    var STOP = (
        "a an the is are am was were be do does did " +
        "you your yours u ur i me my we our of to in on at " +
        "for with and or but about can could would should will " +
        "please tell what whats who how which any some there " +
        "this that it its so just really also have has had " +
        "let us here"
    ).split(" ");


    // ============================================================
    // 3. SYNONYMS
    // Converts different words into common categories
    // ============================================================

    var SYN = {

        // Education-related words
        college: "education",
        university: "education",
        degree: "education",
        study: "education",
        studies: "education",
        studying: "education",
        studied: "education",
        qualification: "education",
        qualifications: "education",
        school: "education",
        btech: "education",
        hsc: "education",
        graduate: "education",
        graduation: "education",

        // Skills and technologies
        skilz: "skill",
        skills: "skill",
        expertise: "skill",
        strengths: "skill",
        strength: "skill",
        good: "skill",
        proficient: "skill",
        technologies: "tech",
        technology: "tech",
        stack: "tech",
        tools: "tech",
        library: "tech",
        libraries: "tech",
        languages: "language",

        // Project-related words
        built: "project",
        build: "project",
        made: "project",
        created: "project",
        developed: "project",
        portfolio: "project",
        apps: "project",
        app: "project",

        // Contact-related words
        reach: "contact",
        email: "contact",
        mail: "contact",
        message: "contact",
        phone: "contact",
        call: "contact",

        // Job-related words
        hire: "hire",
        hiring: "hire",
        recruit: "hire",
        job: "hire",
        internship: "hire",
        intern: "hire",
        vacancy: "hire",

        // Resume-related words
        cv: "resume",
        download: "resume",

        // Certificate-related words
        certifications: "certificate",
        certification: "certificate",
        certified: "certificate",
        courses: "certificate",
        course: "certificate",

        // Location-related words
        live: "location",
        city: "location",
        based: "location",
        located: "location",
        pune: "location",

        // Greetings and common words
        hi: "hello",
        hey: "hello",
        namaste: "hello",
        hii: "hello",
        thanks: "thank",
        thx: "thank",
        bye: "thank"
    };


    // ============================================================
    // 4. TEXT PROCESSING FUNCTIONS
    // ============================================================

    // Removes common word endings
    function stem(word) {

        if (word.length > 5) {
            word = word.replace(/(ing|ed|ly)$/, "");
        }

        if (
            word.length > 3 &&
            /s$/.test(word) &&
            !/ss$/.test(word)
        ) {
            word = word.slice(0, -1);
        }

        return word;
    }


    // Converts synonyms into common words
    function norm(word) {

        return stem(SYN[word] || word);
    }


    // Cleans the user's question and extracts important words
    function toks(text) {

        return text
            .toLowerCase()
            .replace(/[^a-z0-9. ]/g, " ")
            .split(/\s+/)
            .filter(function (word) {

                return word && STOP.indexOf(word) < 0;

            })
            .map(norm);
    }


    // ============================================================
    // 5. LEVENSHTEIN DISTANCE
    // Measures the difference between two words
    // ============================================================

    function lev(a, b) {

        var d = [];
        var i, j;

        for (i = 0; i <= a.length; i++) {
            d[i] = [i];
        }

        for (j = 1; j <= b.length; j++) {
            d[0][j] = j;
        }

        for (i = 1; i <= a.length; i++) {

            for (j = 1; j <= b.length; j++) {

                d[i][j] = Math.min(

                    d[i - 1][j] + 1,

                    d[i][j - 1] + 1,

                    d[i - 1][j - 1] +
                    (a[i - 1] === b[j - 1] ? 0 : 1)

                );

            }
        }

        return d[a.length][b.length];
    }


    // ============================================================
    // 6. WORD SIMILARITY
    // Checks whether two words are similar
    // ============================================================

    function eq(a, b) {

        if (a === b) {
            return 2;
        }

        var minLength = Math.min(a.length, b.length);

        if (minLength < 4) {
            return 0;
        }

        if (minLength >= 5 && lev(a, b) <= 1) {
            return 1.5;
        }

        if (minLength >= 8 && lev(a, b) <= 2) {
            return 1.5;
        }

        if (
            a.indexOf(b) === 0 ||
            b.indexOf(a) === 0
        ) {
            return 1;
        }

        return 0;
    }


    // ============================================================
    // 7. CHATBOT KNOWLEDGE BASE
    // Stores questions, keywords and answers
    // ============================================================

    var I = [

        // --------------------------------------------------------
        // Greeting
        // --------------------------------------------------------

        {
            id: "hello",

            k: ["hello"],

            ex: [
                "hello there",
                "good morning"
            ],

            a: "Hi! 👋 I’m Sanket’s portfolio assistant. Ask me anything about his projects, skills, education, certificates or how to contact him."
        },


        // --------------------------------------------------------
        // Help
        // --------------------------------------------------------

        {
            id: "help",

            k: ["help", "bot", "robot", "assistant", "ai", "chatgpt"],

            ex: [
                "what can you do",
                "are you a bot",
                "how does this work"
            ],

            a: "I’m a simple assistant that answers from Sanket’s profile. Ask about his <b>projects</b>, <b>skills</b>, <b>education</b>, <b>certificates</b>, <b>experience</b> or <b>contact details</b>."
        },


        // --------------------------------------------------------
        // About Sanket
        // --------------------------------------------------------

        {
            id: "who",

            k: ["introduce", "yourself", "sanket", "background"],

            ex: [
                "tell me about sanket",
                "who is this person",
                "introduce yourself",
                "about you"
            ],

            a: "Sanket Subhash Dongardive is a Computer Engineering student (Class of 2028) from Pune, focused on Machine Learning, Deep Learning and Computer Vision. He builds end-to-end AI/ML projects and is looking for AI/ML or data science internships and entry-level roles."
        },


        // --------------------------------------------------------
        // Education
        // --------------------------------------------------------

        {
            id: "edu",

            k: ["education", "class", "2028", "sppu", "percentage", "marks"],

            ex: [
                "where did you study",
                "which college do you go to",
                "what is your qualification",
                "what degree are you doing"
            ],

            a: "B.E. Computer Engineering at TSSM’s Bhivarabai Sawant College of Engineering &amp; Research (SPPU), expected 2028. XII (HSC) from Sir Parashurambhau College in 2024, 70.64%."
        },


        // --------------------------------------------------------
        // Skills
        // --------------------------------------------------------

        {
            id: "skill",

            k: [
                "skill",
                "tech",
                "language",
                "python",
                "java",
                "sql",
                "tensorflow",
                "pytorch",
                "framework",
                "nlp",
                "opencv"
            ],

            ex: [
                "what technologies do you know",
                "which programming languages do you use",
                "what are your strengths"
            ],

            a:
                "<b>Languages:</b> Python, Java, SQL, HTML, CSS<br>" +
                "<b>ML/DL:</b> TensorFlow, PyTorch, Scikit-learn<br>" +
                "<b>Data:</b> NumPy, Pandas, Matplotlib, Seaborn, EDA<br>" +
                "<b>Vision &amp; audio:</b> OpenCV, Dlib (SFace), Librosa, Resemblyzer<br>" +
                "<b>Tools:</b> Flask, Streamlit, Git, GitHub, Supabase (PostgreSQL), REST APIs"
        },


        // --------------------------------------------------------
        // All Projects
        // --------------------------------------------------------

        {
            id: "project",

            k: ["project", "work", "portfolio", "experience"],

            ex: [
                "what have you built",
                "show me your projects",
                "what did you work on",
                "any ml projects"
            ],

            a:
                "Sanket has 6 end-to-end projects:<br>" +
                "• AI Face Attendance System (face + voice recognition)<br>" +
                "• CreditWise: Loan Approval Prediction<br>" +
                "• NovaGen Research Lab (93.7% accuracy)<br>" +
                "• Text Summarizer Web App (T5 Transformer + FastAPI)<br>" +
                "• Sales and Revenue Prediction (Random Forest, MAE 558.11)<br>" +
                "• PowerPlant Energy Output Prediction (PyTorch ANN)<br>" +
                "See the <a href='#projects'>Projects section</a>, or ask me about one."
        },


        // --------------------------------------------------------
        // AI Face Attendance Project
        // --------------------------------------------------------

        {
            id: "face",

            p: 1,

            k: [
                "face",
                "attendance",
                "voice",
                "biometric",
                "recognition",
                "supabase",
                "dlib"
            ],

            ex: [
                "tell me about the attendance project",
                "how does face recognition work here"
            ],

            a:
                "The AI Face Attendance System automates attendance using real-time multi-student face recognition plus voice biometric verification (dual-factor). An SVC classifier verifies identity, and Supabase (PostgreSQL) gives cloud storage and role-based login. " +
                "<a href='https://ai-face-attendance-main.streamlit.app/' target='_blank'>Live demo</a>",

            m: "Tech used: Python, OpenCV, Dlib (SFace), Resemblyzer, Librosa, Scikit-learn, Flask, Streamlit, Supabase."
        },


        // --------------------------------------------------------
        // CreditWise Project
        // --------------------------------------------------------

        {
            id: "credit",

            p: 1,

            k: ["credit", "creditwise", "loan", "approval", "bank", "naive"],

            ex: [
                "tell me about the loan project",
                "how do you predict loan approval"
            ],

            a:
                "CreditWise predicts loan approval from applicant financial and demographic data. It compares Logistic Regression, KNN and Naive Bayes using Precision, Recall, F1-score and Confusion Matrix. " +
                "<a href='https://github.com/Sanket73/CreditWise-Loan-Approval-System' target='_blank'>View on GitHub</a>",

            m: "Tech used: Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn."
        },


        // --------------------------------------------------------
        // NovaGen Research Lab Project
        // --------------------------------------------------------

        {
            id: "nova",

            p: 1,

            k: [
                "nova",
                "novagen",
                "lab",
                "research",
                "accuracy",
                "forest",
                "boosting",
                "classification"
            ],

            ex: [
                "tell me about the research lab project",
                "what accuracy did you get"
            ],

            a:
                "NovaGen Research Lab is a full classification pipeline. Sanket benchmarked Logistic Regression, KNN, Random Forest, Gradient Boosting and a Voting Classifier, prioritizing Recall to reduce false negatives. Random Forest reached 93.7% accuracy. " +
                "<a href='https://github.com/Sanket73/NovaGen-Research-Lab-Data' target='_blank'>View on GitHub</a>",

            m: "Tech used: Python, Pandas, NumPy, Seaborn, Scikit-learn."
        },


        // --------------------------------------------------------
        // Certificates
        // --------------------------------------------------------

        {
            id: "cert",

            k: [
                "certificate",
                "achievement",
                "apna",
                "analytics",
                "autogen",
                "hp"
            ],

            ex: [
                "do you have any certificates",
                "what courses have you completed"
            ],

            a:
                "Certificates:<br>" +
                "• Prime (AI/ML), Apna College (2025)<br>" +
                "• Data Science &amp; Analytics, HP LIFE (2026)<br>" +
                "• Building Agent using AutoGen, Analytics Vidhya (2026)<br>" +
                "View them in the <a href='#certificates'>Certificates section</a>."
        },


        // --------------------------------------------------------
        // Job Opportunities
        // --------------------------------------------------------

        {
            id: "hire",

            k: [
                "hire",
                "fresher",
                "available",
                "opportunity",
                "role",
                "salary",
                "join",
                "work"
            ],

            ex: [
                "are you looking for a job",
                "can we hire you",
                "do you have work experience",
                "are you open to internships",
                "why should we hire you"
            ],

            a:
                "Sanket is a fresher with no professional work experience yet. His experience comes from 6 end-to-end ML/AI projects, and he is open to AI/ML and data science internships and entry-level roles. " +
                "<a href='#contact'>Contact him here</a>."
        },


        // --------------------------------------------------------
        // Contact Information
        // --------------------------------------------------------

        {
            id: "contact",

            k: ["contact", "connect", "touch"],

            ex: [
                "how can i reach you",
                "how do i contact you",
                "what is your email"
            ],

            a:
                "Email <a href='mailto:" + MAIL + "'>" + MAIL + "</a>, " +
                "connect on <a href='" + LI + "' target='_blank'>LinkedIn</a>, " +
                "or use the <a href='#contact'>contact form</a>."
        },


        // --------------------------------------------------------
        // Resume
        // --------------------------------------------------------

        {
            id: "resume",

            k: ["resume", "pdf"],

            ex: [
                "can i see your cv",
                "send me your resume"
            ],

            a:
                "Download Sanket’s CV here: " +
                "<a href='static/Sanket_Resume.pdf' download>⬇ Download CV</a>"
        },


        // --------------------------------------------------------
        // GitHub
        // --------------------------------------------------------

        {
            id: "github",

            k: ["github", "code", "repository", "repo"],

            ex: [
                "where is your code"
            ],

            a:
                "Sanket’s code is on GitHub: " +
                "<a href='https://github.com/Sanket73' target='_blank'>github.com/Sanket73</a>"
        },


        // --------------------------------------------------------
        // LinkedIn
        // --------------------------------------------------------

        {
            id: "linkedin",

            k: ["linkedin"],

            ex: [
                "linkedin profile"
            ],

            a:
                "Connect on <a href='" + LI + "' target='_blank'>LinkedIn</a>."
        },


        // --------------------------------------------------------
        // Location
        // --------------------------------------------------------

        {
            id: "loc",

            k: ["location"],

            ex: [
                "where are you from",
                "which city are you in"
            ],

            a: "Sanket is based in Pune, Maharashtra, India."
        },


        // --------------------------------------------------------
        // Coursework
        // --------------------------------------------------------

        {
            id: "course",

            k: [
                "coursework",
                "subject",
                "syllabus",
                "dsa",
                "algorithm",
                "statistic",
                "curriculum"
            ],

            ex: [
                "what subjects do you know",
                "what is in your syllabus",
                "tell me your coursework"
            ],

            a:
                "Coursework: Data Structures &amp; Algorithms, OOP, DBMS, Operating Systems, Computer Networks, Machine Learning, Deep Learning, AI, NLP, Computer Vision and Statistics."
        },


        // --------------------------------------------------------
        // Model Deployment
        // --------------------------------------------------------

        {
            id: "deploy",

            k: ["deploy", "deployment", "flask", "streamlit", "rest"],

            ex: [
                "how do you deploy your models",
                "do you build web apps"
            ],

            a:
                "Sanket deploys his ML projects as web apps with Flask and Streamlit, using REST APIs and Supabase (PostgreSQL) for data. The face attendance system has a " +
                "<a href='https://ai-face-attendance-main.streamlit.app/' target='_blank'>live demo</a>."
        },


        // --------------------------------------------------------
        // Career Goals
        // --------------------------------------------------------

        {
            id: "goal",

            k: ["goal", "future", "plan", "aim", "dream", "career"],

            ex: [
                "what are your career goals",
                "what do you want to do next"
            ],

            a:
                "Sanket is looking for an entry-level AI/ML or data science opportunity (internship or full-time) where he can contribute and keep growing, building real-world solutions with data."
        },


        // --------------------------------------------------------
        // Text Summarizer Project
        // --------------------------------------------------------

        {
            id: "summ",

            p: 1,

            k: [
                "summarizer",
                "summary",
                "summarize",
                "summarization",
                "t5",
                "transformer",
                "fastapi",
                "hugging",
                "abstractive"
            ],

            ex: [
                "tell me about the text summarizer project",
                "how does the summarizer work",
                "do you have an nlp project"
            ],

            a:
                "Text Summarizer Web App fine-tunes a T5 Transformer on a dialogue dataset for abstractive summarization (PyTorch + Hugging Face, beam search with 4 beams). It has an end-to-end NLP pipeline and a FastAPI REST API (POST /summarize/) behind an HTML/CSS/JavaScript web app, with CUDA, Apple MPS and CPU fallback. " +
                "<a href='https://github.com/Sanket73/TextSummarizerApp' target='_blank'>View on GitHub</a>",

            m: "Tech used: Python, PyTorch, Hugging Face Transformers, FastAPI, JavaScript."
        },


        // --------------------------------------------------------
        // Sales and Revenue Prediction
        // --------------------------------------------------------

        {
            id: "sales",

            p: 1,

            k: [
                "sales",
                "revenue",
                "forecast",
                "forecasting",
                "mae",
                "regression",
                "inventory"
            ],

            ex: [
                "tell me about the sales project",
                "how do you predict revenue",
                "which model had the lowest error"
            ],

            a:
                "Sales and Revenue Prediction cleans sales data, runs EDA, and compares Linear Regression, KNN, Random Forest, Gradient Boosting and a Voting Regressor. Random Forest was chosen with the lowest MAE of 558.11, a 16% error reduction over the Linear Regression baseline (662.00). " +
                "<a href='https://github.com/Sanket73/Sales-and-Revenue' target='_blank'>View on GitHub</a>",

            m: "Tech used: Python, Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn."
        },


        // --------------------------------------------------------
        // PowerPlant Energy Prediction
        // --------------------------------------------------------

        {
            id: "power",

            p: 1,

            k: [
                "power",
                "plant",
                "powerplant",
                "energy",
                "electrical",
                "ann",
                "neural",
                "checkpointing",
                "dataloader"
            ],

            ex: [
                "tell me about the power plant project",
                "how do you predict energy output",
                "do you have a deep learning project"
            ],

            a:
                "PowerPlant Energy Output Prediction is a deep learning project: an Artificial Neural Network built with PyTorch to predict electrical energy output from environmental variables. Sanket processed 9,568 observations (train-test split, feature scaling, DataLoaders), trained with the Adam optimizer and MSE loss with validation monitoring and model checkpointing, and evaluated it with MSE and R². " +
                "<a href='https://github.com/Sanket73' target='_blank'>View on GitHub</a>",

            m: "Tech used: Python, PyTorch, Pandas, NumPy, Scikit-learn, Matplotlib."
        },


        // --------------------------------------------------------
        // Thank You
        // --------------------------------------------------------

        {
            id: "thank",

            k: ["thank"],

            ex: [
                "thank you so much"
            ],

            a: "You’re welcome! 😊 Ask me anything else."
        }

    ];


    // ============================================================
    // 8. PREPARE KNOWLEDGE BASE
    // Normalize keywords and example questions
    // ============================================================

    I.forEach(function (item) {

        item.kt = item.k
            .map(norm)
            .filter(function (word, index, array) {

                return array.indexOf(word) === index;

            });

        item.xt = item.ex.map(toks);

    });


    // ============================================================
    // 9. QUESTION MATCHING SCORE
    // Calculates how closely a question matches an answer
    // ============================================================

    function score(item, qt) {

        var totalScore = 0;
        var bestScore = 0;

        var i, j, b, v;

        // Compare question words with stored keywords
        item.kt.forEach(function (keyword) {

            b = 0;

            qt.forEach(function (word) {

                v = eq(word, keyword);

                if (v > b) {
                    b = v;
                }

            });

            totalScore += b;

        });


        // Compare question with example questions
        item.xt.forEach(function (example) {

            if (!example.length || !qt.length) {
                return;
            }

            var matchScore = 0;

            qt.forEach(function (word) {

                var bestMatch = 0;

                example.forEach(function (exampleWord) {

                    var value = eq(word, exampleWord);

                    if (value > bestMatch) {
                        bestMatch = value;
                    }

                });

                matchScore += bestMatch > 0
                    ? Math.min(bestMatch, 1.5) / 1.5
                    : 0;

            });

            var similarity =
                (2 * matchScore) / (qt.length + example.length);

            if (similarity > bestScore) {
                bestScore = similarity;
            }

        });

        return totalScore + bestScore * 5;
    }


    // ============================================================
    // 10. GENERATE CHATBOT RESPONSE
    // Finds the most relevant answer
    // ============================================================

    var last = null;

    function reply(question) {

        var qt = toks(question);


        // Handle follow-up questions
        if (
            last &&
            last.p &&
            last.m &&
            /\b(it|that|this|more|details?|elaborate)\b/i.test(question) &&
            qt.some(function (word) {

                return /^(more|detail|elaborate|tech|tool|use|librar)/.test(word);

            })
        ) {

            return {
                h: last.m
            };

        }


        // Calculate scores for all knowledge-base entries
        var results = I.map(function (item) {

            return {
                e: item,
                s: score(item, qt)
            };

        }).sort(function (a, b) {

            return b.s - a.s;

        });


        // Handle questions that cannot be understood
        if (!qt.length || results[0].s < 1.5) {

            var suggestions = results
                .filter(function (item) {

                    return item.s > 0.4;

                })
                .slice(0, 2)
                .map(function (item) {

                    return item.e;

                });


            // Default suggestions
            if (!suggestions.length) {

                suggestions = [I[5], I[3]];

            }


            var labels = {

                project: "Your projects",
                skill: "Your skills",
                edu: "Your education",
                cert: "Certificates",
                hire: "Experience &amp; jobs",
                contact: "Contact details",
                who: "About Sanket"

            };


            return {

                h:
                    "I’m not sure I got that 🤔. Did you mean:<br>" +

                    suggestions.map(function (item) {

                        return (
                            "<button class='sg' data-q='" +
                            item.ex[0] +
                            "'>" +
                            (labels[item.id] || item.id) +
                            "</button>"
                        );

                    }).join(" ") +

                    "<br>or email <a href='mailto:" +
                    MAIL +
                    "'>" +
                    MAIL +
                    "</a>."

            };

        }


        // Select the best matching answer
        var output = [results[0].e];


        // Include a second answer if it is also relevant
        if (
            results[1].s >= 3 &&
            results[1].s >= results[0].s * 0.7 &&
            results[1].e.id !== "hello"
        ) {

            output.push(results[1].e);

        }


        last = output[0];


        return {

            h: output.map(function (item) {

                return item.a;

            }).join("<br><br>")

        };

    }


    // ============================================================
    // 11. NODE.JS SUPPORT
    // Allows testing chatbot logic outside the browser
    // ============================================================

    if (typeof document === "undefined") {

        module.exports = {
            reply: reply
        };

        return;

    }


    // ============================================================
    // 12. CHATBOT STYLES
    // Styles the suggestion buttons
    // ============================================================

    var style = document.createElement("style");

    style.textContent = `

        .bot-m .sg {

            border: 1px solid #C96B3B;
            background: #fff;
            color: #C96B3B;
            border-radius: 99px;
            padding: 3px 10px;
            margin: 4px 4px 0 0;
            font-size: .78rem;
            cursor: pointer;

        }

        .bot-m .sg:hover {

            background: #C96B3B;
            color: #fff;

        }

    `;

    document.head.appendChild(style);


    // ============================================================
    // 13. GET HTML ELEMENTS
    // Connect JavaScript with chatbot HTML elements
    // ============================================================

    var box = document.getElementById("botBox");

    var msgs = document.getElementById("botMsgs");

    var inp = document.getElementById("botIn");

    var chips = document.getElementById("botChips");

    var started = false;


    // ============================================================
    // 14. DISPLAY CHAT MESSAGES
    // Adds user and chatbot messages to the chat window
    // ============================================================

    function add(text, className, isHTML) {

        var message = document.createElement("div");

        message.className = "bot-m " + className;


        if (isHTML) {

            message.innerHTML = text;

        } else {

            message.textContent = text;

        }


        msgs.appendChild(message);

        msgs.scrollTop = msgs.scrollHeight;

    }


    // ============================================================
    // 15. HANDLE USER QUESTIONS
    // Receives a question and displays the chatbot response
    // ============================================================

    function ask(question) {

        question = question.trim();


        if (!question) {
            return;
        }


        // Display user message
        add(question, "u");


        // Generate chatbot answer
        var response = reply(question);


        // Display chatbot answer after a short delay
        setTimeout(function () {

            add(response.h, "b", true);

        }, 350);

    }


    // ============================================================
    // 16. QUICK QUESTION BUTTONS
    // Displays predefined questions in the chatbot
    // ============================================================

    [
        "What projects have you built?",
        "What are your skills?",
        "Where did you study?",
        "Do you have certificates?",
        "Are you open to jobs?",
        "How can I contact you?"

    ].forEach(function (question) {

        var button = document.createElement("button");

        button.type = "button";

        button.textContent = question;


        button.onclick = function () {

            ask(question);

        };


        chips.appendChild(button);

    });


    // ============================================================
    // 17. SUGGESTION BUTTON CLICK EVENT
    // Handles suggested questions from the chatbot
    // ============================================================

    msgs.addEventListener("click", function (event) {

        if (event.target.classList.contains("sg")) {

            ask(event.target.getAttribute("data-q"));

        }

    });


    // ============================================================
    // 18. OPEN AND CLOSE CHATBOT
    // Controls chatbot visibility
    // ============================================================

    function toggle(openState) {

        var open = openState === undefined
            ? !box.classList.contains("open")
            : openState;


        box.classList.toggle("open", open);


        if (open) {

            // Display welcome message only once
            if (!started) {

                started = true;

                add(
                    "Hi! 👋 I’m Sanket’s portfolio assistant. Ask me anything, in your own words.",
                    "b"
                );

            }


            // Focus on the input field
            inp.focus();

        }

    }


    // ============================================================
    // 19. CHATBOT BUTTON EVENTS
    // Connects HTML buttons with JavaScript functions
    // ============================================================

    // Open chatbot
    document.getElementById("botBtn").onclick = function () {

        toggle();

    };


    // Close chatbot
    document.getElementById("botX").onclick = function () {

        toggle(false);

    };


    // Open chatbot using Ask button
    var askButton = document.getElementById("askBtn");

    if (askButton) {

        askButton.onclick = function (event) {

            event.preventDefault();

            toggle(true);

        };

    }


    // ============================================================
    // 20. CHAT FORM SUBMISSION
    // Handles messages submitted by the user
    // ============================================================

    document.getElementById("botForm").onsubmit = function (event) {

        event.preventDefault();


        // Send user question
        ask(inp.value);


        // Clear input field
        inp.value = "";

    };


})();