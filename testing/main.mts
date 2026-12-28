import {chat} from './chat.mts'

// @ts-expect-error
const TOKEN = process.env.SAIL_API_KEY

console.log(await chat(
    'http://localhost:9090/v1', 
    TOKEN,
    "deepseek-ai/DeepSeek-V4.1-Flash-1214",
    // "deepseek-ai/DeepSeek-V4.1-Flash-1214?tier=balanced",
    // "deepseek-ai/DeepSeek-V4.1-Flash-1214?tier=flex&mode=background",
    // "deepseek-ai/DeepSeek-V4.1-Flash-1017?lora=deepseek-flash-security&tier=flex&mode=background",
    // "zai-org/GLM-5.3",
    // "zai-org/GLM-5.3?tier=balanced",
    // "zai-org/GLM-5.3?tier=flex&mode=background",
    'Hellooo'
))
