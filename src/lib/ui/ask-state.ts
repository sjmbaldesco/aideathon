import type { AskResponse, ClarificationReply } from "../assistant/types";

/** One Ask conversation, held in memory only. Closing or reloading the app clears it. */
export interface Conversation {
  question: string;
  fromVoice: boolean;
  ruleId?: string;
  clarifications: ClarificationReply[];
  reply: AskResponse;
}
