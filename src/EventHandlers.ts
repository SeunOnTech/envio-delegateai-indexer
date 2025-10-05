// Simple event handlers without complex imports
// The Envio runtime will provide the context

export async function handleDelegationCreated(event: any, context: any) {
  const { delegationId, user, agent, maxTradeSize, dailyLimit, expiryTime, strategyType } = event.params;
  
  const delegation = {
    id: delegationId.toString(),
    user: user.toLowerCase(),
    agent: agent.toLowerCase(),
    maxTradeSize: maxTradeSize.toString(),
    dailyLimit: dailyLimit.toString(),
    expiryTime: expiryTime.toString(),
    strategyType: strategyType,
    active: true,
    createdAt: event.block.timestamp.toString(),
    totalExecutions: 0,
    totalVolume: "0",
  };
  
  context.Delegation.set(delegation);
}

export async function handleDelegationRevoked(event: any, context: any) {
  const { delegationId } = event.params;
  
  const delegation = await context.Delegation.get(delegationId.toString());
  
  if (delegation) {
    delegation.active = false;
    delegation.revokedAt = event.block.timestamp.toString();
    context.Delegation.set(delegation);
  }
}

export async function handleDelegationExecuted(event: any, context: any) {
  const { delegationId, agent, amount, action } = event.params;
  
  const executionId = `${event.transaction.hash}-${event.logIndex}`;
  
  const execution = {
    id: executionId,
    delegationId: delegationId.toString(),
    agent: agent.toLowerCase(),
    amount: amount.toString(),
    action: action,
    timestamp: event.block.timestamp.toString(),
    blockNumber: event.block.number.toString(),
  };
  
  context.DelegationExecution.set(execution);
}

export async function handleStrategyExecuted(event: any, context: any) {
  const { strategyId, delegationId, agent, tokenIn, tokenOut, amountIn, reasoning } = event.params;
  
  const strategy = {
    id: strategyId.toString(),
    delegationId: delegationId.toString(),
    strategyId: strategyId.toString(),
    agent: agent.toLowerCase(),
    tokenIn: tokenIn.toLowerCase(),
    tokenOut: tokenOut.toLowerCase(),
    amountIn: amountIn.toString(),
    reasoning: reasoning,
    timestamp: event.block.timestamp.toString(),
    blockNumber: event.block.number.toString(),
    txHash: event.transaction.hash,
  };
  
  context.Strategy.set(strategy);
}

// import {
//   Delegation,
//   Execution,
//   Strategy,
//   Simulation,
// } from "generated";

// // DelegationManager Events

// export function handleDelegationCreated(event: any): void {
//   const delegation = new Delegation(event.params.delegationId.toString());
  
//   delegation.delegationId = event.params.delegationId;
//   delegation.user = event.params.user;
//   delegation.agent = event.params.agent;
//   delegation.maxTradeSize = event.params.maxTradeSize;
//   delegation.dailyLimit = event.params.dailyLimit;
//   delegation.expiryTime = event.params.expiryTime;
//   delegation.strategyType = event.params.strategyType;
//   delegation.active = true;
//   delegation.createdAt = event.block.timestamp;
  
//   delegation.save();
// }

// export function handleDelegationRevoked(event: any): void {
//   const delegation = Delegation.load(event.params.delegationId.toString());
  
//   if (delegation) {
//     delegation.active = false;
//     delegation.revokedAt = event.block.timestamp;
//     delegation.save();
//   }
// }

// export function handleDelegationExecuted(event: any): void {
//   const executionId = `${event.params.delegationId}-${event.transaction.hash}-${event.logIndex}`;
//   const execution = new Execution(executionId);
  
//   execution.delegation = event.params.delegationId.toString();
//   execution.agent = event.params.agent;
//   execution.amount = event.params.amount;
//   execution.action = event.params.action;
//   execution.timestamp = event.block.timestamp;
  
//   execution.save();
// }

// // StrategyExecutor Events

// export function handleStrategyExecuted(event: any): void {
//   const strategy = new Strategy(event.params.strategyId.toString());
  
//   strategy.strategyId = event.params.strategyId;
//   strategy.delegationId = event.params.delegationId;
//   strategy.agent = event.params.agent;
//   strategy.tokenIn = event.params.tokenIn;
//   strategy.tokenOut = event.params.tokenOut;
//   strategy.amountIn = event.params.amountIn;
//   strategy.reasoning = event.params.reasoning;
//   strategy.timestamp = event.block.timestamp;
  
//   strategy.save();
// }

// export function handleStrategySimulated(event: any): void {
//   const simulationId = `${event.params.delegationId}-${event.transaction.hash}-${event.logIndex}`;
//   const simulation = new Simulation(simulationId);
  
//   simulation.delegationId = event.params.delegationId;
//   simulation.tokenIn = event.params.tokenIn;
//   simulation.tokenOut = event.params.tokenOut;
//   simulation.amountIn = event.params.amountIn;
//   simulation.expectedOut = event.params.expectedOut;
//   simulation.timestamp = event.block.timestamp;
  
//   simulation.save();
// }