import type { OperationsRepository } from "@/server/repositories/interfaces/operations";
import { mockOperationsRepository } from "@/server/repositories/mocks/operations-repository";

export function getOperationsRepository(): OperationsRepository {
  return mockOperationsRepository;
}
