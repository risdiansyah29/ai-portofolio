import { OpenAI } from 'openai'
import { portfolioSystemPrompt, contextData } from '../data/aiPrompts.js'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Generate embeddings for a text (for RAG)
 */
export const getEmbeddings = async (text) => {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    })
    return response.data[0].embedding
  } catch (error) {
    console.error('Embeddings error:', error)
    throw new Error('Failed to generate embeddings')
  }
}

/**
 * Calculate cosine similarity between two vectors
 */
const cosineSimilarity = (vecA, vecB) => {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0)
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0))
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0))
  return dotProduct / (magnitudeA * magnitudeB)
}

/**
 * Retrieve relevant context using RAG (Retrieval-Augmented Generation)
 */
export const retrieveRelevantContext = async (query, topK = 3) => {
  try {
    const queryEmbedding = await getEmbeddings(query)
    
    // Calculate similarity scores for all context items
    const scoredContexts = contextData.map(item => ({
      ...item,
      score: cosineSimilarity(queryEmbedding, item.embedding),
    }))

    // Sort by score and get top K
    return scoredContexts
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .filter(item => item.score > 0.5) // Only include relevant items
  } catch (error) {
    console.error('RAG retrieval error:', error)
    return []
  }
}

/**
 * Chat with AI using RAG context
 */
export const chatWithAI = async (message, conversationHistory = []) => {
  try {
    // Retrieve relevant context
    const relevantContext = await retrieveRelevantContext(message)

    // Build context string
    const contextString = relevantContext
      .map(ctx => `- ${ctx.title}: ${ctx.content}`)
      .join('\n')

    // Build messages for OpenAI
    const messages = [
      {
        role: 'system',
        content: `${portfolioSystemPrompt}\n\nRelevant Information:\n${contextString || 'No specific context found for this query.'}`,
      },
      ...conversationHistory.map(msg => ({
        role: msg.sender === 'user' ? 'user' : 'assistant',
        content: msg.text,
      })),
      {
        role: 'user',
        content: message,
      },
    ]

    // Call OpenAI API
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages,
      temperature: 0.7,
      max_tokens: 1000,
    })

    return {
      message: response.choices[0].message.content,
      sources: relevantContext.map(ctx => ({
        title: ctx.title,
        url: ctx.url,
        context: ctx.content.substring(0, 100) + '...',
      })),
      usage: {
        prompt: response.usage.prompt_tokens,
        completion: response.usage.completion_tokens,
        total: response.usage.total_tokens,
      },
    }
  } catch (error) {
    console.error('AI chat error:', error)
    throw new Error('Failed to process chat message')
  }
}

/**
 * Generate project explanation using AI
 */
export const generateProjectExplanation = async (projectData) => {
  try {
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI assistant that explains technical projects in a clear and engaging way.',
        },
        {
          role: 'user',
          content: `Explain this project in a professional and engaging way:\n\nProject: ${projectData.title}\nDescription: ${projectData.description}\nTechnologies: ${projectData.tags?.join(', ')}\n\nProvide a 2-3 sentence explanation suitable for a portfolio.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Project explanation error:', error)
    throw new Error('Failed to generate project explanation')
  }
}

/**
 * Generate career recommendations
 */
export const generateCareerRecommendations = async (skills, interests) => {
  try {
    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'You are a career advisor for tech professionals. Provide personalized recommendations based on skills and interests.',
        },
        {
          role: 'user',
          content: `Based on these skills: ${skills.join(', ')} and interests: ${interests.join(', ')}, what career paths would you recommend? Provide 3 specific recommendations with brief explanations.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Career recommendations error:', error)
    throw new Error('Failed to generate recommendations')
  }
}