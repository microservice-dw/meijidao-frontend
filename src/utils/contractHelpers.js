import { ethers } from "ethers";
import { simpleRpcProvider } from "./providers";

import bep20Abi from "../config/abi/erc20.json";
import erc721Abi from "../config/abi/erc721.json";
import launchpadAbi from "../config/abi/launchpad.json";

import { getLaunchPadAddress } from "./addressHelpers";
const getContract = (abi, address, signer) => {
  const signerOrProvider = signer ?? simpleRpcProvider;
  return new ethers.Contract(address, abi, signerOrProvider);
};

export const getBep20Contract = (address, signer) => {
  return getContract(bep20Abi, address, signer);
};
export const getErc721Contract = (address, signer) => {
  return getContract(erc721Abi, address, signer);
};
