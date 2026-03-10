document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Profile Management (localStorage) ---
    const userName = document.getElementById('user-name');
    const userDegree = document.getElementById('user-degree');
    const profileImg = document.getElementById('profile-img');
    const imgUpload = document.getElementById('img-upload');

    // Load saved data
    const savedData = JSON.parse(localStorage.getItem('portfolio-profile') || '{}');
    if (savedData.name) userName.innerText = savedData.name;
    if (savedData.degree) userDegree.innerText = savedData.degree;
    if (savedData.image) profileImg.src = savedData.image;

    // Save data function
    const saveData = () => {
        const data = {
            name: userName.innerText,
            degree: userDegree.innerText,
            image: profileImg.src
        };
        localStorage.setItem('portfolio-profile', JSON.stringify(data));
    };

    // Auto-save on input
    userName.addEventListener('input', saveData);
    userDegree.addEventListener('input', saveData);

    // Image upload handler
    imgUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                profileImg.src = event.target.result;
                saveData();
            };
            reader.readAsDataURL(file);
        }
    });


    // --- 2. Fibonacci Generator Logic ---
    const fibInput = document.getElementById('fib-n');
    const fibBtn = document.getElementById('generate-fib');
    const fibOutput = document.getElementById('fib-output');

    const generateFibonacci = (n) => {
        if (n <= 0) return "Please enter a number greater than 0.";
        if (n === 1) return [0];
        
        let sequence = [0, 1];
        while (sequence.length < n) {
            sequence.push(sequence[sequence.length - 1] + sequence[sequence.length - 2]);
        }
        return sequence.slice(0, n).join(', ');
    };

    fibBtn.addEventListener('click', () => {
        const n = parseInt(fibInput.value);
        fibOutput.innerText = generateFibonacci(n);
        
        // Add a subtle animation to the output
        fibOutput.style.opacity = '0';
        setTimeout(() => {
            fibOutput.style.transition = 'opacity 0.5s ease';
            fibOutput.style.opacity = '1';
        }, 10);
    });


    // --- 3. Toggle Python Source Code ---
    const toggleCodeBtn = document.querySelector('.toggle-code');
    const codeBlock = document.querySelector('.code-block');

    toggleCodeBtn.addEventListener('click', () => {
        codeBlock.classList.toggle('hidden');
        toggleCodeBtn.innerText = codeBlock.classList.contains('hidden') 
            ? 'Show Python Source' 
            : 'Hide Python Source';
    });


    // --- 4. Particle Background Animation (Nature Vibes) ---
    const particleContainer = document.getElementById('particle-container');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random sizes, positions, and colors (nature palette)
        const size = Math.random() * 4 + 2;
        const colorPalette = ['#ffffff', '#b4c3b4', '#d8c3a5', '#ffd1dc'];
        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.top = `${Math.random() * 100}vh`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.backgroundColor = color;
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        
        particleContainer.appendChild(particle);
        
        animateParticle(particle);
    }

    function animateParticle(p) {
        const duration = Math.random() * 15000 + 10000;
        const xMovement = (Math.random() - 0.5) * 200;
        const yMovement = (Math.random() - 0.5) * 200;

        p.animate([
            { transform: 'translate(0, 0)', opacity: p.style.opacity },
            { transform: `translate(${xMovement}px, ${yMovement}px)`, opacity: 0.1 },
            { transform: 'translate(0, 0)', opacity: p.style.opacity }
        ], {
            duration: duration,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    }
});
