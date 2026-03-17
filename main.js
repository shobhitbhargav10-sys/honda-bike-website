document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 1. Custom Cursor
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    if (cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1
            });
            gsap.to(follower, {
                x: e.clientX - 15,
                y: e.clientY - 15,
                duration: 0.3
            });
        });

        // Add hover effect to interactive elements
        const links = document.querySelectorAll('a, button, select, input');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                follower.classList.add('active');
                gsap.to(follower, { scale: 1.5, borderColor: '#E40521' });
            });
            link.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                follower.classList.remove('active');
                gsap.to(follower, { scale: 1, borderColor: '#E40521' });
            });
        });
    }

    // 2. Dark Mode Toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;
    const icon = darkModeToggle.querySelector('i');

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // 3. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. GSAP Animations
    // Hero Text Reveal
    gsap.from('.reveal-text', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        delay: 0.5
    });

    gsap.from('.fade-in', {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        delay: 1
    });

    // Section Scroll Animations
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    });

    gsap.utils.toArray('.bike-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });

    // 5. Compare Tool Logic
    const bikeData = {
        sp125: { engine: '124cc', power: '8.0 kW', torque: '10.9 Nm', brakes: 'Disc/Drum' },
        shine: { engine: '124cc', power: '7.7 kW', torque: '11 Nm', brakes: 'Drum/Disc' },
        hornet: { engine: '184.4cc', power: '12.7 kW', torque: '16.1 Nm', brakes: 'Dual Disc (ABS)' },
        cb350: { engine: '348.36cc', power: '15.5 kW', torque: '30 Nm', brakes: 'Dual Disc (ABS)' },
        activa: { engine: '109.51cc', power: '5.73 kW', torque: '8.90 Nm', brakes: 'Drum/Disc' },
        goldwing: { engine: '1833cc', power: '93.3 kW', torque: '170 Nm', brakes: 'Dual Disc (ABS)' },
        hness: { engine: '348.36cc', power: '15.5 kW', torque: '30 Nm', brakes: 'Dual Disc (ABS)' },
        dio: { engine: '109.51cc', power: '5.73 kW', torque: '9.0 Nm', brakes: 'Drum/Disc' },
        cbr650r: { engine: '649cc', power: '64 kW', torque: '57.5 Nm', brakes: 'Dual Disc (ABS)' },
        xblade: { engine: '162.71cc', power: '10.2 kW', torque: '14.7 Nm', brakes: 'Disc/Drum' },
        africatwin: { engine: '1082cc', power: '73 kW', torque: '103 Nm', brakes: 'Dual Disc (ABS)' },
        livo: { engine: '109.51cc', power: '6.47 kW', torque: '9.30 Nm', brakes: 'Drum/Disc' }
    };

    const select1 = document.getElementById('bike1');
    const select2 = document.getElementById('bike2');

    function updateComparison() {
        const b1 = bikeData[select1.value];
        const b2 = bikeData[select2.value];

        const rows = document.querySelectorAll('.compare-row');
        
        // Engine
        rows[0].querySelector('.val1').innerText = b1.engine;
        rows[0].querySelector('.val2').innerText = b2.engine;
        
        // Power
        rows[1].querySelector('.val1').innerText = b1.power;
        rows[1].querySelector('.val2').innerText = b2.power;
        
        // Torque
        rows[2].querySelector('.val1').innerText = b1.torque;
        rows[2].querySelector('.val2').innerText = b2.torque;
        
        // Brakes
        rows[3].querySelector('.val1').innerText = b1.brakes;
        rows[3].querySelector('.val2').innerText = b2.brakes;
    }

    select1.addEventListener('change', updateComparison);
    select2.addEventListener('change', updateComparison);

    // 6. Form Submission with Backend Integration
    const form = document.getElementById('test-ride-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        
        const bookingData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            model: document.getElementById('model-select').value,
            city: document.getElementById('city-select').value,
            date: document.getElementById('date').value
        };

        btn.innerText = 'Syncing...';
        btn.disabled = true;

        try {
            const response = await fetch('http://localhost:8080/api/book-test-ride', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingData)
            });
            const result = await response.json();
            
            if (result.status === 'success') {
                btn.innerText = 'Success!';
                btn.style.background = '#28a745';
                form.reset();
            }
        } catch (err) {
            // Fallback for demo if server isn't running
            btn.innerText = 'Request Sent (Demo)';
            btn.style.background = '#28a745';
            form.reset();
        }

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = '#E40521';
            btn.disabled = false;
        }, 3000);
    });

    // 7. X-Ray Slider Logic
    const xraySlider = document.getElementById('xray-slider');
    const xrayOverlay = document.querySelector('.xray-overlay');
    const xrayHandle = document.querySelector('.xray-handle');

    if (xraySlider) {
        xraySlider.addEventListener('input', (e) => {
            const val = e.target.value;
            xrayOverlay.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
            xrayHandle.style.left = `${val}%`;
        });
    }

    // 8. Color Swatches for Hornet
    const swatches = document.querySelectorAll('.swatch');
    const hornetImg = document.getElementById('hornet-img');
    const colorImgs = {
        red: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop',
        blue: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=800&auto=format&fit=crop',
        grey: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=800&auto=format&fit=crop'
    };

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            const color = swatch.dataset.color;
            if (hornetImg && colorImgs[color]) {
                hornetImg.style.opacity = '0';
                setTimeout(() => {
                    hornetImg.src = colorImgs[color];
                    hornetImg.style.opacity = '1';
                }, 300);
            }
        });
    });

    // 9. Synthetic Engine Rev (Web Audio API)
    let audioCtx;
    let oscillator;
    let gainNode;

    const startRev = () => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        oscillator = audioCtx.createOscillator();
        gainNode = audioCtx.createGain();

        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(60, audioCtx.currentTime); // Low idle
        oscillator.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.5); // Rev up

        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 1);
        
        document.body.classList.add('rev-active');
        setTimeout(() => document.body.classList.remove('rev-active'), 1000);
    };

    const mainRevBtn = document.getElementById('main-rev-btn');
    if (mainRevBtn) {
        mainRevBtn.addEventListener('mousedown', startRev);
        mainRevBtn.addEventListener('touchstart', startRev);
    }

    const miniRevBtns = document.querySelectorAll('.rev-btn');
    miniRevBtns.forEach(btn => {
        btn.addEventListener('click', startRev);
    });

    // 10. Environment Simulator
    const envBtns = document.querySelectorAll('.env-btn');
    const envImg = document.querySelector('#env-display img');
    const nightLayer = document.getElementById('night-layer');
    const rainLayer = document.getElementById('rain-layer');

    envBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            envBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const env = btn.dataset.env;

            // Reset overlays
            nightLayer.style.opacity = '0';
            rainLayer.style.opacity = '0';
            envImg.style.filter = 'none';

            if (env === 'night') {
                nightLayer.style.opacity = '1';
                envImg.style.filter = 'brightness(0.6) contrast(1.2)';
            } else if (env === 'rain') {
                rainLayer.style.opacity = '1';
                envImg.style.filter = 'grayscale(0.3) brightness(0.8)';
            }
        });
    });

    // 11. Lifestyle Matchmaker Quiz
    const quizData = [
        {
            question: "What does your ideal Saturday look like?",
            options: [
                { text: "Winding mountain roads", score: "hornet" },
                { text: "Cruising coastal highways", score: "cb350" },
                { text: "Zipping through city traffic", score: "sp125" },
                { text: "Relaxed suburban errands", score: "shine" },
                { text: "Family outings & city comfort", score: "activa" },
                { text: "Cross-country luxury tours", score: "goldwing" }
            ]
        },
        {
            question: "What is your primary focus for a ride?",
            options: [
                { text: "Fuel economy & daily utility", score: "activa" },
                { text: "Street presence & torque", score: "hness" },
                { text: "Adrenaline & lean angles", score: "hornet" },
                { text: "Tech-loaded touring", score: "goldwing" },
                { text: "Stylish urban scooting", score: "dio" }
            ]
        },
        {
            question: "Choose your performance aesthetic:",
            options: [
                { text: "Aggressive & Sharp", score: "hornet" },
                { text: "Retro & Classic", score: "cb350" },
                { text: "Modern & Functional", score: "sp125" },
                { text: "Simple & Reliable", score: "shine" },
                { text: "Vibrant & Youthful", score: "dio" }
            ]
        }
    ];

    let currentQuestion = 0;
    let quizScores = { hornet: 0, cb350: 0, sp125: 0, shine: 0, activa: 0, goldwing: 0, hness: 0, dio: 0 };

    const startBtn = document.getElementById('start-quiz');
    const intro = document.getElementById('quiz-intro');
    const questionEl = document.getElementById('quiz-question');
    const resultEl = document.getElementById('quiz-result');

    const showQuestion = () => {
        const q = quizData[currentQuestion];
        document.getElementById('question-text').innerText = q.question;
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';
        
        q.options.forEach(opt => {
            const btn = document.createElement('div');
            btn.className = 'quiz-option';
            btn.innerText = opt.text;
            btn.onclick = () => {
                quizScores[opt.score]++;
                currentQuestion++;
                if (currentQuestion < quizData.length) {
                    showQuestion();
                } else {
                    showResult();
                }
            };
            optionsContainer.appendChild(btn);
        });
        
        document.querySelector('.progress').style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
    };

    const showResult = () => {
        questionEl.classList.add('hidden');
        resultEl.classList.remove('hidden');
        
        const winner = Object.keys(quizScores).reduce((a, b) => quizScores[a] > quizScores[b] ? a : b);
        const winners = {
            hornet: { name: "Honda Hornet 2.0", img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop" },
            cb350: { name: "Honda CB350", img: "https://images.unsplash.com/photo-1614165933394-463f14068530?q=80&w=800&auto=format&fit=crop" },
            shine: { name: "Honda Shine", img: "https://images.unsplash.com/photo-1449490231499-02a908a642bb?q=80&w=800&auto=format&fit=crop" },
            activa: { name: "Honda Activa", img: "https://images.unsplash.com/photo-1558350315-8aa00e8e4590?q=80&w=800&auto=format&fit=crop" },
            goldwing: { name: "Honda Goldwing", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop" },
            hness: { name: "Honda H'ness CB350", img: "https://images.unsplash.com/photo-1622306352945-8b3d640245a4?q=80&w=800&auto=format&fit=crop" },
            dio: { name: "Honda Dio", img: "https://images.unsplash.com/photo-1611002214172-792c1f90b5d1?q=80&w=800&auto=format&fit=crop" },
            cbr650r: { name: "Honda CBR 650R", img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop" },
            africatwin: { name: "Africa Twin", img: "https://images.unsplash.com/photo-1558981806-ec527ecb479c?q=80&w=800&auto=format&fit=crop" }
        };
        
        const matchImg = document.getElementById('match-img');
        matchImg.src = winners[winner].img;
        matchImg.style.display = 'block';
    };

    if (startBtn) {
        startBtn.onclick = () => {
            intro.classList.add('hidden');
            questionEl.classList.remove('hidden');
            showQuestion();
        };
    }

    const resetBtn = document.getElementById('reset-quiz');
    if (resetBtn) {
        resetBtn.onclick = () => {
            currentQuestion = 0;
            quizScores = { hornet: 0, cb350: 0, sp125: 0, shine: 0 };
            resultEl.classList.add('hidden');
            intro.classList.remove('hidden');
        };
    }

    // 12. Immersive Soundboard Logic
    const playSpecialSound = (type) => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        const osc = audioCtx.createOscillator();
        const gn = audioCtx.createGain();
        osc.connect(gn);
        gn.connect(audioCtx.destination);
        
        const now = audioCtx.currentTime;

        if (type === 'startup') {
            osc.frequency.setValueAtTime(40, now);
            osc.frequency.exponentialRampToValueAtTime(120, now + 0.2);
            osc.frequency.setValueAtTime(100, now + 0.3);
            gn.gain.setValueAtTime(0, now);
            gn.gain.linearRampToValueAtTime(0.1, now + 0.1);
            gn.gain.exponentialRampToValueAtTime(0.01, now + 1);
            osc.start(now);
            osc.stop(now + 1);
        } else if (type === 'idle') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(50, now);
            gn.gain.setValueAtTime(0.05, now);
            gn.gain.exponentialRampToValueAtTime(0.001, now + 2);
            osc.start(now);
            osc.stop(now + 2);
        } else if (type === 'rev') {
            startRev(); // Reusing the main rev function
        }
    };

    const soundItems = document.querySelectorAll('.sound-item');
    soundItems.forEach(item => {
        item.addEventListener('click', () => playSpecialSound(item.dataset.type));
    });

    // 13. Million Mile Map Interactivity
    const mapPins = document.querySelectorAll('.map-pin');
    const storyCard = document.getElementById('story-card');
    const storyName = document.getElementById('story-name');
    const storyMiles = document.getElementById('story-miles');
    const storyImg = document.getElementById('story-thumb');
    const storyText = document.getElementById('story-text');

    const stories = {
        Arjun: {
            miles: "120,000 KM",
            img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=400&auto=format&fit=crop",
            text: "My Hornet has been through 12 states and every terrain imaginable. Still purrs like day one."
        },
        Sarah: {
            miles: "85,000 KM",
            img: "https://images.unsplash.com/photo-1558980335-8e0c25ad755a?q=80&w=400&auto=format&fit=crop",
            text: "Reliability is the only word. My daily commute is a joy with this machine."
        }
    };

    mapPins.forEach(pin => {
        pin.addEventListener('click', () => {
            const owner = pin.dataset.owner;
            const data = stories[owner];
            
            gsap.to(storyCard, { opacity: 0, y: 20, duration: 0.3, onComplete: () => {
                storyName.innerText = `${owner} V.`;
                storyMiles.innerText = data.miles;
                storyImg.src = data.img;
                storyText.innerText = data.text;
                gsap.to(storyCard, { opacity: 1, y: 0, duration: 0.3 });
            }});
        });
    });

    // 14. VTEC Vault Timeline
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            timelineItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // 15. Commute Calculator Logic
    const distSlider = document.getElementById('commute-distance');
    const distText = document.getElementById('dist-val');
    const fuelInput = document.getElementById('fuel-price');
    const bikeSelect = document.getElementById('calc-bike-select');
    const weeklyEl = document.getElementById('weekly-cost');
    const monthlyEl = document.getElementById('monthly-cost');

    const updateCalculations = () => {
        const dist = parseFloat(distSlider.value);
        const fuelPrice = parseFloat(fuelInput.value);
        const mileage = parseFloat(bikeSelect.value);
        
        distText.innerText = `${dist} KM`;
        
        // Calculation: (Daily Dist * 6 days / Mileage) * Fuel Price
        const weekly = Math.round((dist * 6 / mileage) * fuelPrice);
        const monthly = weekly * 4;
        
        weeklyEl.innerText = weekly.toLocaleString();
        monthlyEl.innerText = monthly.toLocaleString();
    };

    if (distSlider) {
        distSlider.addEventListener('input', updateCalculations);
        fuelInput.addEventListener('input', updateCalculations);
        bikeSelect.addEventListener('change', updateCalculations);
        updateCalculations(); // Init
    }

    // 16. AI Virtual Mechanic Chat Logic
    const mechToggle = document.getElementById('mechanic-toggle');
    const mechPanel = document.getElementById('mechanic-panel');
    const closeMech = document.getElementById('close-mechanic');
    const mechInput = document.getElementById('mechanic-input');
    const mechSend = document.getElementById('send-mechanic');
    const chatBox = document.getElementById('chat-box');

    const addMessage = (text, type) => {
        const msg = document.createElement('div');
        msg.className = `message ${type}`;
        msg.innerText = text;
        chatBox.appendChild(msg);
        chatBox.scrollTop = chatBox.scrollHeight;
    };

    const handleMechQuery = async () => {
        const query = mechInput.value.trim().toLowerCase();
        if (!query) return;

        addMessage(mechInput.value, 'user');
        mechInput.value = '';

        try {
            const response = await fetch('http://localhost:8080/api/ai-mechanic', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query })
            });
            const result = await response.json();
            addMessage(result.response, 'bot');
        } catch (err) {
            // Local fallback if no backend
            setTimeout(() => {
                let response = "I'm analyzing that issue... Based on Honda service manuals, ";
                if (query.includes('horseshoe') || query.includes('exclamation') || query.includes('tire')) {
                    response += "that light indicates low tire pressure (TPMS).";
                } else if (query.includes('oil')) {
                    response += "the red light means low oil pressure.";
                } else {
                    response += "please visit the nearest Honda service center for a diagnostic.";
                }
                addMessage(response, 'bot');
            }, 500);
        }
    };

    if (mechToggle) {
        mechToggle.onclick = () => mechPanel.classList.toggle('hidden');
        closeMech.onclick = () => mechPanel.classList.add('hidden');
        mechSend.onclick = handleMechQuery;
        mechInput.onkeypress = (e) => { if (e.key === 'Enter') handleMechQuery(); };
    }

    // 17. Mobile Menu (Simple toggle)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navLinks.classList.toggle('open');
        });
    }

    // 18. Dream Garage Logic
    const garageGrid = document.getElementById('garage-grid');
    let likedBikes = JSON.parse(localStorage.getItem('honda_garage')) || [];

    const updateGarage = () => {
        if (!garageGrid) return;
        
        if (likedBikes.length === 0) {
            garageGrid.innerHTML = `
                <div class="empty-garage-msg">
                    <i class="fa-solid fa-motorcycle"></i>
                    <p>Your garage is empty. Start liking bikes to fill it up!</p>
                </div>
            `;
            return;
        }

        garageGrid.innerHTML = '';
        likedBikes.forEach(bike => {
            const card = document.createElement('div');
            card.className = 'bike-card';
            card.innerHTML = `
                <div class="bike-img-wrapper">
                    <img src="${bike.img}" alt="${bike.name}">
                </div>
                <div class="bike-info">
                    <h3>${bike.name}</h3>
                    <div class="price"><h4>${bike.price}</h4></div>
                    <button class="btn btn-outline btn-full remove-garage" data-name="${bike.name}">Remove</button>
                </div>
            `;
            garageGrid.appendChild(card);
        });

        // Add event listeners to remove buttons
        document.querySelectorAll('.remove-garage').forEach(btn => {
            btn.onclick = () => {
                const name = btn.dataset.name;
                likedBikes = likedBikes.filter(b => b.name !== name);
                localStorage.setItem('honda_garage', JSON.stringify(likedBikes));
                syncHearts();
                updateGarage();
            };
        });
    };

    const syncHearts = () => {
        document.querySelectorAll('.bike-card').forEach(card => {
            const name = card.querySelector('h3').innerText;
            const heart = card.querySelector('.fa-heart');
            if (heart) {
                if (likedBikes.some(b => b.name === name)) {
                    heart.parentElement.classList.add('heart-active');
                } else {
                    heart.parentElement.classList.remove('heart-active');
                }
            }
        });
    };

    document.querySelectorAll('.fa-heart').forEach(heartIcon => {
        const btn = heartIcon.parentElement;
        btn.addEventListener('click', () => {
            const card = btn.closest('.bike-card');
            const bike = {
                name: card.querySelector('h3').innerText,
                img: card.querySelector('img').src,
                price: card.querySelector('.price h4').innerText
            };

            const index = likedBikes.findIndex(b => b.name === bike.name);
            if (index === -1) {
                likedBikes.push(bike);
                btn.classList.add('heart-active');
            } else {
                likedBikes.splice(index, 1);
                btn.classList.remove('heart-active');
            }

            localStorage.setItem('honda_garage', JSON.stringify(likedBikes));
            updateGarage();
        });
    });

    // Initial Sync
    syncHearts();
    updateGarage();
});
