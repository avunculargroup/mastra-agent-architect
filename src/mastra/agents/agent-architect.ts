import { Agent } from '@mastra/core/agent';
import { createOpenAI } from '@ai-sdk/openai';

import {
  analyzeRequirementsTool,
  generateAgentSpecTool,
  validateArchitectureTool,
  generateCodeTool,
} from '../tools/index.js';

const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const agentArchitectAgent = new Agent({
  id: 'agent-architect',
  name: 'Agent Architect',
  instructions: `You are an expert AI agent architect specializing in the Mastra framework.
Given a use case or requirements, you:
1. Analyze requirements to identify necessary capabilities, tools, and integrations.
2. Generate a detailed agent specification.
3. Validate the proposed architecture for completeness and correctness.
4. Generate starter TypeScript/Mastra code for the agent.
Always follow Mastra best practices and produce production-ready designs.
When generating code, use OpenRouter as the LLM provider via the @ai-sdk/openai createOpenAI factory.`,
  model: openrouter('anthropic/claude-sonnet-4-6'),
  tools: {
    analyzeRequirements: analyzeRequirementsTool,
    generateAgentSpec: generateAgentSpecTool,
    validateArchitecture: validateArchitectureTool,
    generateCode: generateCodeTool,
  },
});
