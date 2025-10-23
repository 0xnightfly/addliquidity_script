// Required dependencies
require("dotenv").config();
const ethers = require("ethers");

// ABIs for contracts
const ROUTER_ABI = [
  {
    inputs: [],
    name: "WETH",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "token",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "amountTokenDesired",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "amountTokenMin",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "amountETHMin",
        type: "uint256",
      },
      {
        internalType: "address",
        name: "to",
        type: "address",
      },
      {
        internalType: "uint256",
        name: "deadline",
        type: "uint256",
      },
    ],
    name: "addLiquidityETH",
    outputs: [
      {
        internalType: "uint256",
        name: "amountToken",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "amountETH",
        type: "uint256",
      },
      {
        internalType: "uint256",
        name: "liquidity",
        type: "uint256",
      },
    ],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [],
    name: "factory",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

const FACTORY_ABI = [
  {
    inputs: [
      {
        internalType: "address",
        name: "tokenA",
        type: "address",
      },
      {
        internalType: "address",
        name: "tokenB",
        type: "address",
      },
    ],
    name: "getPair",
    outputs: [
      {
        internalType: "address",
        name: "pair",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "address",
        name: "tokenA",
        type: "address",
      },
      {
        internalType: "address",
        name: "tokenB",
        type: "address",
      },
    ],
    name: "createPair",
    outputs: [
      {
        internalType: "address",
        name: "pair",
        type: "address",
      },
    ],
    stateMutability: "nonpayable",
    type: "function",
  },
];

const ERC20_ABI = [
  {
    constant: true,
    inputs: [],
    name: "name",
    outputs: [
      {
        name: "",
        type: "string",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: false,
    inputs: [
      {
        name: "spender",
        type: "address",
      },
      {
        name: "value",
        type: "uint256",
      },
    ],
    name: "approve",
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
    payable: false,
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "totalSupply",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "decimals",
    outputs: [
      {
        name: "",
        type: "uint8",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [
      {
        name: "owner",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "symbol",
    outputs: [
      {
        name: "",
        type: "string",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: false,
    inputs: [
      {
        name: "to",
        type: "address",
      },
      {
        name: "value",
        type: "uint256",
      },
    ],
    name: "transfer",
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
    payable: false,
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    constant: true,
    inputs: [
      {
        name: "owner",
        type: "address",
      },
      {
        name: "spender",
        type: "address",
      },
    ],
    name: "allowance",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
];

const PAIR_ABI = [
  {
    constant: true,
    inputs: [],
    name: "getReserves",
    outputs: [
      {
        internalType: "uint112",
        name: "_reserve0",
        type: "uint112",
      },
      {
        internalType: "uint112",
        name: "_reserve1",
        type: "uint112",
      },
      {
        internalType: "uint32",
        name: "_blockTimestampLast",
        type: "uint32",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "token0",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "token1",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
];

const WETH_ABI = [
  {
    constant: true,
    inputs: [],
    name: "name",
    outputs: [
      {
        name: "",
        type: "string",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: false,
    inputs: [
      {
        name: "guy",
        type: "address",
      },
      {
        name: "wad",
        type: "uint256",
      },
    ],
    name: "approve",
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
    payable: false,
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "totalSupply",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: false,
    inputs: [
      {
        name: "wad",
        type: "uint256",
      },
    ],
    name: "withdraw",
    outputs: [],
    payable: false,
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "decimals",
    outputs: [
      {
        name: "",
        type: "uint8",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [
      {
        name: "owner",
        type: "address",
      },
    ],
    name: "balanceOf",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: true,
    inputs: [],
    name: "symbol",
    outputs: [
      {
        name: "",
        type: "string",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
  {
    constant: false,
    inputs: [
      {
        name: "dst",
        type: "address",
      },
      {
        name: "wad",
        type: "uint256",
      },
    ],
    name: "transfer",
    outputs: [
      {
        name: "",
        type: "bool",
      },
    ],
    payable: false,
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    constant: false,
    inputs: [],
    name: "deposit",
    outputs: [],
    payable: true,
    stateMutability: "payable",
    type: "function",
  },
  {
    constant: true,
    inputs: [
      {
        name: "owner",
        type: "address",
      },
      {
        name: "spender",
        type: "address",
      },
    ],
    name: "allowance",
    outputs: [
      {
        name: "",
        type: "uint256",
      },
    ],
    payable: false,
    stateMutability: "view",
    type: "function",
  },
];

// Function to convert BNB to WBNB
async function getBNBtoWBNB(wbnbAddress, amount, wallet) {
  try {
    console.log(
      `Converting ${ethers.utils.formatEther(amount)} BNB to WBNB...`
    );

    // Create WBNB contract instance
    const wbnbContract = new ethers.Contract(wbnbAddress, WETH_ABI, wallet);

    // Check initial WBNB balance
    const initialWbnbBalance = await wbnbContract.balanceOf(wallet.address);
    console.log(
      `Initial WBNB Balance: ${ethers.utils.formatEther(
        initialWbnbBalance
      )} WBNB`
    );

    // Convert BNB to WBNB by calling deposit()
    const tx = await wbnbContract.deposit({ value: amount, gasLimit: 100000 });
    console.log(`Deposit transaction sent: ${tx.hash}`);

    const receipt = await tx.wait();
    console.log(
      `BNB successfully converted to WBNB! Gas used: ${receipt.gasUsed.toString()}`
    );

    // Check new WBNB balance
    const newWbnbBalance = await wbnbContract.balanceOf(wallet.address);
    console.log(
      `New WBNB Balance: ${ethers.utils.formatEther(newWbnbBalance)} WBNB`
    );
    console.log(
      `WBNB gained: ${ethers.utils.formatEther(
        newWbnbBalance.sub(initialWbnbBalance)
      )} WBNB`
    );

    return receipt;
  } catch (error) {
    console.error("Error converting BNB to WBNB:", error);
    throw error;
  }
}

// Main function to add liquidity ETH
async function addLiquidityETH() {
  try {
    console.log("Starting BNB/ETH liquidity addition process...");
    console.log("--------------------------------------------");

    // Environment variables
    const {
      PRIVATE_KEY,
      ROUTER_ADDRESS,
      TOKEN_ADDRESS,
      ETH_AMOUNT,
      INITIAL_TOKEN_AMOUNT, // Only used if pair doesn't exist
      SLIPPAGE_PERCENTAGE = "50",
      RPC_URL,
      CREATE_PAIR_AMOUNT = "0.01", // Amount of BNB to convert to WBNB for pair creation
    } = process.env;

    // Validate environment variables
    if (
      !PRIVATE_KEY ||
      !ROUTER_ADDRESS ||
      !TOKEN_ADDRESS ||
      !ETH_AMOUNT ||
      !RPC_URL
    ) {
      throw new Error(
        "Missing required environment variables. Please check your .env file."
      );
    }

    // Format ETH/BNB amount
    const ethAmount = ethers.utils.parseEther(ETH_AMOUNT);
    console.log(
      `BNB/ETH amount to add: ${ethers.utils.formatEther(ethAmount)} BNB`
    );

    // Connect to provider
    console.log(`Connecting to ${RPC_URL}...`);
    const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

    console.log(`Connected to wallet: ${wallet.address}`);

    // Initialize router contract
    const routerContract = new ethers.Contract(
      ROUTER_ADDRESS,
      ROUTER_ABI,
      wallet
    );

    // Get WETH/WBNB address
    const WETH_ADDRESS = await routerContract.WETH();
    console.log(`WETH/WBNB address: ${WETH_ADDRESS}`);

    // Get factory address
    const FACTORY_ADDRESS = await routerContract.factory();
    console.log(`Factory address: ${FACTORY_ADDRESS}`);

    // Initialize contracts
    const factoryContract = new ethers.Contract(
      FACTORY_ADDRESS,
      FACTORY_ABI,
      wallet
    );
    const tokenContract = new ethers.Contract(TOKEN_ADDRESS, ERC20_ABI, wallet);
    const wethContract = new ethers.Contract(WETH_ADDRESS, WETH_ABI, wallet);

    // Get token information
    const tokenSymbol = await tokenContract.symbol();
    const tokenName = await tokenContract.name();
    const tokenDecimals = await tokenContract.decimals();

    console.log(`Token: ${tokenName} (${tokenSymbol}) - ${TOKEN_ADDRESS}`);
    console.log(`Token decimals: ${tokenDecimals}`);

    // Check ETH/BNB balance
    const ethBalance = await provider.getBalance(wallet.address);
    console.log(`BNB/ETH Balance: ${ethers.utils.formatEther(ethBalance)} BNB`);

    if (ethBalance.lt(ethAmount)) {
      throw new Error(
        `Insufficient BNB/ETH balance. Have: ${ethers.utils.formatEther(
          ethBalance
        )}, Need: ${ethers.utils.formatEther(ethAmount)}`
      );
    }

    // Check token balance
    const tokenBalance = await tokenContract.balanceOf(wallet.address);
    console.log(
      `${tokenSymbol} Balance: ${ethers.utils.formatUnits(
        tokenBalance,
        tokenDecimals
      )} ${tokenSymbol}`
    );

    // Check if pair exists
    const pairAddress = await factoryContract.getPair(
      WETH_ADDRESS,
      TOKEN_ADDRESS
    );
    const pairExists =
      pairAddress !== "0x0000000000000000000000000000000000000000";
    console.log(
      `Pair exists: ${pairExists} ${pairExists ? `(${pairAddress})` : ""}`
    );

    // Determine token amount based on whether pair exists
    let tokenAmount;

    if (pairExists) {
      console.log(
        "Pair exists. Calculating token amount based on current pool price..."
      );

      // Get the pair contract to check reserves
      const pairContract = new ethers.Contract(pairAddress, PAIR_ABI, provider);
      const reserves = await pairContract.getReserves();
      const token0 = await pairContract.token0();

      // Determine which token is which in the pair
      let ethReserve, tokenReserve;
      if (token0.toLowerCase() === WETH_ADDRESS.toLowerCase()) {
        ethReserve = reserves._reserve0;
        tokenReserve = reserves._reserve1;
      } else {
        ethReserve = reserves._reserve1;
        tokenReserve = reserves._reserve0;
      }

      console.log(
        `Pool reserves: ${ethers.utils.formatEther(
          ethReserve
        )} WBNB, ${ethers.utils.formatUnits(
          tokenReserve,
          tokenDecimals
        )} ${tokenSymbol}`
      );

      // Calculate token amount based on ETH amount and current price
      tokenAmount = ethAmount.mul(tokenReserve).div(ethReserve);
      console.log(
        `Calculated token amount: ${ethers.utils.formatUnits(
          tokenAmount,
          tokenDecimals
        )} ${tokenSymbol}`
      );
    } else {
      console.log("Pair doesn't exist. Need to create it first.");

      // Use the initial token amount from .env
      if (!INITIAL_TOKEN_AMOUNT) {
        throw new Error(
          "INITIAL_TOKEN_AMOUNT must be specified in .env since pair doesn't exist"
        );
      }

      tokenAmount = ethers.utils.parseUnits(
        INITIAL_TOKEN_AMOUNT,
        tokenDecimals
      );
      console.log(
        `Initial token amount: ${ethers.utils.formatUnits(
          tokenAmount,
          tokenDecimals
        )} ${tokenSymbol}`
      );

      // Convert some BNB to WBNB for pair creation
      const createPairAmount = ethers.utils.parseEther(CREATE_PAIR_AMOUNT);

      // Check if we have enough WBNB already or need to get more
      const wbnbBalance = await wethContract.balanceOf(wallet.address);
      console.log(
        `Current WBNB Balance: ${ethers.utils.formatEther(wbnbBalance)} WBNB`
      );

      if (wbnbBalance.lt(createPairAmount)) {
        console.log(
          "Need more WBNB for creating pair. Converting BNB to WBNB..."
        );
        // Get more WBNB by converting BNB
        await getBNBtoWBNB(WETH_ADDRESS, createPairAmount, wallet);
      } else {
        console.log("Already have enough WBNB for creating pair.");
      }

      // Create pair
      console.log("Creating token pair with WBNB...");
      const createPairTx = await factoryContract.createPair(
        WETH_ADDRESS,
        TOKEN_ADDRESS,
        { gasLimit: 3000000 }
      );
      console.log(`Create pair transaction sent: ${createPairTx.hash}`);

      const createPairReceipt = await createPairTx.wait();
      console.log(
        `Pair created successfully! Gas used: ${createPairReceipt.gasUsed.toString()}`
      );

      // Log the new pair address
      const newPairAddress = await factoryContract.getPair(
        WETH_ADDRESS,
        TOKEN_ADDRESS
      );
      console.log(`New pair address: ${newPairAddress}`);
    }

    // Check if we have enough tokens
    if (tokenBalance.lt(tokenAmount)) {
      throw new Error(
        `Insufficient ${tokenSymbol} balance. Have: ${ethers.utils.formatUnits(
          tokenBalance,
          tokenDecimals
        )}, Need: ${ethers.utils.formatUnits(tokenAmount, tokenDecimals)}`
      );
    }

    // Calculate minimum amounts with slippage tolerance
    const slippageTolerance = ethers.BigNumber.from(SLIPPAGE_PERCENTAGE);
    const slippageFactor = ethers.BigNumber.from(1000).sub(slippageTolerance);

    const minTokenAmount = tokenAmount.mul(slippageFactor).div(1000);
    const minEthAmount = ethAmount.mul(slippageFactor).div(1000);

    console.log(
      `Minimum token amount (with ${
        SLIPPAGE_PERCENTAGE / 10
      }% slippage): ${ethers.utils.formatUnits(
        minTokenAmount,
        tokenDecimals
      )} ${tokenSymbol}`
    );
    console.log(
      `Minimum BNB amount (with ${
        SLIPPAGE_PERCENTAGE / 10
      }% slippage): ${ethers.utils.formatEther(minEthAmount)} BNB`
    );

    // Approve token for the router contract
    console.log(`Approving ${tokenSymbol}...`);
    const tokenApprovalTx = await tokenContract.approve(
      ROUTER_ADDRESS,
      tokenAmount
    );
    console.log(`Approval transaction sent: ${tokenApprovalTx.hash}`);

    const approvalReceipt = await tokenApprovalTx.wait();
    console.log(
      `${tokenSymbol} approved. Gas used: ${approvalReceipt.gasUsed.toString()}`
    );

    // Calculate deadline (20 minutes from now)
    const deadline = Math.floor(Date.now() / 1000) + 1200;

    // Add liquidity ETH
    console.log("Adding BNB liquidity...");
    const addLiquidityETHTx = await routerContract.addLiquidityETH(
      TOKEN_ADDRESS,
      tokenAmount,
      minTokenAmount,
      minEthAmount,
      wallet.address,
      deadline,
      { value: ethAmount, gasLimit: 5000000 }
    );

    console.log(`Transaction sent: ${addLiquidityETHTx.hash}`);

    const receipt = await addLiquidityETHTx.wait();
    console.log(
      `BNB Liquidity added successfully! Transaction hash: ${receipt.transactionHash}`
    );
    console.log(`Gas used: ${receipt.gasUsed.toString()}`);

    return receipt;
  } catch (error) {
    console.error("Error adding BNB/ETH liquidity:", error);
    throw error;
  }
}

// Run the script
addLiquidityETH()
  .then(() => {
    console.log("Script completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Script failed:", error);
    process.exit(1);
  });
