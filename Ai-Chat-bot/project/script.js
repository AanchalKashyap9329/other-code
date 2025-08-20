

class StudentSupportChatbot {
    constructor() {
        // 🔑 IMPORTANT: Replace with your actual Google Gemini API key
        this.API_KEY = import.meta.env.GEMINI_API_KEY;
        this.API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${this.API_KEY}`;
        
        // System prompt for the AI to maintain consistent behavior
        this.SYSTEM_PROMPT = `You are a friendly, supportive student counselor AI that helps students with studies, motivation, and placement preparation. Provide helpful, motivational, and respectful answers. Keep responses concise but caring, and always maintain a positive, encouraging tone. Focus on practical advice and emotional support.`;
        
        // DOM elements
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.charCounter = document.getElementById('charCounter');
        this.statusIndicator = document.getElementById('statusIndicator');
        this.errorModal = document.getElementById('errorModal');
        this.closeErrorBtn = document.getElementById('closeError');
        this.welcomeTime = document.getElementById('welcomeTime');
        
        // Initialize the chatbot
        this.init();
    }
    
    // ====================================
    // Initialization
    // ====================================
    init() {
        this.setupEventListeners();
        this.setupWelcomeMessage();
        this.checkAPIKey();
        this.focusInput();
    }
    
    // Set up all event listeners
    setupEventListeners() {
        // Send button click
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        
        // Enter key press (but allow Shift+Enter for new lines)
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });
        
        // Auto-resize textarea and character counter
        this.messageInput.addEventListener('input', () => {
            this.updateCharCounter();
            this.autoResizeTextarea();
        });
        
        // Error modal close
        this.closeErrorBtn.addEventListener('click', () => this.hideErrorModal());
        
        // Click outside modal to close
        this.errorModal.addEventListener('click', (e) => {
            if (e.target === this.errorModal) {
                this.hideErrorModal();
            }
        });
        
        // Handle window resize
        window.addEventListener('resize', () => {
            this.scrollToBottom();
        });
    }
    
    // Set up welcome message timestamp
    setupWelcomeMessage() {
        this.welcomeTime.textContent = this.formatTime(new Date());
    }
    
    // Check if API key is properly configured
    checkAPIKey() {
        if (this.API_KEY === 'YOUR_GEMINI_API_KEY_HERE' || !this.API_KEY) {
            this.updateStatus('Configure API key', 'warning');
            setTimeout(() => {
                this.showErrorModal('API Configuration Required', 
                    'Please add your Google Gemini API key to the script.js file to start chatting.');
            }, 2000);
        } else {
            this.updateStatus('Ready to help', 'online');
        }
    }
    
    // Focus on input field
    focusInput() {
        this.messageInput.focus();
    }
    
    // ====================================
    // Message Handling
    // ====================================
    async handleSendMessage() {
        const message = this.messageInput.value.trim();
        
        // Validate message
        if (!message) {
            this.shakeInput();
            return;
        }
        
        if (!this.API_KEY || this.API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
            this.showErrorModal('API Key Missing', 
                'Please configure your Google Gemini API key in the script.js file.');
            return;
        }
        
        // Disable input during processing
        this.setInputState(false);
        
        // Add user message to chat
        this.addMessage(message, 'user');
        
        // Clear input
        this.messageInput.value = '';
        this.updateCharCounter();
        this.autoResizeTextarea();
        
        try {
            // Show typing indicator
            this.showTypingIndicator();
            this.updateStatus('AI is thinking...', 'thinking');
            
            // Get AI response
            const response = await this.getAIResponse(message);
            
            // Hide typing indicator
            this.hideTypingIndicator();
            
            // Add AI response to chat
            this.addMessage(response, 'bot');
            
            this.updateStatus('Ready to help', 'online');
            
        } catch (error) {
            console.error('Error getting AI response:', error);
            this.hideTypingIndicator();
            this.handleError(error);
        } finally {
            // Re-enable input
            this.setInputState(true);
            this.focusInput();
        }
    }
    
    // Add message to chat interface
    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const avatar = sender === 'bot' ? '🤖' : '👤';
        const time = this.formatTime(new Date());
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <div class="message-bubble">
                    <p>${this.formatMessageContent(content)}</p>
                </div>
                <div class="message-time">${time}</div>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        
        // Trigger animation
        setTimeout(() => {
            messageDiv.style.animationDelay = '0.1s';
        }, 50);
        
        this.scrollToBottom();
    }
    
    // Format message content (convert line breaks, etc.)
    formatMessageContent(content) {
        return content
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>');
    }
    
    // ====================================
    // AI Integration
    // ====================================
    async getAIResponse(userMessage) {
        const requestBody = {
            contents: [{
                parts: [{
                    text: `${this.SYSTEM_PROMPT}\n\nStudent: ${userMessage}`
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                topK: 40,
                topP: 0.95,
                maxOutputTokens: 1024,
            },
            safetySettings: [
                {
                    category: "HARM_CATEGORY_HARASSMENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_HATE_SPEECH",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                },
                {
                    category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                    threshold: "BLOCK_MEDIUM_AND_ABOVE"
                }
            ]
        };
        
        const response = await fetch(this.API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(`API request failed: ${response.status} - ${errorData.error?.message || response.statusText}`);
        }
        
        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid response format from AI service');
        }
        
        return data.candidates[0].content.parts[0].text;
    }
    
    // ====================================
    // UI Helper Functions
    // ====================================
    
    // Show typing indicator
    showTypingIndicator() {
        this.typingIndicator.classList.add('show');
        this.scrollToBottom();
    }
    
    // Hide typing indicator
    hideTypingIndicator() {
        this.typingIndicator.classList.remove('show');
    }
    
    // Update character counter
    updateCharCounter() {
        const length = this.messageInput.value.length;
        this.charCounter.textContent = `${length}/1000`;
        
        if (length > 900) {
            this.charCounter.style.color = '#dc2626';
        } else if (length > 700) {
            this.charCounter.style.color = '#f59e0b';
        } else {
            this.charCounter.style.color = '#6b7280';
        }
    }
    
    // Auto-resize textarea based on content
    autoResizeTextarea() {
        this.messageInput.style.height = 'auto';
        this.messageInput.style.height = Math.min(this.messageInput.scrollHeight, 120) + 'px';
    }
    
    // Set input state (enabled/disabled)
    setInputState(enabled) {
        this.messageInput.disabled = !enabled;
        this.sendButton.disabled = !enabled;
        
        if (enabled) {
            this.chatMessages.parentElement.classList.remove('loading');
        } else {
            this.chatMessages.parentElement.classList.add('loading');
        }
    }
    
    // Shake input for invalid input
    shakeInput() {
        this.messageInput.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            this.messageInput.style.animation = '';
        }, 500);
        this.focusInput();
    }
    
    // Scroll chat to bottom
    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 100);
    }
    
    // Update status indicator
    updateStatus(text, type) {
        const statusText = this.statusIndicator.querySelector('.status-text');
        const statusDot = this.statusIndicator.querySelector('.status-dot');
        
        statusText.textContent = text;
        
        // Reset all status classes
        statusDot.className = 'status-dot';
        
        // Add appropriate status class
        switch (type) {
            case 'online':
                statusDot.style.background = '#10b981';
                break;
            case 'thinking':
                statusDot.style.background = '#f59e0b';
                statusDot.style.animation = 'pulse 1s ease-in-out infinite';
                break;
            case 'warning':
                statusDot.style.background = '#ef4444';
                break;
            default:
                statusDot.style.background = '#6b7280';
        }
    }
    
    // Format time for display
    formatTime(date) {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }
    
    // ====================================
    // Error Handling
    // ====================================
    
    // Handle errors with user-friendly messages
    handleError(error) {
        console.error('Chatbot error:', error);
        
        let errorMessage = 'Something went wrong. Please try again.';
        
        if (error.message.includes('API key')) {
            errorMessage = 'Invalid API key. Please check your Google Gemini API key configuration.';
        } else if (error.message.includes('quota')) {
            errorMessage = 'API quota exceeded. Please check your Google Cloud billing and quotas.';
        } else if (error.message.includes('network') || error.name === 'NetworkError') {
            errorMessage = 'Network connection issue. Please check your internet connection.';
        }
        
        // Add error message to chat
        this.addMessage(`I apologize, but I encountered an error: ${errorMessage}. Please try again in a moment.`, 'bot');
        
        this.updateStatus('Connection issue', 'warning');
    }
    
    // Show error modal
    showErrorModal(title, message) {
        const modal = document.getElementById('errorModal');
        const titleElement = modal.querySelector('h3');
        const messageElement = modal.querySelector('#errorMessage');
        
        titleElement.textContent = title;
        messageElement.textContent = message;
        
        modal.classList.add('show');
    }
    
    // Hide error modal
    hideErrorModal() {
        this.errorModal.classList.remove('show');
    }
}

// ====================================
// Additional CSS Animation for Shake Effect
// ====================================
const shakeCSS = `
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
    20%, 40%, 60%, 80% { transform: translateX(5px); }
}
`;

// Inject shake animation CSS
const style = document.createElement('style');
style.textContent = shakeCSS;
document.head.appendChild(style);

// ====================================
// Initialize Chatbot when DOM is loaded
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    window.chatbot = new StudentSupportChatbot();
    
    // Add some helpful console messages for developers
    console.log('🎓 Student Support Chatbot initialized');
    console.log('📝 To configure your API key, edit the API_KEY variable in script.js');
    console.log('🔧 For support, check the browser console for any error messages');
});