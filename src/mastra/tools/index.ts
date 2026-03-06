import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

export const analyzeRequirementsTool = createTool({
  id: 'analyze-requirements',
  description:
    'Analyze a use case to identify agent capabilities, required tools, and integrations.',
  inputSchema: z.object({
    useCase: z.string().describe('Description of the use case or problem to solve'),
    constraints: z.string().optional().describe('Any constraints or limitations'),
  }),
  outputSchema: z.object({
    capabilities: z.array(z.string()),
    suggestedTools: z.array(z.string()),
    integrations: z.array(z.string()),
    complexity: z.enum(['simple', 'moderate', 'complex']),
    notes: z.string(),
  }),
  execute: async (inputData) => {
    // Stub: returns placeholder analysis
    // Replace with real logic (e.g. call an LLM or rules engine)
    return {
      capabilities: ['natural-language-understanding', 'tool-calling'],
      suggestedTools: ['search', 'code-generation'],
      integrations: [],
      complexity: 'moderate' as const,
      notes: 'Stub implementation — replace with real analysis logic.',
    };
  },
});

export const generateAgentSpecTool = createTool({
  id: 'generate-agent-spec',
  description: 'Generate a structured agent specification from analyzed requirements.',
  inputSchema: z.object({
    capabilities: z.array(z.string()),
    suggestedTools: z.array(z.string()),
    useCaseSummary: z.string(),
  }),
  outputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
  }),
  execute: async (inputData) => {
    // Stub: returns a placeholder spec
    // Replace with real spec generation logic
    return {
      agentName: 'MyAgent',
      description: `Agent for: ${inputData.useCaseSummary}`,
      instructions: 'You are a helpful assistant. Use your tools to complete tasks.',
      tools: inputData.suggestedTools,
      modelRecommendation: 'anthropic/claude-sonnet-4-6',
    };
  },
});

export const validateArchitectureTool = createTool({
  id: 'validate-architecture',
  description:
    'Validate a proposed agent architecture for completeness, coherence, and Mastra best practices.',
  inputSchema: z.object({
    agentName: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
  }),
  outputSchema: z.object({
    isValid: z.boolean(),
    issues: z.array(z.string()),
    suggestions: z.array(z.string()),
  }),
  execute: async (inputData) => {
    // Stub: basic length check; replace with richer validation
    const issues: string[] = [];
    if (!inputData.instructions || inputData.instructions.length < 20) {
      issues.push(
        'Instructions are too short — provide more detail about agent behavior.',
      );
    }
    return {
      isValid: issues.length === 0,
      issues,
      suggestions: ['Consider adding memory for multi-turn conversations.'],
    };
  },
});

export const generateCodeTool = createTool({
  id: 'generate-code',
  description:
    'Generate Mastra TypeScript starter code for an agent based on a specification.',
  inputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
  }),
  outputSchema: z.object({
    agentCode: z.string(),
    toolsCode: z.string(),
    indexCode: z.string(),
  }),
  execute: async (inputData) => {
    // Stub: returns template code strings
    // Replace with LLM-assisted or template-based generation
    const camel = inputData.agentName.replace(/(?:^|\s)(.)/g, (_: string, c: string) =>
      c.toUpperCase(),
    );
    const camelLower = camel.charAt(0).toLowerCase() + camel.slice(1);
    const slug = inputData.agentName.toLowerCase().replace(/\s+/g, '-');

    const agentCode = `import { Agent } from '@mastra/core/agent';
import { createOpenAI } from '@ai-sdk/openai';

const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

export const ${camelLower}Agent = new Agent({
  id: '${slug}',
  name: '${inputData.agentName}',
  instructions: \`${inputData.instructions}\`,
  model: openrouter('${inputData.modelRecommendation}'),
  tools: {},
});
`;

    const toolsCode = `// Add your tools here using createTool from '@mastra/core/tools'
import { createTool } from '@mastra/core/tools';
import { z } from 'zod';

// Example tool stub — replace with real implementation
export const exampleTool = createTool({
  id: 'example-tool',
  description: 'Example tool — describe what it does',
  inputSchema: z.object({
    input: z.string(),
  }),
  outputSchema: z.object({
    result: z.string(),
  }),
  execute: async (inputData) => {
    return { result: \`Processed: \${inputData.input}\` };
  },
});
`;

    const indexCode = `import { Mastra } from '@mastra/core/mastra';
import { ${camelLower}Agent } from './agents/${slug}.js';

export const mastra = new Mastra({
  agents: { ${camelLower}: ${camelLower}Agent },
});
`;

    return { agentCode, toolsCode, indexCode };
  },
});
