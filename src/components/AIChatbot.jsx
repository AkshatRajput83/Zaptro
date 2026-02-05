import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Loader } from 'lucide-react'

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "👋 Hello! I'm Zaptro AI Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // AI Response Generator
  const generateAIResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    const responses = {
      greetings: ['hello', 'hi', 'hey', 'greetings'],
      products: ['product', 'item', 'what do you sell', 'what products', 'shop'],
      price: ['price', 'cost', 'expensive', 'cheap', 'discount', 'offer'],
      shipping: ['ship', 'delivery', 'free delivery', 'how long', 'when will'],
      cart: ['cart', 'add to cart', 'how to add', 'purchase', 'buy'],
      account: ['account', 'login', 'sign in', 'register', 'profile'],
      payment: ['payment', 'pay', 'card', 'payment method', 'checkout'],
    }

    let botResponse = ''

    if (responses.greetings.some(word => lowerMessage.includes(word))) {
      botResponse = "Welcome to Zaptro! 🛍️ I'm here to help you shop and answer any questions. What are you looking for today?"
    } else if (responses.products.some(word => lowerMessage.includes(word))) {
      botResponse = "We offer a wide variety of quality products from electronics to fashion! Check our Products section for more details. Would you like recommendations? 🎁"
    } else if (responses.price.some(word => lowerMessage.includes(word))) {
      botResponse = "Our prices are competitive and we often have special offers! 💰 Use promo codes like SAVE10 or SAVE20 for discounts. Browse our products to see current pricing."
    } else if (responses.shipping.some(word => lowerMessage.includes(word))) {
      botResponse = "🚚 We offer FREE shipping on all orders! Delivery usually takes 5-7 business days depending on your location."
    } else if (responses.cart.some(word => lowerMessage.includes(word))) {
      botResponse = "It's easy! 🛒 Click the 'Add to Cart' button on any product, manage your cart, and proceed to checkout. Need help? Contact us anytime!"
    } else if (responses.account.some(word => lowerMessage.includes(word))) {
      botResponse = "👤 Sign in using the Sign In button in the navbar with your Clerk account. You can also use social login for convenience!"
    } else if (responses.payment.some(word => lowerMessage.includes(word))) {
      botResponse = "💳 We accept multiple payment methods. During checkout, select your preferred payment option. Your data is secure with us! 🔒"
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      botResponse = "You're welcome! 😊 Let me know if you need anything else. Happy shopping! 🎉"
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('help')) {
      botResponse = "I'm here to help! 🤝 You can ask me about:\n• Products & Pricing\n• Shipping & Delivery\n• How to use our site\n• Payment Methods\n• General Questions"
    } else {
      botResponse = "That's a great question! 🤔 For more specific inquiries, please visit our Contact page or reach out via WhatsApp/Email. Our team is always ready to help!"
    }

    return botResponse
  }

  // Handle Send Message
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue)
      const botMessage = {
        id: messages.length + 2,
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsLoading(false)
    }, 800)
  }

  // Handle Enter key
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="fixed bottom-6 right-3 md:right-6 z-40">
      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white shadow-2xl rounded-lg w-80 sm:w-96 h-96 flex flex-col border border-gray-200 mb-3 animate-in fade-in slide-in-from-bottom-2 max-h-screen sm:max-h-96 max-w-xs sm:max-w-md">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-3 md:p-4 rounded-t-lg flex justify-between items-center flex-shrink-0">
            <div>
              <h3 className="font-bold text-base md:text-lg">Zaptro AI</h3>
              <p className="text-xs opacity-90">Online • Ready to help</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-red-700 p-1 rounded transition flex-shrink-0"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs rounded-lg px-3 md:px-4 py-2 text-sm ${
                    message.sender === 'user'
                      ? 'bg-red-500 text-white rounded-br-none'
                      : 'bg-gray-200 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-line break-words">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-red-100' : 'text-gray-600'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-200 text-gray-900 rounded-lg rounded-bl-none px-3 md:px-4 py-3">
                  <Loader size={18} className="animate-spin" />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-2 md:p-3 bg-white rounded-b-lg flex-shrink-0">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me..."
                className="flex-1 border border-gray-300 rounded-lg px-2 md:px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition disabled:opacity-50 flex-shrink-0"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Press Enter to send
            </p>
          </div>
        </div>
      )}

      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`p-3 md:p-4 rounded-full shadow-lg transition duration-300 ${
          isOpen
            ? 'bg-red-500 hover:bg-red-600 rotate-90'
            : 'bg-red-500 hover:bg-red-600 animate-bounce'
        } text-white flex items-center justify-center flex-shrink-0`}
      >
        {isOpen ? (
          <X size={20} />
        ) : (
          <MessageCircle size={20} />
        )}
      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="absolute bottom-20 right-0 bg-gray-800 text-white px-2 md:px-3 py-1 md:py-2 rounded text-xs md:text-sm whitespace-nowrap opacity-0 hover:opacity-100 transition pointer-events-none">
          Chat with AI
        </div>
      )}
    </div>
  )
}

export default AIChatbot
