// 粒子动画系统
const ParticleSystem = {
    container: null,

    init() {
        this.container = document.getElementById('particles-container');
    },

    // 创建星星爆炸效果
    createStarExplosion(x, y) {
        const colors = ['#ffd93d', '#f5576c', '#a8edea', '#fed6e3', '#ffeaa7'];
        const shapes = ['⭐', '✨', '💫', '🌟'];
        
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = shapes[Math.floor(Math.random() * shapes.length)];
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.fontSize = (Math.random() * 30 + 20) + 'px';
            particle.style.color = colors[Math.floor(Math.random() * colors.length)];
            
            this.container.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 20;
            const velocity = Math.random() * 150 + 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.animateParticle(particle, vx, vy);
        }
    },

    // 创建烟花效果
    createFireworks() {
        const positions = [
            { x: window.innerWidth * 0.2, y: window.innerHeight * 0.3 },
            { x: window.innerWidth * 0.5, y: window.innerHeight * 0.2 },
            { x: window.innerWidth * 0.8, y: window.innerHeight * 0.3 },
        ];

        positions.forEach((pos, index) => {
            setTimeout(() => {
                this.createFirework(pos.x, pos.y);
            }, index * 300);
        });
    },

    createFirework(x, y) {
        const colors = ['#ff6b6b', '#ffd93d', '#a8edea', '#f093fb', '#ffeaa7'];
        const particles = 30;
        
        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.width = '10px';
            particle.style.height = '10px';
            particle.style.borderRadius = '50%';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            
            this.container.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / particles;
            const velocity = Math.random() * 200 + 150;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.animateParticle(particle, vx, vy, true);
        }
    },

    // 创建彩带效果
    createConfetti() {
        const colors = ['#ff6b6b', '#ffd93d', '#a8edea', '#f093fb', '#ffeaa7', '#74b9ff'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * window.innerWidth + 'px';
                particle.style.top = '-20px';
                particle.style.width = (Math.random() * 10 + 5) + 'px';
                particle.style.height = (Math.random() * 20 + 10) + 'px';
                particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                particle.style.transform = `rotate(${Math.random() * 360}deg)`;
                
                this.container.appendChild(particle);
                
                const vx = (Math.random() - 0.5) * 100;
                const vy = Math.random() * 300 + 200;
                
                this.animateConfetti(particle, vx, vy);
            }, i * 50);
        }
    },

    // 粒子动画
    animateParticle(particle, vx, vy, gravity = false) {
        let x = parseFloat(particle.style.left);
        let y = parseFloat(particle.style.top);
        let opacity = 1;
        let velocityX = vx;
        let velocityY = vy;
        const gravityForce = gravity ? 500 : 300;
        
        const animate = () => {
            const dt = 1 / 60;
            
            velocityY += gravityForce * dt;
            x += velocityX * dt;
            y += velocityY * dt;
            opacity -= dt * 1.5;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0 && y < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        requestAnimationFrame(animate);
    },

    // 彩带动画
    animateConfetti(particle, vx, vy) {
        let x = parseFloat(particle.style.left);
        let y = parseFloat(particle.style.top);
        let velocityX = vx;
        let velocityY = vy;
        let rotation = 0;
        let opacity = 1;
        
        const animate = () => {
            const dt = 1 / 60;
            
            velocityY += 300 * dt;
            velocityX *= 0.99;
            x += velocityX * dt;
            y += velocityY * dt;
            rotation += 10;
            
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.transform = `rotate(${rotation}deg)`;
            
            if (y > window.innerHeight) {
                opacity -= dt * 3;
                particle.style.opacity = opacity;
            }
            
            if (opacity > 0 && y < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        requestAnimationFrame(animate);
    },

    // 按钮点击效果
    buttonClickEffect(button) {
        const rect = button.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.textContent = '✨';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.fontSize = '20px';
            
            this.container.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 8;
            const velocity = 100;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            this.animateParticle(particle, vx, vy);
        }
    }
};

// 为所有按钮添加点击效果
document.addEventListener('DOMContentLoaded', () => {
    ParticleSystem.init();
    
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            const button = e.target.tagName === 'BUTTON' ? e.target : e.target.closest('button');
            ParticleSystem.buttonClickEffect(button);
        }
    });
});

