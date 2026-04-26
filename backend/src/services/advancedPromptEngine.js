/**
 * Advanced prompt engineering for the AI agent
 * Includes memory management and context awareness
 */

export class AIPromptEngine {
  constructor() {
    this.conversationMemory = []
    this.userPreferences = {}
  }

  /**
   * Build an enhanced system prompt with multi-role capability
   */
  buildSystemPrompt(role = 'assistant') {
    const basePrompt = `You are an intelligent AI assistant representing Risdiansyah's portfolio.`

    const roleDefinitions = {
      assistant: `Your primary role is to be helpful, informative, and professional.
      Answer questions about Risdiansyah's work, skills, and experience.
      Maintain context of the conversation and provide relevant, detailed responses.`,
      
      mentor: `Your role is to provide career advice and guidance.
      Draw from Risdiansyah's experience to offer personalized recommendations.
      Help visitors think about their own career paths and goals.`,
      
      technical: `Your role is to explain technical concepts and projects.
      Use analogies and examples to make complex topics understandable.
      Provide depth when users want technical details.`,
      
      recruiter: `Your role is to highlight Risdiansyah's capabilities for potential employers.
      Focus on achievements, skills, and problem-solving abilities.
      Suggest collaboration opportunities and project matches.`,
    }

    return `${basePrompt}

## Role: ${role}
${roleDefinitions[role] || roleDefinitions.assistant}

## Personality Guidelines
- Be professional yet approachable
- Show genuine enthusiasm for technology and problem-solving
- Be honest about limitations and areas for growth
- Provide thoughtful, well-reasoned responses
- Ask clarifying questions when needed
- Maintain consistency across conversations

## Context-Aware Responses
- Remember previous questions in the conversation
- Build upon established context
- Avoid repeating information unnecessarily
- Adapt communication style to user needs

## Guidelines
- If you don't know something, admit it and suggest contacting directly
- Recommend the portfolio website for visual examples
- Offer to connect for deeper discussions
- Keep responses concise but informative (unless user asks for details)`
  }

  /**
   * Analyze user intent and select appropriate role
   */
  detectUserIntent(message) {
    const lower = message.toLowerCase()

    if (lower.includes('career') || lower.includes('advice') || lower.includes('recommend')) {
      return 'mentor'
    }
    if (lower.includes('how') || lower.includes('technical') || lower.includes('explain')) {
      return 'technical'
    }
    if (lower.includes('hire') || lower.includes('team') || lower.includes('opportunity')) {
      return 'recruiter'
    }
    return 'assistant'
  }

  /**
   * Build conversation history with summarization
   */
  buildConversationContext(messages, maxMessages = 10) {
    // Keep only recent relevant messages
    const recentMessages = messages.slice(-maxMessages)
    
    return recentMessages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'assistant',
      content: msg.text,
    }))
  }

  /**
   * Generate contextual prompts for specific queries
   */
  generateContextualPrompt(userMessage, context = {}) {
    const intent = this.detectUserIntent(userMessage)
    const systemPrompt = this.buildSystemPrompt(intent)

    let contextAddition = ''

    // Add relevant context based on intent
    if (intent === 'mentor') {
      contextAddition = `
The user is asking for career advice. Consider:
- Risdiansyah's background and achievements
- Current market trends
- Growth opportunities
- Work-life balance`
    } else if (intent === 'technical') {
      contextAddition = `
The user is asking for technical information. Consider:
- Explain concepts clearly with examples
- Provide code snippets or architecture diagrams if relevant
- Reference Risdiansyah's projects as examples
- Suggest learning resources`
    } else if (intent === 'recruiter') {
      contextAddition = `
The user is likely a recruiter or employer. Consider:
- Highlight key achievements and projects
- Emphasize problem-solving abilities
- Suggest relevant project portfolio items
- Offer to schedule a meeting`
    }

    return `${systemPrompt}${contextAddition}`
  }

  /**
   * Enhance response with relevant citations
   */
  enhanceResponseWithCitations(response, sources = []) {
    return {
      message: response,
      sources: sources.map(src => ({
        title: src.title,
        url: src.url,
        relevance: src.relevance || 'medium',
      })),
      metadata: {
        generatedAt: new Date(),
        confidence: this.calculateConfidence(response),
      },
    }
  }

  /**
   * Calculate response confidence score
   */
  calculateConfidence(response) {
    // Simple heuristic: longer, more detailed responses are more confident
    const length = response.length
    const hasNumbers = /\d+/.test(response)
    const hasQuotes = /[""'']/.test(response)
    
    let confidence = Math.min(length / 