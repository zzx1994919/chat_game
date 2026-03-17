/**
 * 存储工具类
 * 用于管理智能体模板和对话进度的存储
 */

// 存储智能体配置
export const savePersona = (name, data) => {
  const personas = uni.getStorageSync('personas') || {}
  personas[name] = {
    ...data,
    savedAt: Date.now()
  }
  uni.setStorageSync('personas', personas)
}

// 获取所有智能体
export const getPersonas = () => uni.getStorageSync('personas') || {}

// 获取单个智能体
export const getPersona = (name) => {
  const personas = uni.getStorageSync('personas') || {}
  return personas[name] || null
}

// 删除智能体
export const deletePersona = (name) => {
  const personas = uni.getStorageSync('personas') || {}
  delete personas[name]
  uni.setStorageSync('personas', personas)
}

// 保存当前对话进度
export const saveChatProgress = (messages, personaInfo, userAvatar, exAvatar, heartRate, stressLevel, breakdownValue) => {
  const progress = {
    messages,
    personaInfo,
    userAvatar,
    exAvatar,
    heartRate,
    stressLevel,
    breakdownValue,
    savedAt: Date.now()
  }
  uni.setStorageSync('currentProgress', progress)
}

// 获取当前对话进度
export const getChatProgress = () => {
  return uni.getStorageSync('currentProgress') || null
}

// 清除当前对话进度
export const clearChatProgress = () => {
  uni.removeStorageSync('currentProgress')
}

// 保存历史对话记录
export const saveHistoryChat = (title, messages, personaInfo, userAvatar, exAvatar) => {
  const history = uni.getStorageSync('chatHistory') || []
  history.unshift({
    id: Date.now(),
    title,
    messages,
    personaInfo,
    userAvatar,
    exAvatar,
    savedAt: Date.now()
  })
  // 只保留最近20条记录
  if (history.length > 20) {
    history.pop()
  }
  uni.setStorageSync('chatHistory', history)
}

// 获取历史对话记录
export const getHistoryChat = () => {
  return uni.getStorageSync('chatHistory') || []
}

// 删除历史对话记录
export const deleteHistoryChat = (id) => {
  const history = uni.getStorageSync('chatHistory') || []
  const index = history.findIndex(item => item.id === id)
  if (index > -1) {
    history.splice(index, 1)
    uni.setStorageSync('chatHistory', history)
  }
}

// API 配置
// 开发者请在此处填写您的 SiliconFlow API Key
const API_CONFIG = {
  apiKey: 'sk-', // 替换为您的 API Key
  baseUrl: 'https://api.siliconflow.cn/v1/chat/completions',
  model: 'Pro/deepseek-ai/DeepSeek-V3.1'
}

export const getApiConfig = () => {
  return API_CONFIG
}

// 头像配置
export const AVATARS = {
  user: [
    { id: 'user1', name: '可爱女生', color: '#ffb6c1' },
    { id: 'user2', name: '酷女孩', color: '#87ceeb' },
    { id: 'user3', name: '元气少女', color: '#ffd700' },
    { id: 'user4', name: '温柔女孩', color: '#dda0dd' },
  ],
  ex: [
    { id: 'ex1', name: '普信男', color: '#ff6b6b' },
    { id: 'ex2', name: '绿茶女', color: '#98d8c8' },
    { id: 'ex3', name: '理工男', color: '#778899' },
    { id: 'ex4', name: '小鲜肉', color: '#f0e68c' },
  ]
}

// 保存用户选择的头像
export const saveAvatar = (type, avatarId) => {
  uni.setStorageSync('avatar_' + type, avatarId)
}

// 获取用户选择的头像
export const getAvatar = (type) => {
  return uni.getStorageSync('avatar_' + type) || (type === 'user' ? 'user1' : 'ex1')
}
