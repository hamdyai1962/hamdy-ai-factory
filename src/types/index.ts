export type AgentType = "general"|"researcher"|"coder"|"analyst"|"creative"|"storyteller"|"autonomous"|"translator"|"designer"|"project_manager"|"legal"|"medical"|"financial"|"educator";
export type FilterLevel = 0|1|2|3|4|5;

export interface Agent { id:string; user_id:string; name:string; description:string; icon:string; capabilities:string[]; category:string; system_prompt?:string; default_model:string; temperature:number; filter_level:FilterLevel; created_at:string; }
export interface Conversation { id:string; user_id:string; agent_id:string; agent_name:string; title?:string; last_message?:string; is_pinned:boolean; tags:string[]; message_count:number; created_at:string; updated_at:string; }
export interface ChatMessage { id:string; conversation_id:string; role:"user"|"assistant"; content:string; agent_type:string; metadata?:Record<string,any>; created_at:string; }
export interface ApiKey { id:string; user_id:string; provider:string; key_name:string; encrypted_key:string; is_active:boolean; created_at:string; }
export interface Notification { id:string; title:string; body:string; type:"info"|"success"|"warning"|"error"; read:boolean; created_at:string; }
