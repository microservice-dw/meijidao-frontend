import useContractReader from "./ContractReader";
import { LaunchpadAddress } from "../../config";
/** Returns total supply of tokens for project with `projectId`. */
export default function useProjects() {
  return useContractReader({
    contract: LaunchpadAddress,
    contractName: "launchpad",
    functionName: "loadPools",
    args: [],
  });
}
