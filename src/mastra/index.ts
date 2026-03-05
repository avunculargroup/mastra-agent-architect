import { Mastra } from '@mastra/core/mastra';

import { agentArchitectAgent } from './agents/agent-architect.js';
import { architectureWorkflow } from './workflows/architecture-workflow.js';

export const mastra = new Mastra({
  agents: {
    agentArchitect: agentArchitectAgent,
  },
  workflows: {
    architectureWorkflow,
  },
});
