import { createInitializeMetadataPointerInstruction, createInitializeMint2Instruction, createInitializeMintInstruction, ExtensionType, getMinimumBalanceForRentExemptMint, getMintLen, LENGTH_SIZE, MINT_SIZE, TOKEN_2022_PROGRAM_ID, TOKEN_PROGRAM_ID, TYPE_SIZE } from '@solana/spl-token'
import { createInitializeInstruction, pack } from '@solana/spl-token-metadata'
import { useConnection, useWallet, type WalletContextState } from '@solana/wallet-adapter-react'
import { Keypair, SystemProgram, Transaction } from '@solana/web3.js'
const CreateToken = () => {

  const { connection } = useConnection()
  const wallet : WalletContextState = useWallet()

    async function createToken() {
        const mintKeypair = Keypair.generate();
        const metadata = {
            mint: mintKeypair.publicKey,
            name: 'adi',
            symbol: 'adi',
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF5EmOMKXYngYyAbipAejzp-ikfYw4PmDH0g&s',
            additionalMetadata: [],
        };

        const mintLen = getMintLen([ExtensionType.MetadataPointer]);
        const metadataLen = TYPE_SIZE + LENGTH_SIZE + pack(metadata).length;

        const lamports = await connection.getMinimumBalanceForRentExemption(mintLen + metadataLen);

        const transaction = new Transaction().add(
            SystemProgram.createAccount({
                fromPubkey: wallet.publicKey,
                newAccountPubkey: mintKeypair.publicKey,
                space: mintLen,
                lamports,
                programId: TOKEN_2022_PROGRAM_ID,
            }),
            createInitializeMetadataPointerInstruction(mintKeypair.publicKey, wallet.publicKey, mintKeypair.publicKey, TOKEN_2022_PROGRAM_ID),
            createInitializeMintInstruction(mintKeypair.publicKey, 9, wallet.publicKey, null, TOKEN_2022_PROGRAM_ID),
            createInitializeInstruction({
                programId: TOKEN_2022_PROGRAM_ID,
                mint: mintKeypair.publicKey,
                metadata: mintKeypair.publicKey,
                name: metadata.name,
                symbol: metadata.symbol,
                uri: metadata.uri,
                mintAuthority: wallet.publicKey,
                updateAuthority: wallet.publicKey,
            }),
        );
            
        transaction.feePayer = wallet.publicKey;
        transaction.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
        transaction.partialSign(mintKeypair);

        await wallet.sendTransaction(transaction, connection);

         console.log(`Token mint created at ${mintKeypair.publicKey.toBase58()}`);
    }

  return (
    <div className='text-xl '>

      {/* Center Content */}
      <div className="flex items-center justify-center py-20">
        <div className="bg-black w-[600px] rounded-2xl shadow-xl p-10 border border-gray-800">
          <h2 className="text-xl font-medium mb-10 tracking-wider">
            LAUNCH YOUR TOKEN
          </h2>

          <div className="space-y-6 text-base">
            <input
              type="text"
              placeholder="Token Name"
              className="w-full bg-[#222222] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Token Symbol"
              className="w-full bg-[#222222] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            <input
              type="text"
              placeholder="Image URL"
              className="w-full bg-[#222222] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            <input
              type="number"
              placeholder="Initial Supply"
              className="w-full bg-[#222222] border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />

            <button onClick={createToken} className="w-full bg-blue-600 hover:bg-blue-700 transition py-2 rounded-lg font-medium cursor-pointer text-lg shadow-md">
              Create Token
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateToken