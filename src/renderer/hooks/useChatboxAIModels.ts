// 已彻底移除 Chatbox AI 相关逻辑，始终返回空模型列表
const useChatboxAIModels = () => {
  return { allChatboxAIModels: [], chatboxAIModels: [], refetch: () => {}, data: [], isLoading: false, isError: false }
}

export default useChatboxAIModels
