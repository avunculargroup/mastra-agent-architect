import { createWorkflow, createStep } from '@mastra/core/workflows';
import { z } from 'zod';

const analyzeStep = createStep({
  id: 'analyze-requirements',
  description: 'Analyze the use case to identify agent requirements',
  inputSchema: z.object({
    useCase: z.string(),
    constraints: z.string().optional(),
  }),
  outputSchema: z.object({
    capabilities: z.array(z.string()),
    suggestedTools: z.array(z.string()),
    integrations: z.array(z.string()),
    complexity: z.enum(['simple', 'moderate', 'complex']),
  }),
  execute: async ({ inputData }) => {
    // Stub: replace with real analysis (e.g. LLM call or rules engine)
    return {
      capabilities: ['natural-language-understanding', 'tool-calling'],
      suggestedTools: ['search', 'code-generation'],
      integrations: [],
      complexity: 'moderate' as const,
    };
  },
});

const generateSpecStep = createStep({
  id: 'generate-spec',
  description: 'Generate an agent specification from the analyzed requirements',
  inputSchema: z.object({
    capabilities: z.array(z.string()),
    suggestedTools: z.array(z.string()),
    integrations: z.array(z.string()),
    complexity: z.enum(['simple', 'moderate', 'complex']),
  }),
  outputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
  }),
  execute: async ({ inputData }) => {
    // Stub: replace with LLM-assisted spec generation
    return {
      agentName: 'GeneratedAgent',
      description: 'Auto-generated agent based on requirements analysis',
      instructions: `You are a helpful assistant with capabilities: ${inputData.capabilities.join(', ')}.`,
      tools: inputData.suggestedTools,
      modelRecommendation: 'anthropic/claude-sonnet-4-6',
    };
  },
});

const validateStep = createStep({
  id: 'validate-architecture',
  description: 'Validate the generated agent specification',
  inputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
  }),
  outputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
    isValid: z.boolean(),
    validationNotes: z.string(),
  }),
  execute: async ({ inputData }) => {
    // Stub: basic validation — replace with thorough checks
    return {
      ...inputData,
      isValid: true,
      validationNotes:
        'Architecture passed basic validation. Review and customize before production use.',
    };
  },
});

export const architectureWorkflow = createWorkflow({
  id: 'architecture-workflow',
  description:
    'Takes a use case description and produces a validated Mastra agent specification',
  inputSchema: z.object({
    useCase: z
      .string()
      .describe('Description of the use case or problem the agent should solve'),
    constraints: z
      .string()
      .optional()
      .describe('Any constraints or limitations to consider'),
  }),
  outputSchema: z.object({
    agentName: z.string(),
    description: z.string(),
    instructions: z.string(),
    tools: z.array(z.string()),
    modelRecommendation: z.string(),
    isValid: z.boolean(),
    validationNotes: z.string(),
  }),
})
  .then(analyzeStep)
  .then(generateSpecStep)
  .then(validateStep)
  .commit();
