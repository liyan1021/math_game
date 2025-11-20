// 游戏主逻辑
const game = {
    // 游戏状态
    state: {
        currentPage: 'welcome',
        character: null,
        age: null,
        difficulty: null,
        questionType: null,
        level: 1,
        currentQuestion: 0,
        correctAnswers: 0,
        consecutiveCorrect: 0,
        maxConsecutive: 0,
        totalCoins: 0,
        startTime: null,
        questions: [],
        currentAnswer: null
    },

    // 难度配置
    difficultyConfig: {
        easy: { max: 10, coins: 10, name: '简单' },
        medium: { max: 20, coins: 20, name: '中等' },
        hard: { max: 100, coins: 50, name: '困难' }
    },

    // 角色映射
    characterMap: {
        'boy': '👦',
        'girl': '👧',
        'cat': '🐱',
        'dog': '🐶',
        'panda': '🐼',
        'rabbit': '🐰'
    },

    // 初始化
    init() {
        this.goToPage('welcome');
        this.setupEventListeners();
    },

    // 设置事件监听
    setupEventListeners() {
        // 回车键提交答案
        const answerInput = document.getElementById('answer-input');
        if (answerInput) {
            answerInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.submitAnswer();
                }
            });
        }

        // 年龄输入回车
        const ageInput = document.getElementById('age-input');
        if (ageInput) {
            ageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.submitAge();
                }
            });
        }
    },

    // 页面切换
    goToPage(pageName) {
        AudioSystem.playButton();
        
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        const targetPage = document.getElementById(pageName + '-page');
        if (targetPage) {
            targetPage.classList.add('active');
            this.state.currentPage = pageName;
        }
    },

    // 选择角色
    selectCharacter(character, event) {
        AudioSystem.playClick();
        
        // 移除之前的选中状态
        document.querySelectorAll('.character-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // 添加选中状态
        if (event && event.target) {
            event.target.closest('.character-card').classList.add('selected');
        }
        
        this.state.character = character;
        
        // 自动进入下一页
        setTimeout(() => {
            this.goToPage('age-input');
        }, 500);
    },

    // 提交年龄
    submitAge() {
        const ageInput = document.getElementById('age-input');
        const age = parseInt(ageInput.value);
        
        if (isNaN(age) || age < 4 || age > 10) {
            alert('请输入4到10之间的年龄哦！');
            return;
        }
        
        AudioSystem.playSuccess();
        this.state.age = age;
        
        // 根据年龄推荐难度（可选实现）
        this.goToPage('difficulty');
    },

    // 选择难度
    selectDifficulty(difficulty, event) {
        AudioSystem.playClick();
        
        // 移除之前的选中状态
        document.querySelectorAll('[data-difficulty]').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 添加选中状态
        if (event && event.target) {
            event.target.closest('.option-btn').classList.add('selected');
        }
        
        this.state.difficulty = difficulty;
        this.checkCanStart();
    },

    // 选择题型
    selectType(type, event) {
        AudioSystem.playClick();
        
        // 移除之前的选中状态
        document.querySelectorAll('[data-type]').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 添加选中状态
        if (event && event.target) {
            event.target.closest('.option-btn').classList.add('selected');
        }
        
        this.state.questionType = type;
        this.checkCanStart();
    },

    // 检查是否可以开始
    checkCanStart() {
        const startBtn = document.getElementById('start-level-btn');
        if (this.state.difficulty && this.state.questionType) {
            startBtn.disabled = false;
        }
    },

    // 开始关卡
    startLevel() {
        AudioSystem.playSuccess();
        
        // 重置关卡数据
        this.state.currentQuestion = 0;
        this.state.correctAnswers = 0;
        this.state.consecutiveCorrect = 0;
        this.state.startTime = Date.now();
        
        // 生成20道题目
        this.generateQuestions();
        
        // 显示游戏页面
        this.goToPage('game');
        
        // 更新UI
        this.updateGameUI();
        
        // 显示第一题
        this.showQuestion();
    },

    // 生成题目
    generateQuestions() {
        this.state.questions = [];
        const config = this.difficultyConfig[this.state.difficulty];
        
        for (let i = 0; i < 20; i++) {
            let num1, num2, operator, answer;
            
            // 根据题型生成
            if (this.state.questionType === 'random') {
                operator = Math.random() > 0.5 ? '+' : '-';
            } else if (this.state.questionType === 'add') {
                operator = '+';
            } else {
                operator = '-';
            }
            
            // 生成数字
            if (operator === '+') {
                num1 = Math.floor(Math.random() * config.max) + 1;
                num2 = Math.floor(Math.random() * config.max) + 1;
                answer = num1 + num2;
            } else {
                // 减法确保结果为正数
                num1 = Math.floor(Math.random() * config.max) + 1;
                num2 = Math.floor(Math.random() * num1) + 1;
                answer = num1 - num2;
            }
            
            this.state.questions.push({
                num1,
                num2,
                operator,
                answer
            });
        }
    },

    // 显示题目
    showQuestion() {
        const question = this.state.questions[this.state.currentQuestion];
        
        document.getElementById('num1').textContent = question.num1;
        document.getElementById('num2').textContent = question.num2;
        document.getElementById('operator').textContent = question.operator;
        
        // 清空输入框和隐藏错误提示
        const answerInput = document.getElementById('answer-input');
        const errorHint = document.getElementById('error-hint');
        
        answerInput.value = '';
        answerInput.style.borderColor = '';
        answerInput.focus();
        
        if (errorHint) {
            errorHint.classList.remove('show');
        }
        
        this.state.currentAnswer = question.answer;
    },

    // 更新游戏UI
    updateGameUI() {
        document.getElementById('level-display').textContent = this.state.level;
        document.getElementById('question-progress').textContent = 
            `${this.state.currentQuestion + 1}/20`;
        document.getElementById('coins-display').textContent = this.state.totalCoins;
        
        // 显示角色
        const characterEmoji = this.characterMap[this.state.character] || '👦';
        document.getElementById('game-character').textContent = characterEmoji;
    },

    // 提交答案
    submitAnswer() {
        const answerInput = document.getElementById('answer-input');
        const userAnswer = parseInt(answerInput.value);
        
        if (isNaN(userAnswer)) {
            return;
        }
        
        // 判断答案
        if (userAnswer === this.state.currentAnswer) {
            this.handleCorrectAnswer();
        } else {
            this.handleWrongAnswer();
        }
    },

    // 处理正确答案
    handleCorrectAnswer() {
        AudioSystem.playSuccess();
        
        // 创建星星爆炸效果
        const rect = document.getElementById('answer-input').getBoundingClientRect();
        ParticleSystem.createStarExplosion(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2
        );
        
        // 更新统计
        this.state.correctAnswers++;
        this.state.consecutiveCorrect++;
        if (this.state.consecutiveCorrect > this.state.maxConsecutive) {
            this.state.maxConsecutive = this.state.consecutiveCorrect;
        }
        
        // 短暂延迟后进入下一题
        setTimeout(() => {
            this.nextQuestion();
        }, 800);
    },

    // 处理错误答案
    handleWrongAnswer() {
        AudioSystem.playError();
        
        // 重置连续答对数
        this.state.consecutiveCorrect = 0;
        
        // 显示提示，让玩家重新作答
        const answerInput = document.getElementById('answer-input');
        const errorHint = document.getElementById('error-hint');
        
        answerInput.style.borderColor = '#e74c3c';
        errorHint.classList.add('show');
        
        // 晃动输入框提示错误
        answerInput.style.animation = 'shake 0.5s';
        
        // 清空输入框，让用户重新输入
        setTimeout(() => {
            answerInput.value = '';
            answerInput.style.borderColor = '';
            answerInput.style.animation = '';
            answerInput.focus();
        }, 500);
        
        // 2秒后隐藏错误提示
        setTimeout(() => {
            errorHint.classList.remove('show');
        }, 2000);
    },

    // 下一题
    nextQuestion() {
        this.state.currentQuestion++;
        
        if (this.state.currentQuestion >= 20) {
            // 关卡完成
            this.levelComplete();
        } else {
            // 显示下一题
            this.updateGameUI();
            this.showQuestion();
        }
    },

    // 关卡完成
    levelComplete() {
        AudioSystem.playLevelComplete();
        
        // 计算奖励
        const earnedCoins = this.difficultyConfig[this.state.difficulty].coins;
        this.state.totalCoins += earnedCoins;
        
        // 计算统计数据
        const accuracy = Math.round((this.state.correctAnswers / 20) * 100);
        const totalTime = Math.floor((Date.now() - this.state.startTime) / 1000);
        const minutes = Math.floor(totalTime / 60);
        const seconds = totalTime % 60;
        
        // 显示结算页面
        this.goToPage('result');
        
        // 创建烟花和彩带效果
        setTimeout(() => {
            ParticleSystem.createFireworks();
            ParticleSystem.createConfetti();
        }, 300);
        
        // 更新结算页面数据
        document.getElementById('earned-coins').textContent = `+${earnedCoins} 💰`;
        document.getElementById('accuracy').textContent = `${accuracy}%`;
        document.getElementById('streak').textContent = `${this.state.maxConsecutive} 题`;
        document.getElementById('total-time').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    },

    // 下一关
    nextLevel() {
        AudioSystem.playButton();
        
        this.state.level++;
        this.startLevel();
    },

    // 返回菜单
    backToMenu() {
        AudioSystem.playButton();
        
        // 重置部分状态
        this.state.difficulty = null;
        this.state.questionType = null;
        
        // 清除难度和题型选择
        document.querySelectorAll('[data-difficulty]').forEach(btn => {
            btn.classList.remove('selected');
        });
        document.querySelectorAll('[data-type]').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 禁用开始按钮
        const startBtn = document.getElementById('start-level-btn');
        if (startBtn) {
            startBtn.disabled = true;
        }
        
        this.goToPage('difficulty');
    }
};

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    game.init();
});

