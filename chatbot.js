/* ===================================
   CHATBOT JAVASCRIPT
   ATU Past Questions Platform
   =================================== */

(function() {
    'use strict';
    
    // Wait for DOM to load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initChatbot);
    } else {
        initChatbot();
    }
    
    function initChatbot() {
        // Get DOM elements
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotContainer = document.getElementById('chatbotContainer');
        const closeChat = document.getElementById('closeChat');
        const minimizeChat = document.getElementById('minimizeChat');
        const chatInput = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendBtn');
        const chatMessages = document.getElementById('chatbotMessages');
        const typingIndicator = document.getElementById('typingIndicator');
        const emojiBtn = document.getElementById('emojiBtn');
        const emojiPicker = document.getElementById('emojiPicker');
        const soundToggle = document.getElementById('soundToggle');
        
        // Message sound (simple beep)
        let messageSound = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBjWO1fPTgjMGHm7A7+OZSA0PVqzn77BdGAo+ltryxnMpBSl+zPLaizsIGGS56+mgUA0NUKXh8bllHAU2jdXzzn0vBSF1xe/glEILEly36+ypWRkJPJPY8s1+MAUoglHx0YhAChpoue3mnlENDU6k4fG7ZiAFMo/V8tGAMQUgc8Tv45ZFDBFYr+ftrV8dCTuR1vHPgi4GG27A7eeaSwwOUKXh8bllHAU5jdTyzn0u');
        
        // Toggle chatbot
        if (chatbotToggle) {
            chatbotToggle.addEventListener('click', openChatbot);
        }
        
        if (closeChat) {
            closeChat.addEventListener('click', closeChatbot);
        }
        
        if (minimizeChat) {
            minimizeChat.addEventListener('click', toggleMinimize);
        }
        
        // Send message handlers
        if (sendBtn) {
            sendBtn.addEventListener('click', handleSendMessage);
        }
        
        if (chatInput) {
            chatInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleSendMessage();
                }
            });
        }
        
        // Quick actions
        document.querySelectorAll('.quick-action-chip').forEach(chip => {
            chip.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                handleQuickAction(action);
            });
        });
        
        // Suggested questions
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const question = this.getAttribute('data-question');
                sendMessage(question);
                this.parentElement.style.display = 'none';
            });
        });
        
        // Emoji picker
        if (emojiBtn && emojiPicker) {
            emojiBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                emojiPicker.style.display = emojiPicker.style.display === 'none' ? 'block' : 'none';
            });
            
            document.querySelectorAll('.emoji-item').forEach(emoji => {
                emoji.addEventListener('click', function() {
                    if (chatInput) {
                        chatInput.value += this.textContent;
                        chatInput.focus();
                    }
                });
            });
            
            // Close emoji picker when clicking outside
            document.addEventListener('click', function(e) {
                if (!emojiBtn.contains(e.target) && !emojiPicker.contains(e.target)) {
                    emojiPicker.style.display = 'none';
                }
            });
        }
        
        // Auto-show notification after 5 seconds
        setTimeout(function() {
            const notification = document.querySelector('.chat-notification');
            if (notification && !chatbotContainer.classList.contains('active')) {
                notification.style.display = 'flex';
            }
        }, 5000);
        
        // Auto-open on first visit (optional)
        if (!localStorage.getItem('chatbotVisited')) {
            setTimeout(function() {
                openChatbot();
                localStorage.setItem('chatbotVisited', 'true');
            }, 3000);
        }
        
        // Functions
        function openChatbot() {
            chatbotContainer.classList.add('active');
            chatbotToggle.style.display = 'none';
            if (chatInput) chatInput.focus();
            const notification = document.querySelector('.chat-notification');
            if (notification) notification.style.display = 'none';
        }
        
        function closeChatbot() {
            chatbotContainer.classList.remove('active');
            chatbotToggle.style.display = 'flex';
        }
        
        function toggleMinimize() {
            chatbotContainer.classList.toggle('minimized');
        }
        
        function handleSendMessage() {
            if (!chatInput) return;
            const message = chatInput.value.trim();
            if (message) {
                sendMessage(message);
                chatInput.value = '';
            }
        }
        
        function sendMessage(message) {
            // Add user message
            addMessage(message, 'user');
            
            // Play sound
            if (soundToggle && soundToggle.checked) {
                messageSound.play().catch(e => console.log('Sound play failed'));
            }
            
            // Show typing indicator
            if (typingIndicator) {
                typingIndicator.style.display = 'flex';
            }
            
            // Simulate bot response
            setTimeout(function() {
                if (typingIndicator) {
                    typingIndicator.style.display = 'none';
                }
                const response = getBotResponse(message);
                addMessage(response, 'bot');
                
                if (soundToggle && soundToggle.checked) {
                    messageSound.play().catch(e => console.log('Sound play failed'));
                }
            }, 1000 + Math.random() * 1000);
        }
        
        function addMessage(content, sender) {
            if (!chatMessages) return;
            
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${sender}-message`;
            
            const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <i class="fas fa-${sender === 'user' ? 'user' : 'robot'}"></i>
                </div>
                <div class="message-content">
                    <div class="message-bubble">
                        ${content}
                    </div>
                    <span class="message-time">${time}</span>
                </div>
            `;
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        function handleQuickAction(action) {
            const actions = {
                departments: () => sendMessage('Show me departments'),
                download: () => sendMessage('How do I download past questions?'),
                upload: () => sendMessage('How can I upload past questions?'),
                contact: () => sendMessage('How can I contact Mr. Bafiku?')
            };
            
            if (actions[action]) {
                actions[action]();
            }
        }
        
        function getBotResponse(message) {
            const lowerMessage = message.toLowerCase();
            
            // Download questions
            if (lowerMessage.includes('download') || (lowerMessage.includes('get') && lowerMessage.includes('question'))) {
                return `<p>To download past questions:</p>
                    <ol>
                        <li>Go to <a href="departments.html" class="message-link">Departments page</a></li>
                        <li>Use filters to find your course</li>
                        <li>Click the "Download" button</li>
                    </ol>
                    <a href="departments.html" class="message-btn">Browse Departments</a>`;
            }
            
            // Upload questions
            if (lowerMessage.includes('upload') || lowerMessage.includes('submit')) {
                return `<p>To upload past questions:</p>
                    <ol>
                        <li>Visit the <a href="upload.html" class="message-link">Upload page</a></li>
                        <li>Fill in course details</li>
                        <li>Upload your PDF files</li>
                        <li>Submit for review</li>
                    </ol>
                    <p>All uploads are reviewed within 24-48 hours!</p>
                    <a href="upload.html" class="message-btn">Upload Now</a>`;
            }
            
            // Contact
            if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('call') || lowerMessage.includes('reach')) {
                return `<p>You can reach <strong>Mr. Bafiku</strong> through:</p>
                    <p>📱 Phone: <a href="tel:0536801965" class="message-link">0536801965</a></p>
                    <p>✉️ Email: <a href="mailto:bafiku@atu.edu.gh" class="message-link">bafiku@atu.edu.gh</a></p>
                    <p>📍 Location: Accra Technical University</p>
                    <a href="contact.html" class="message-btn">Contact Page</a>
                    <a href="tel:0536801965" class="message-btn">Call Now</a>`;
            }
            
            // Vision/Mission
            if (lowerMessage.includes('vision') || lowerMessage.includes('mission') || lowerMessage.includes('goal')) {
                return `<p>Mr. Bafiku's vision is to create an ATU where:</p>
                    <ul>
                        <li>✅ Every student has equal access to resources</li>
                        <li>✅ Every voice is heard</li>
                        <li>✅ Every dream is achievable</li>
                    </ul>
                    <p>Learn more about the campaign:</p>
                    <a href="vision.html" class="message-btn">Read Vision</a>
                    <a href="mission.html" class="message-btn">Read Mission</a>`;
            }
            
            // About
            if (lowerMessage.includes('who') || lowerMessage.includes('about') || lowerMessage.includes('bafiku')) {
                return `<p><strong>Bafiku Emmanuel</strong> (Mr. Bafiku) is running for SRC President at ATU.</p>
                    <p>His mission: Make education accessible to every student through innovative solutions like this platform!</p>
                    <a href="about.html" class="message-btn">Learn More</a>`;
            }
            
            // Departments
            if (lowerMessage.includes('department') || lowerMessage.includes('course') || lowerMessage.includes('faculty')) {
                return `<p>We have past questions for these departments:</p>
                    <ul>
                        <li>📊 Accounting</li>
                        <li>💼 Business Administration</li>
                        <li>📈 Marketing</li>
                        <li>💰 Finance</li>
                        <li>💻 Information Technology</li>
                        <li>⚙️ Engineering</li>
                        <li>And more!</li>
                    </ul>
                    <a href="departments.html" class="message-btn">View All Departments</a>`;
            }
            
            // Help
            if (lowerMessage.includes('help') || lowerMessage.includes('support') || lowerMessage.includes('problem')) {
                return `<p>I'm here to help! You can:</p>
                    <ul>
                        <li>📚 <a href="departments.html" class="message-link">Browse past questions</a></li>
                        <li>📤 <a href="upload.html" class="message-link">Upload resources</a></li>
                        <li>💬 <a href="contact.html" class="message-link">Contact us</a></li>
                        <li>❓ <a href="help.html" class="message-link">Visit Help Center</a></li>
                    </ul>
                    <p>Or ask me specific questions!</p>
                    <a href="help.html" class="message-btn">Help Center</a>`;
            }
            
            // Greetings
            if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey') || lowerMessage.includes('good')) {
                const greetings = [
                    'Hello! 👋 How can I assist you today?',
                    'Hi there! Ready to help you with ATU resources!',
                    'Hey! What can I do for you today?',
                    'Greetings! Ask me anything about ATU Past Questions!'
                ];
                return `<p>${greetings[Math.floor(Math.random() * greetings.length)]}</p>
                    <p>Try asking about:</p>
                    <ul>
                        <li>Downloading past questions</li>
                        <li>Uploading resources</li>
                        <li>Contacting Mr. Bafiku</li>
                        <li>Campaign vision & mission</li>
                    </ul>`;
            }
            
            // Thanks
            if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
                return `<p>You're welcome! 😊 Is there anything else I can help you with?</p>
                    <p>Remember to <strong>Vote Mr. Bafiku for SRC President!</strong> 🎓</p>`;
            }
            
            // Login
            if (lowerMessage.includes('login') || lowerMessage.includes('account') || lowerMessage.includes('register') || lowerMessage.includes('sign')) {
                return `<p>To create an account or login:</p>
                    <ol>
                        <li>Click the <a href="login.html" class="message-link">Login</a> button</li>
                        <li>Choose "Login" or "Register"</li>
                        <li>Fill in your details</li>
                    </ol>
                    <p><strong>Benefits of creating an account:</strong></p>
                    <ul>
                        <li>💾 Save favorite courses</li>
                        <li>🔔 Get notifications</li>
                        <li>📊 Track your progress</li>
                    </ul>
                    <a href="login.html" class="message-btn">Login/Register</a>`;
            }
            
            // Levels
            if (lowerMessage.includes('level') || lowerMessage.includes('100') || lowerMessage.includes('200') || lowerMessage.includes('300') || lowerMessage.includes('400')) {
                return `<p>We have past questions for all levels:</p>
                    <ul>
                        <li>📘 Level 100</li>
                        <li>📗 Level 200</li>
                        <li>📙 Level 300</li>
                        <li>📕 Level 400</li>
                    </ul>
                    <p>Use the filters on the Departments page to find your level!</p>
                    <a href="departments.html" class="message-btn">Browse by Level</a>`;
            }
            
            // Vote/Campaign
            if (lowerMessage.includes('vote') || lowerMessage.includes('election') || lowerMessage.includes('campaign')) {
                return `<p><strong>🗳️ Vote Mr. Bafiku for SRC President!</strong></p>
                    <p>Together, we can make ATU better for every student.</p>
                    <p>Learn more about the campaign:</p>
                    <a href="about.html" class="message-btn">About Mr. Bafiku</a>
                    <a href="vision.html" class="message-btn">Campaign Vision</a>
                    <a href="mission.html" class="message-btn">Mission & Goals</a>`;
            }
            
            // Free
            if (lowerMessage.includes('free') || lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('pay')) {
                return `<p>✨ <strong>Everything is 100% FREE!</strong></p>
                    <p>All past questions, answers, and resources are completely free to access and download.</p>
                    <p>This is Mr. Bafiku's commitment to making education accessible to every ATU student! 🎓</p>`;
            }
            
            // Schedule
            if (lowerMessage.includes('schedule') || lowerMessage.includes('office') || lowerMessage.includes('hours') || lowerMessage.includes('when')) {
                return `<p>📅 <strong>Office Hours:</strong></p>
                    <p>Monday - Friday: 9:00 AM - 5:00 PM<br>
                    Saturday: 10:00 AM - 2:00 PM</p>
                    <p>You can reach out anytime via:</p>
                    <p>📱 <a href="tel:0536801965" class="message-link">0536801965</a></p>
                    <a href="contact.html" class="message-btn">Contact Page</a>`;
            }
            
            // Mobile
            if (lowerMessage.includes('mobile') || (lowerMessage.includes('phone') && lowerMessage.includes('app'))) {
                return `<p>📱 The website is fully responsive and works great on:</p>
                    <ul>
                        <li>✅ Mobile phones</li>
                        <li>✅ Tablets</li>
                        <li>✅ Desktop computers</li>
                    </ul>
                    <p>Access it anywhere, anytime! No app download needed. 🚀</p>`;
            }
            
            // Default response
            return `<p>I understand you're asking about "${message}"</p>
                <p>I can help you with:</p>
                <ul>
                    <li>📥 Downloading past questions</li>
                    <li>📤 Uploading resources</li>
                    <li>📞 Contacting Mr. Bafiku</li>
                    <li>ℹ️ Campaign information</li>
                    <li>❓ General questions</li>
                </ul>
                <p>Try asking something specific, or use the quick action buttons above!</p>
                <a href="help.html" class="message-btn">Visit Help Center</a>
                <a href="contact.html" class="message-btn">Contact Us</a>`;
        }
    }
    
})();